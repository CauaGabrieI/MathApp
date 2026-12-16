// Módulo 18 · Estatística descritiva
import {lesson, mc, byId} from './authoring.mjs';

const t02 = lesson(18, 2, {
  title: 'Tabelas e gráficos',
  objective: 'Ler e construir tabelas e gráficos de barras, linhas, setores e pictogramas, escolhendo o tipo certo para cada dado.',
  diagnostic: ['Para mostrar a temperatura ao longo de uma semana, que gráfico é melhor: barras, linhas ou setores?', 'Linhas', 'Linhas mostram variação ao longo do tempo.'],
  intro: 'Tabelas organizam números; gráficos mostram padrões de relance. Saber ler um gráfico é olhar título, eixos, unidades e legenda antes de tirar conclusões.',
  concepts: [['Tabela', 'Organiza os dados em linhas e colunas. Uma boa tabela tem título, nome em cada coluna e a fonte dos dados.'], ['Gráfico de barras', 'Serve para comparar categorias (vendas de cada loja, votos de cada candidato).'], ['Gráfico de linhas', 'Mostra como algo muda ao longo do tempo (temperatura de cada dia, preço de cada mês).'], ['Gráfico de setores (pizza)', 'Mostra as partes de um todo. O ângulo de cada fatia é a porcentagem × 360°: 25% vira uma fatia de 90°.']],
  steps: [
    ['Leia título, eixos, unidades e legenda.', 'Sem isso, os números perdem sentido.'],
    ['Identifique o que cada barra, ponto ou fatia representa.', 'Evita trocar categorias.'],
    ['Responda com o valor lido e a unidade.', 'Ex.: 30 mil pessoas, não só 30.'],
  ],
  examples: [
    ['Setores', 'direct', 'Numa pesquisa, 25% preferem futebol. Qual o ângulo do setor no gráfico de pizza?', ['25% de 360°.', '0,25·360 = 90°.'], '90°'],
    ['Tabela', 'context', 'Uma loja vendeu 120 peças em janeiro e 150 em fevereiro. Qual o aumento percentual?', ['Aumento: 30.', '30/120 = 0,25.'], '25%'],
  ],
  mistakes: [
    ['Usar pizza para dados que não somam 100%.', 'Setores só servem para partes de um todo.'],
    ['Ignorar a unidade do eixo (mil, milhões).', 'Leia a escala antes do valor.'],
    ['Ligar com linhas categorias sem ordem.', 'Linhas pedem uma sequência, como o tempo.'],
  ],
  summary: ['Barras: comparar.', 'Linhas: evolução.', 'Setores: partes do todo; ângulo = % × 360°.', 'Sempre leia título, eixos e unidades.'],
  checks: [['Setor de 10% tem quantos graus?', '36°']],
  links: [['m02.t01', 'Razões.'], ['m03.t02', 'Cálculo percentual.'], [1, 'Distribuição de frequência.']],
  exercises: [
    mc('EASY', 'concept', 'tipo-grafico', 'Qual gráfico é mais adequado para mostrar a evolução do preço da gasolina mês a mês?', 'Gráfico de linhas', [['Gráfico de setores', 'Setores mostram partes de um todo.'], ['Pictograma', 'Pictogramas comparam quantidades, não tendências finas.'], ['Tabela de dupla entrada', 'A tabela não mostra a tendência de relance.']], ['Evolução no tempo: linhas.']),
    mc('EASY', 'direct', 'angulo-setor', 'Num gráfico de setores, uma categoria corresponde a 40% do total. Qual o ângulo do setor?', '144°', [['40°', 'Multiplique 0,4 por 360°.'], ['90°', '90° é 25%.'], ['160°', '0,4·360 = 144.']], ['0,4·360 = 144°.']),
    mc('MEDIUM', 'interpretation', 'leitura-tabela', 'Uma tabela mostra alunos por turma: A = 30, B = 25, C = 45. Que porcentagem do total está na turma C?', '45%', [['30%', '30% seria a turma A.'], ['55%', '55% são as turmas A e B juntas.'], ['25%', '25% é a turma B.']], ['Total: 100.', '45/100 = 45%.']),
    mc('MEDIUM', 'direct', 'variacao-grafico', 'Um gráfico de linhas mostra 200 visitantes em março e 150 em abril. Qual a variação percentual?', 'Queda de 25%', [['Queda de 50%', '50/200 = 25%.'], ['Queda de 33%', 'Divida pelo valor inicial, 200.'], ['Alta de 25%', 'O número caiu.']], ['Queda: 50.', '50/200 = 0,25 = 25%.']),
    mc('HARD', 'multi-step', 'setores-quantidade', 'Numa pesquisa com 360 pessoas, o setor "ônibus" tem 120°. Quantas pessoas usam ônibus?', '120', [['33', '120°/360° = 1/3 do total.'], ['240', '240 é o restante.'], ['43', '360·(1/3) = 120.']], ['120°/360° = 1/3.', '360/3 = 120 pessoas.']),
    mc('HARD', 'context', 'escala-eixo', 'O eixo de um gráfico de vendas está em "milhares de unidades". A barra de 2023 marca 4,5. Quantas unidades foram vendidas?', '4 500', [['4,5', 'Falta multiplicar pela escala de mil.'], ['45 000', '4,5·1 000 = 4 500.'], ['450', '450 = 4,5·100.']], ['4,5 mil = 4 500.']),
  ],
});

const t01 = lesson(18, 1, {
  title: 'Leitura de distribuição de frequência',
  objective: 'Organizar dados em tabelas de frequência absoluta, relativa e acumulada e interpretá-las.',
  diagnostic: ['Nas notas 7, 8, 7, 9, 7, quantas vezes aparece o 7?', '3', 'Essa é a frequência absoluta do 7.'],
  intro: 'Quando há muitos dados, contamos quantas vezes cada valor (ou faixa de valores) aparece. Essa contagem é a distribuição de frequência, base de quase toda a estatística.',
  concepts: [['Frequência absoluta', 'Quantas vezes cada valor aparece. Ex.: 8 alunos tiraram nota 7.'], ['Frequência relativa', 'É a frequência absoluta dividida pelo total, em geral em porcentagem. 8 de 40 alunos = 20%. Somando todas, dá 100%.'], ['Frequência acumulada', 'É a soma das frequências até aquela linha da tabela. Responde perguntas como “quantos tiraram até 7?”.'], ['Classes', 'Quando os dados são medidas (altura, peso), juntamos em faixas, como 150 ⊢ 160 cm (de 150 até antes de 160).']],
  steps: [
    ['Conte cada valor ou faixa.', 'Gera fᵢ.'],
    ['Divida pelo total n.', 'Gera a frequência relativa.'],
    ['Some de cima para baixo.', 'Gera a acumulada.'],
  ],
  examples: [
    ['Relativa', 'direct', 'Em 40 alunos, 10 tiraram nota 8. Qual a frequência relativa da nota 8?', ['10/40 = 0,25.'], '25%'],
    ['Classes', 'interpretation', 'Alturas: 150 ⊢ 160 (4 alunos), 160 ⊢ 170 (10), 170 ⊢ 180 (6). Quantos têm menos de 170 cm?', ['Acumulada até 160 ⊢ 170: 4 + 10.'], '14'],
  ],
  mistakes: [
    ['Somar relativas e não chegar a 100%.', 'Confira: a soma deve dar 100% (salvo arredondamento).'],
    ['Confundir 160 ⊢ 170 com incluir o 170.', 'O símbolo ⊢ inclui o 160 e exclui o 170.'],
    ['Dividir pela frequência em vez de pelo total.', 'Relativa = fᵢ/n.'],
  ],
  summary: ['fᵢ: contagem.', 'frᵢ = fᵢ/n.', 'Fᵢ: acumulada.', '⊢: inclui a esquerda, exclui a direita.'],
  checks: [['Total 50, frequência 15. Relativa?', '30%']],
  links: [[2, 'Tabelas e gráficos.'], [3, 'Média a partir da tabela.'], ['m02.t01', 'Razões.']],
  exercises: [
    mc('EASY', 'direct', 'frequencia-absoluta', 'Nos dados 2, 3, 3, 5, 3, 2, 5, 3, qual a frequência absoluta do 3?', '4', [['3', 'Conte de novo: há quatro números 3.'], ['8', '8 é o total de dados.'], ['50%', '50% é a frequência relativa.']], ['O 3 aparece 4 vezes.']),
    mc('EASY', 'concept', 'frequencia-relativa', 'A soma de todas as frequências relativas de uma tabela é:', '100%', [['O total de dados', 'Isso é a soma das absolutas.'], ['50%', 'Todas as partes somam o todo.'], ['1 000', 'Em porcentagem, o todo é 100%.']], ['Soma das partes = 100%.']),
    mc('MEDIUM', 'direct', 'relativa-calculo', 'Numa turma de 32 alunos, 8 vão a pé para a escola. Qual a frequência relativa?', '25%', [['8%', 'Divida 8 por 32.'], ['24%', '8/32 = 0,25.'], ['4%', '32/8 = 4, a conta invertida.']], ['8/32 = 0,25 = 25%.']),
    mc('MEDIUM', 'interpretation', 'acumulada', 'Idades: 14 anos (5), 15 anos (12), 16 anos (8), 17 anos (5). Quantos têm até 16 anos?', '25', [['8', '8 têm exatamente 16.'], ['30', '30 é o total; tire os de 17.'], ['20', '5 + 12 + 8 = 25.']], ['5 + 12 + 8 = 25.']),
    mc('HARD', 'multi-step', 'classes', 'Salários (mil R$): 1 ⊢ 2 (10), 2 ⊢ 3 (25), 3 ⊢ 4 (10), 4 ⊢ 5 (5). Que porcentagem ganha pelo menos 3 mil?', '30%', [['20%', 'Some as duas últimas classes: 15.'], ['50%', '50 é o total de pessoas.'], ['70%', '70% ganha menos de 3 mil.']], ['Total: 50.', 'Pelo menos 3: 10 + 5 = 15.', '15/50 = 30%.']),
    mc('HARD', 'context', 'frequencia-contexto', 'Numa pesquisa, 45% de 600 pessoas preferem praia, 35% campo e o resto cidade. Quantas preferem cidade?', '120', [['20', '20% de 600 = 120.'], ['210', '210 preferem campo.'], ['270', '270 preferem praia.']], ['Cidade: 100 − 45 − 35 = 20%.', '0,2·600 = 120.']),
  ],
});

const t03 = lesson(18, 3, {
  title: 'Média simples e ponderada',
  objective: 'Calcular e interpretar a média aritmética simples e a ponderada.',
  diagnostic: ['Média de 4, 6 e 8?', '6', '(4 + 6 + 8)/3 = 6.'],
  intro: 'A média resume um conjunto num único valor: é o que cada um teria se tudo fosse dividido igualmente. Quando os valores têm importâncias diferentes, usamos pesos.',
  concepts: [['Média simples', 'Some todos os valores e divida pela quantidade. Notas 6, 7 e 8: (6 + 7 + 8) ÷ 3 = 7.'], ['Média ponderada', 'Quando alguns valores “valem mais” (têm peso maior): multiplique cada valor pelo seu peso, some tudo e divida pela soma dos pesos.'], ['Cuidado com extremos', 'Um valor muito alto ou muito baixo puxa a média. Um único salário enorme aumenta muito a média de uma empresa.']],
  steps: [
    ['Some os valores (multiplicados pelos pesos, se houver).', 'Numerador.'],
    ['Divida pela quantidade (ou pela soma dos pesos).', 'Denominador.'],
    ['Confira se o resultado fica entre o menor e o maior valor.', 'Teste rápido.'],
  ],
  examples: [
    ['Ponderada', 'direct', 'Provas: 6 (peso 1), 8 (peso 2), 9 (peso 2). Média?', ['6 + 16 + 18 = 40.', 'Pesos: 5.', '40/5 = 8.'], '8'],
    ['Nota que falta', 'interpretation', 'Média de 3 provas tem que ser 7. Já tirou 6 e 7. Quanto precisa na terceira?', ['Soma necessária: 21.', '21 − 13 = 8.'], '8'],
  ],
  mistakes: [
    ['Dividir a ponderada pela quantidade de valores.', 'Divida pela soma dos pesos.'],
    ['Fazer média de médias de grupos de tamanhos diferentes.', 'Pondere pelo tamanho de cada grupo.'],
    ['Esquecer valores iguais a zero.', 'Zero também conta na quantidade.'],
  ],
  summary: ['Simples: soma ÷ n.', 'Ponderada: Σ(x·p) ÷ Σp.', 'A média sofre com extremos.'],
  checks: [['Média de 10, 0 e 5?', '5']],
  links: [[1, 'Tabelas de frequência.'], [4, 'Mediana e moda.'], ['m23.t01', 'Médias de amostras.']],
  exercises: [
    mc('EASY', 'direct', 'media-simples', 'Qual a média de 5, 7, 9 e 11?', '8', [['32', '32 é a soma; divida por 4.'], ['7', 'A soma é 32: 32/4 = 8.'], ['9', '9 é um dos valores, não a média.']], ['32/4 = 8.']),
    mc('EASY', 'concept', 'media-extremo', 'Salários: 2, 2, 3, 3 e 40 (mil R$). A média de 10 mil representa bem o grupo?', 'Não, porque o valor 40 puxa a média para cima', [['Sim, porque a média sempre representa bem', 'Extremos distorcem a média.'], ['Sim, porque 10 está entre 2 e 40', 'Estar no intervalo não basta.'], ['Não, porque a média está errada', 'A conta está certa: 50/5 = 10.']], ['Valor extremo distorce a média.']),
    mc('MEDIUM', 'direct', 'media-ponderada', 'Notas 7 (peso 3) e 9 (peso 1). Qual a média ponderada?', '7,5', [['8', '8 é a média simples.'], ['30', '30 é a soma ponderada; divida por 4.'], ['6', '(21 + 9)/4 = 7,5.']], ['21 + 9 = 30.', '30/4 = 7,5.']),
    mc('MEDIUM', 'interpretation', 'nota-faltante', 'Para passar, a média de 4 provas deve ser 6. As três primeiras notas foram 5, 6 e 5. Quanto precisa na quarta?', '8', [['6', 'A soma precisa ser 24; já tem 16.'], ['7', '16 + 7 = 23 < 24.'], ['10', '16 + 10 = 26: mais do que o necessário.']], ['Soma necessária: 24.', '24 − 16 = 8.']),
    mc('HARD', 'multi-step', 'media-grupos', 'A turma A (20 alunos) teve média 6; a turma B (30 alunos) teve média 8. Qual a média geral?', '7,2', [['7', '7 ignora os tamanhos diferentes.'], ['14', 'Médias não se somam.'], ['6,8', '(120 + 240)/50 = 7,2.']], ['Soma A: 120; soma B: 240.', '360/50 = 7,2.']),
    mc('HARD', 'context', 'media-novo-valor', 'A média de idade de 5 amigos é 20 anos. Entra um sexto amigo e a média passa a 21. Qual a idade dele?', '26', [['21', 'A soma precisa subir de 100 para 126.'], ['22', '126 − 100 = 26.'], ['41', '41 seria somar as médias.']], ['Soma antes: 100.', 'Soma depois: 126.', 'Idade: 26.']),
  ],
});

const t04 = lesson(18, 4, {
  title: 'Mediana e moda',
  objective: 'Encontrar mediana e moda e decidir qual medida de centro representa melhor os dados.',
  diagnostic: ['Mediana de 3, 9, 5?', '5', 'Ordenando: 3, 5, 9; o do meio é 5.'],
  intro: 'A mediana é o valor do meio dos dados ordenados; a moda é o mais frequente. Ao contrário da média, a mediana não é puxada por valores extremos.',
  concepts: [['Mediana', 'Coloque os valores em ordem. Com quantidade ímpar, a mediana é o do meio. Com quantidade par, é a média dos dois do meio.'], ['Moda', 'É o valor que mais aparece. Pode haver mais de uma moda, ou nenhuma.'], ['Qual usar', 'Com valores extremos (como salários), a mediana representa melhor o “típico”. Para dados que não são números (cores, marcas), use a moda.']],
  steps: [
    ['Ordene os dados.', 'Sem ordenar, a mediana sai errada.'],
    ['Ache a posição central: (n + 1)/2.', 'Funciona para n ímpar; para n par, pegue os dois do meio.'],
    ['Conte as repetições para a moda.', 'O mais frequente.'],
  ],
  examples: [
    ['n par', 'direct', 'Mediana de 4, 8, 2, 10, 6, 12.', ['Ordenado: 2, 4, 6, 8, 10, 12.', 'Centrais: 6 e 8.', 'Mediana: 7.'], '7'],
    ['Escolha', 'interpretation', 'Preços de casas: 200, 220, 230, 250 e 2 000 (mil R$). Média ou mediana?', ['Média: 580, distorcida.', 'Mediana: 230.'], 'Mediana (230 mil)'],
  ],
  mistakes: [
    ['Pegar o termo do meio sem ordenar.', 'Ordene primeiro.'],
    ['Com n par, escolher só um dos centrais.', 'Faça a média dos dois.'],
    ['Dizer que a moda é a frequência.', 'A moda é o valor, não quantas vezes aparece.'],
  ],
  summary: ['Mediana: meio dos dados ordenados.', 'Moda: valor mais frequente.', 'Mediana resiste a extremos.'],
  checks: [['Moda de 1, 2, 2, 3, 3, 3?', '3']],
  links: [[3, 'Média.'], [6, 'Quartis dividem os dados como a mediana.'], [5, 'Medidas de dispersão.']],
  exercises: [
    mc('EASY', 'direct', 'mediana-impar', 'Qual a mediana de 7, 2, 9, 4, 5?', '5', [['9', 'Ordene antes: 2, 4, 5, 7, 9.'], ['5,4', '5,4 é a média.'], ['4', '4 é o segundo termo ordenado.']], ['Ordenado: 2, 4, 5, 7, 9.', 'Centro: 5.']),
    mc('EASY', 'concept', 'moda', 'Numa pesquisa de cor preferida: azul 12, verde 8, vermelho 15. Qual a moda?', 'Vermelho', [['15', '15 é a frequência; a moda é o valor.'], ['Azul', 'Vermelho aparece mais.'], ['Não há moda', 'Vermelho é o mais frequente.']], ['Mais frequente: vermelho.']),
    mc('MEDIUM', 'direct', 'mediana-par', 'Qual a mediana de 3, 10, 6, 1, 8, 4?', '5', [['6', 'Com n par, faça a média dos dois centrais.'], ['4', 'Os centrais são 4 e 6.'], ['5,3', '5,3 é aproximadamente a média.']], ['Ordenado: 1, 3, 4, 6, 8, 10.', '(4 + 6)/2 = 5.']),
    mc('MEDIUM', 'interpretation', 'escolha-medida', 'Numa empresa, 9 funcionários ganham R$ 3 000 e o dono ganha R$ 63 000. Qual medida representa melhor o salário típico?', 'A mediana, R$ 3 000', [['A média, R$ 9 000', 'O salário do dono distorce a média.'], ['A média, R$ 6 600', 'A média é (27 000 + 63 000)/10 = 9 000.'], ['A soma, R$ 90 000', 'A soma não é uma medida de centro.']], ['Média: 90 000/10 = 9 000.', 'Mediana: 3 000.']),
    mc('HARD', 'multi-step', 'mediana-tabela', 'Notas: 5 (3 alunos), 6 (4 alunos), 8 (2 alunos), 10 (1 aluno). Qual a mediana?', '6', [['7', 'Com 10 alunos, os centrais (5º e 6º) são ambos 6.'], ['6,5', 'Os dois termos centrais são 6 e 6.'], ['5', 'O 5 vai só até a 3ª posição.']], ['n = 10.', '5º e 6º termos: 6 e 6.', 'Mediana: 6.']),
    mc('HARD', 'context', 'mediana-novo-valor', 'Os tempos (min) de 5 corredores foram 30, 32, 35, 40 e 41. Chega um sexto com 60 min. O que acontece com a mediana?', 'Passa de 35 para 37,5', [['Continua 35', 'Com 6 dados, a mediana é a média do 3º e 4º.'], ['Passa para 40', '(35 + 40)/2 = 37,5.'], ['Passa para 39,7', '39,7 é a nova média.']], ['Novos dados: 30, 32, 35, 40, 41, 60.', '(35 + 40)/2 = 37,5.']),
  ],
});

const t05 = lesson(18, 5, {
  title: 'Amplitude',
  objective: 'Calcular a amplitude e entender por que medir a dispersão complementa a média.',
  diagnostic: ['Maior valor 30, menor 12. Qual a diferença?', '18', 'Essa é a amplitude.'],
  intro: 'Duas turmas podem ter a mesma média e comportamentos bem diferentes: numa, todos tiram perto de 7; na outra, há notas 2 e 10. Medidas de dispersão mostram o quanto os dados se espalham. A mais simples é a amplitude.',
  concepts: [['O que é', 'Amplitude = maior valor − menor valor. Mostra o tamanho da “faixa” onde os dados estão.'], ['Vantagem', 'É fácil e rápida de calcular.'], ['Limitação', 'Usa só dois valores. Um único valor muito diferente já muda tudo.']],
  steps: [
    ['Ache o maior e o menor valor.', 'Não precisa ordenar tudo.'],
    ['Subtraia.', 'A = máx − mín.'],
    ['Compare amplitudes para saber qual conjunto é mais espalhado.', 'Maior amplitude, mais espalhado (nos extremos).'],
  ],
  examples: [
    ['Temperaturas', 'direct', 'Mínima −3 °C e máxima 12 °C. Amplitude térmica?', ['12 − (−3) = 15.'], '15 °C'],
    ['Comparação', 'interpretation', 'Turma A: 6, 7, 7, 8. Turma B: 2, 7, 8, 11. Ambas têm média 7. Qual é mais homogênea?', ['A: amplitude 2.', 'B: amplitude 9.'], 'Turma A'],
  ],
  mistakes: [
    ['Errar com negativos: 12 − 3 em vez de 12 + 3.', 'Subtrair negativo é somar.'],
    ['Achar que mesma média significa dados parecidos.', 'A dispersão pode ser bem diferente.'],
    ['Usar a amplitude com um valor extremo isolado sem comentar.', 'Um único extremo muda tudo; considere quartis ou desvio padrão.'],
  ],
  summary: ['A = máx − mín.', 'Mede espalhamento de forma simples.', 'Sensível a extremos.'],
  checks: [['Amplitude de 4, 9, 1, 7?', '8']],
  links: [[4, 'Medidas de centro.'], [6, 'Amplitude interquartil.'], [7, 'Desvio padrão.']],
  exercises: [
    mc('EASY', 'direct', 'amplitude', 'Qual a amplitude de 15, 8, 22, 11, 19?', '14', [['7', '22 − 8 = 14.'], ['22', '22 é o máximo.'], ['15', 'Use máximo − mínimo.']], ['22 − 8 = 14.']),
    mc('EASY', 'concept', 'dispersao', 'Duas turmas têm média 7. Na turma X a amplitude é 1; na Y é 8. Isso indica que:', 'as notas da turma X são mais parecidas entre si', [['a turma Y foi melhor', 'As médias são iguais.'], ['as duas turmas são iguais', 'A dispersão é diferente.'], ['a turma X tem mais alunos', 'Amplitude não mede quantidade.']], ['Menor amplitude: dados mais concentrados.']),
    mc('MEDIUM', 'direct', 'amplitude-negativos', 'Temperaturas de uma cidade num dia: mínima −5 °C e máxima 9 °C. Qual a amplitude térmica?', '14 °C', [['4 °C', '9 − (−5) = 14.'], ['9 °C', '9 é a máxima.'], ['−14 °C', 'Amplitude é positiva.']], ['9 − (−5) = 14.']),
    mc('MEDIUM', 'interpretation', 'amplitude-extremo', 'Idades num grupo: 20, 21, 22, 22, 23 e 70. O que acontece com a amplitude se retirarmos o 70?', 'Cai de 50 para 3', [['Cai de 50 para 2', '23 − 20 = 3.'], ['Não muda', 'O 70 é o máximo.'], ['Cai de 70 para 23', 'Amplitude é máx − mín.']], ['Com 70: 50.', 'Sem 70: 23 − 20 = 3.']),
    mc('HARD', 'multi-step', 'amplitude-incognita', 'Os dados 12, x, 20, 15 têm amplitude 10, e x é o menor valor. Quanto vale x?', '10', [['22', 'Se x é o menor, x = 20 − 10.'], ['2', 'O máximo é 20, não 12.'], ['5', '20 − 10 = 10.']], ['Máximo: 20.', '20 − x = 10 → x = 10.']),
    mc('HARD', 'context', 'amplitude-decisao', 'Dois fornecedores entregam em média em 5 dias. A tem prazos entre 4 e 6 dias; B entre 1 e 12 dias. Para quem precisa de previsibilidade, qual escolher?', 'A, pois tem amplitude 2 contra 11 de B', [['B, pois às vezes entrega em 1 dia', 'B é imprevisível: pode levar 12 dias.'], ['Tanto faz, as médias são iguais', 'A dispersão é muito diferente.'], ['B, pois tem amplitude maior', 'Maior amplitude é menos previsível.']], ['A: 6 − 4 = 2.', 'B: 12 − 1 = 11.']),
  ],
});

const t06 = lesson(18, 6, {
  title: 'Quartis e interpretação',
  objective: 'Encontrar os quartis, calcular a amplitude interquartil e interpretar o que eles dizem sobre os dados.',
  diagnostic: ['A mediana divide os dados ordenados em quantas partes?', '2', 'Metade abaixo, metade acima.'],
  intro: 'Os quartis cortam os dados ordenados em quatro partes iguais. Q1 deixa 25% abaixo, Q2 é a mediana, Q3 deixa 75% abaixo. A distância Q3 − Q1 mostra o espalhamento da metade central.',
  concepts: [['Quartis', 'São três valores que dividem os dados, em ordem, em quatro partes com a mesma quantidade. O do meio, Q2, é a mediana.'], ['Q1 e Q3', 'Q1 é a mediana da metade de baixo; Q3 é a mediana da metade de cima. (Com quantidade ímpar, a mediana não entra em nenhuma das metades.)'], ['Amplitude interquartil', 'AIQ = Q3 − Q1: o tamanho da faixa onde ficam os 50% do meio. Valores extremos não a afetam.'], ['Valores fora da curva', 'Pela regra usual, são atípicos os valores abaixo de Q1 − 1,5 · AIQ ou acima de Q3 + 1,5 · AIQ.']],
  steps: [
    ['Ordene e ache a mediana (Q2).', 'Divide em metades.'],
    ['Ache a mediana de cada metade: Q1 e Q3.', 'Cada uma divide a metade em duas.'],
    ['Calcule AIQ = Q3 − Q1 e interprete.', 'Espalhamento central.'],
  ],
  examples: [
    ['Quartis', 'direct', 'Dados: 2, 4, 5, 7, 8, 10, 12, 15.', ['Q2 = (7 + 8)/2 = 7,5.', 'Metade inferior 2, 4, 5, 7: Q1 = 4,5.', 'Metade superior 8, 10, 12, 15: Q3 = 11.'], 'Q1 = 4,5; Q2 = 7,5; Q3 = 11'],
    ['Interpretação', 'interpretation', 'Numa prova, Q1 = 5 e Q3 = 8. O que isso diz?', ['25% tiraram até 5; 25% tiraram 8 ou mais.', 'Metade central entre 5 e 8.'], '50% das notas entre 5 e 8'],
  ],
  mistakes: [
    ['Calcular quartis sem ordenar.', 'Ordene primeiro.'],
    ['Achar que Q1 é 1/4 do maior valor.', 'Q1 é uma posição nos dados ordenados.'],
    ['Confundir AIQ com amplitude total.', 'AIQ usa Q3 − Q1.'],
  ],
  summary: ['Q1, Q2 (mediana), Q3.', 'AIQ = Q3 − Q1.', '50% dos dados ficam entre Q1 e Q3.'],
  checks: [['Q1 = 10, Q3 = 18. AIQ?', '8']],
  links: [[4, 'Mediana.'], ['m23.t06', 'Boxplots usam os quartis.'], [5, 'Amplitude total.']],
  exercises: [
    mc('EASY', 'concept', 'quartil-significado', 'Se Q3 de um conjunto de salários é R$ 4 000, isso significa que:', '75% dos salários são de até R$ 4 000', [['25% ganham até R$ 4 000', 'Isso é Q1.'], ['todos ganham R$ 4 000', 'Q3 é uma posição, não o valor de todos.'], ['a média é R$ 4 000', 'Quartil não é média.']], ['Q3 deixa 75% abaixo.']),
    mc('EASY', 'direct', 'aiq', 'Num conjunto, Q1 = 12 e Q3 = 30. Qual a amplitude interquartil?', '18', [['42', 'Subtraia: 30 − 12.'], ['21', '21 é a média de Q1 e Q3.'], ['9', 'Não divida por 2.']], ['30 − 12 = 18.']),
    mc('MEDIUM', 'direct', 'quartis-calculo', 'Dados: 1, 3, 4, 6, 9, 11, 13, 14. Quais são Q1 e Q3?', 'Q1 = 3,5 e Q3 = 12', [['Q1 = 3 e Q3 = 13', 'Com metades pares, faça a média dos dois centrais.'], ['Q1 = 4 e Q3 = 11', 'Metade inferior: 1, 3, 4, 6 → (3 + 4)/2.'], ['Q1 = 2 e Q3 = 13,5', 'Use os dois termos centrais de cada metade.']], ['Inferior 1, 3, 4, 6: Q1 = 3,5.', 'Superior 9, 11, 13, 14: Q3 = 12.']),
    mc('MEDIUM', 'interpretation', 'quartil-posicao', 'Numa turma, Q1 = 5, Q2 = 6,5 e Q3 = 8. Um aluno tirou 8,5. Em que faixa ele está?', 'Entre os 25% maiores notas', [['Entre os 25% menores', 'Abaixo de 5 seria o grupo inferior.'], ['Exatamente na mediana', 'A mediana é 6,5.'], ['Na metade de baixo', '8,5 > Q2.']], ['8,5 > Q3 = 8: está no quarto superior.']),
    mc('HARD', 'multi-step', 'atipico', 'Num conjunto, Q1 = 20 e Q3 = 30. Pela regra 1,5·AIQ, qual valor seria considerado atípico?', '50', [['44', 'O limite superior é 30 + 15 = 45; 44 está dentro.'], ['10', 'O limite inferior é 20 − 15 = 5; 10 está dentro.'], ['35', '35 está dentro dos limites.']], ['AIQ = 10; 1,5·10 = 15.', 'Limites: 5 e 45.', '50 > 45: atípico.']),
    mc('HARD', 'context', 'quartis-comparacao', 'Escola A: Q1 = 5, Q3 = 9. Escola B: Q1 = 6, Q3 = 7. As medianas são iguais. O que se conclui?', 'As notas da metade central de B são mais concentradas', [['A tem notas melhores', 'As medianas são iguais.'], ['B tem notas piores', 'B tem Q1 maior que A.'], ['As escolas são iguais', 'AIQ de A é 4; de B é 1.']], ['AIQ A = 4; AIQ B = 1.', 'B é mais concentrada.']),
  ],
});

const t07 = lesson(18, 7, {
  title: 'Variância e desvio padrão',
  objective: 'Calcular variância e desvio padrão de pequenos conjuntos e interpretá-los como medida de dispersão em torno da média.',
  diagnostic: ['A média de 2, 4 e 6 é 4. Qual a distância do 2 até a média?', '2', '|2 − 4| = 2.'],
  intro: 'O desvio padrão mede, em média, o quanto os dados se afastam da média. Pequeno: dados concentrados. Grande: dados espalhados. Ele usa todos os valores, ao contrário da amplitude.',
  concepts: [['Desvio', 'É a distância de cada valor até a média (valor − média). Somando todos os desvios, sempre dá zero.'], ['Variância', 'Eleve cada desvio ao quadrado (para sumir o sinal) e tire a média desses quadrados.'], ['Desvio padrão', 'É a raiz quadrada da variância. Fica na mesma unidade dos dados e diz quanto, em geral, os valores se afastam da média. Pequeno: dados parecidos. Grande: dados espalhados.'], ['Em amostras', 'Quando os dados são uma amostra (e não a população inteira), costuma-se dividir por n − 1 em vez de n.']],
  steps: [
    ['Calcule a média.', 'Referência para os desvios.'],
    ['Calcule cada desvio e eleve ao quadrado.', 'O quadrado elimina sinais.'],
    ['Faça a média dos quadrados (variância) e tire a raiz (desvio padrão).', 'Volta à unidade original.'],
  ],
  examples: [
    ['Cálculo', 'direct', 'Dados 2, 4, 6, 8. Variância e desvio padrão (população).', ['Média: 5.', 'Desvios²: 9, 1, 1, 9 → soma 20.', 'σ² = 5; σ = √5 ≈ 2,24.'], 'σ² = 5; σ ≈ 2,24'],
    ['Comparação', 'interpretation', 'Duas máquinas enchem pacotes de 500 g: A com σ = 2 g; B com σ = 15 g. Qual é mais confiável?', ['Menor σ: menos variação.'], 'A'],
  ],
  mistakes: [
    ['Somar os desvios sem elevar ao quadrado.', 'A soma dos desvios dá sempre zero.'],
    ['Esquecer a raiz no desvio padrão.', 'Variância está em unidade²; desvio padrão volta à unidade.'],
    ['Achar que desvio padrão alto é "bom" ou "ruim" sempre.', 'Ele só mede espalhamento; depende do contexto.'],
  ],
  summary: ['σ² = média dos desvios ao quadrado.', 'σ = √σ².', 'Pequeno: concentrado; grande: espalhado.'],
  checks: [['Desvio padrão de 5, 5, 5, 5?', '0']],
  links: [[3, 'Média.'], ['m04.t05', 'Raiz quadrada.'], ['m23.t07', 'Distribuição normal.']],
  exercises: [
    mc('EASY', 'concept', 'desvio-zero', 'Se todos os valores de um conjunto são iguais, o desvio padrão é:', '0', [['1', 'Não há afastamento da média.'], ['igual à média', 'Desvio mede afastamento, não posição.'], ['impossível de calcular', 'Todos os desvios são 0.']], ['Todos os desvios valem 0.']),
    mc('EASY', 'direct', 'variancia-raiz', 'A variância de um conjunto é 16. Qual o desvio padrão?', '4', [['256', '256 = 16²; faça a raiz.'], ['8', '√16 = 4.'], ['16', '16 é a variância.']], ['σ = √16 = 4.']),
    mc('MEDIUM', 'direct', 'variancia-calculo', 'Qual a variância (população) de 1, 3, 5?', '8/3', [['3', '3 é a média.'], ['8', '8 é a soma dos quadrados; divida por 3.'], ['2', '2 é o desvio do 1 e do 5, não a variância.']], ['Média: 3.', 'Desvios²: 4, 0, 4 → soma 8.', 'σ² = 8/3.']),
    mc('MEDIUM', 'interpretation', 'comparar-desvio', 'Dois atletas têm média de 10 s nos 100 m. A tem σ = 0,1 s; B tem σ = 0,6 s. O que se conclui?', 'A é mais regular', [['B é mais rápido', 'As médias são iguais.'], ['A é mais lento', 'As médias são iguais.'], ['B é mais regular', 'B varia mais.']], ['Menor σ: menos variação.']),
    mc('HARD', 'multi-step', 'desvio-padrao-calculo', 'Qual o desvio padrão (população) de 2, 4, 4, 4, 5, 5, 7, 9?', '2', [['4', '4 é a variância.'], ['5', '5 é a média.'], ['32', '32 é a soma dos quadrados dos desvios.']], ['Média: 40/8 = 5.', 'Desvios²: 9, 1, 1, 1, 0, 0, 4, 16 → 32.', 'σ² = 4; σ = 2.']),
    mc('HARD', 'context', 'desvio-transformacao', 'Todos os salários de uma empresa recebem um aumento fixo de R$ 200. O que acontece com o desvio padrão?', 'Não muda', [['Aumenta R$ 200', 'Todos se deslocam igualmente; o espalhamento é o mesmo.'], ['Dobra', 'Somar uma constante não muda a dispersão.'], ['Fica zero', 'Os salários continuam diferentes.']], ['A média sobe 200; os desvios ficam iguais.']),
  ],
});

const t08 = lesson(18, 8, {
  title: 'Identificação de gráficos enganosos',
  objective: 'Reconhecer gráficos que distorcem a informação e ler os dados corretamente.',
  diagnostic: ['Um gráfico de barras começa o eixo em 90 em vez de 0. As diferenças parecem maiores ou menores?', 'Maiores', 'Cortar o eixo exagera diferenças.'],
  intro: 'Gráficos podem enganar sem mentir nos números: eixo cortado, escalas diferentes, figuras 3D ou áreas desproporcionais. Ler com atenção protege contra conclusões erradas.',
  concepts: [['Eixo que não começa no zero', 'Se o eixo começa em 90, uma diferença pequena entre 95 e 98 parece enorme.'], ['Figuras que crescem nos dois sentidos', 'Dobrar a altura e a largura de um desenho deixa a área 4 vezes maior. O valor dobrou, mas parece ter quadruplicado.'], ['Escala irregular', 'Espaços iguais no eixo representando intervalos diferentes distorcem a tendência.'], ['Recorte escolhido a dedo', 'Mostrar só um período conveniente pode esconder o que realmente está acontecendo.']],
  steps: [
    ['Olhe onde o eixo começa e se a escala é regular.', 'Origem e intervalos.'],
    ['Compare os números, não só o tamanho visual.', 'Calcule a razão real.'],
    ['Pergunte: o período e a fonte são adequados?', 'Contexto completo.'],
  ],
  examples: [
    ['Eixo cortado', 'interpretation', 'Barras de 98 e 100 com eixo começando em 96. Parece que uma é o triplo da outra. Qual a diferença real?', ['Visual: 2 vs 4 acima de 96.', 'Real: 100/98 ≈ 1,02.'], 'cerca de 2%'],
    ['Pictograma', 'direct', 'Um saco de dinheiro desenhado com o dobro de altura e de largura representa o dobro de vendas. Quantas vezes maior parece?', ['Área: 2·2 = 4.'], '4 vezes'],
  ],
  mistakes: [
    ['Julgar pelo tamanho das barras sem ler o eixo.', 'Leia os valores.'],
    ['Confiar em gráficos 3D.', 'A perspectiva distorce proporções.'],
    ['Ignorar a fonte e o período.', 'Recortes podem esconder a tendência.'],
  ],
  summary: ['Eixo cortado exagera diferenças.', 'Figuras escaladas em 2D enganam por área.', 'Compare números, não aparência.'],
  checks: [['Ícone com o triplo de largura e de altura parece quantas vezes maior?', '9']],
  links: [[2, 'Tabelas e gráficos.'], ['m23.t03', 'Correlação e causalidade.'], ['m16.t07', 'Escala muda a área por k².']],
  exercises: [
    mc('EASY', 'concept', 'eixo-truncado', 'O principal problema de um gráfico de barras com o eixo vertical começando em 80 é:', 'exagerar visualmente as diferenças', [['esconder os valores', 'Os valores continuam lá.'], ['inverter as barras', 'A ordem não muda.'], ['nenhum, é sempre correto', 'Para barras, cortar o eixo distorce a comparação.']], ['Barras devem começar em zero.']),
    mc('EASY', 'direct', 'diferenca-real', 'Duas barras mostram 50 e 55, mas o eixo começa em 45. Qual o aumento real de uma para a outra?', '10%', [['100%', 'Visualmente parece o dobro, mas 5/50 = 10%.'], ['50%', 'Calcule 5/50.'], ['5%', 'A diferença é 5 em 50: 10%.']], ['5/50 = 0,1 = 10%.']),
    mc('MEDIUM', 'interpretation', 'pictograma-area', 'Um gráfico representa o crescimento das vendas de 1 para 3 milhões com uma moeda cujo diâmetro triplicou. Qual a impressão visual?', 'Parece 9 vezes maior', [['Parece 3 vezes maior', 'A área cresce com o quadrado: 3² = 9.'], ['Parece 6 vezes maior', 'Área: 3² = 9.'], ['Parece igual', 'A moeda cresceu.']], ['Área ∝ diâmetro²: 9.']),
    mc('MEDIUM', 'direct', 'escala-irregular', 'O eixo x de um gráfico tem os anos 2000, 2010, 2015, 2016, 2017 igualmente espaçados. Qual o problema?', 'Intervalos de tempo desiguais parecem iguais', [['Os anos estão fora de ordem', 'Estão em ordem crescente.'], ['Faltam valores no eixo y', 'O problema é o eixo x.'], ['Não há problema', '10 anos e 1 ano ocupam o mesmo espaço.']], ['Espaços iguais para 10, 5 e 1 ano distorcem a tendência.']),
    mc('HARD', 'multi-step', 'recorte', 'Uma ação caiu de 100 para 40 em um ano e subiu de 40 para 50 no último mês. Um anúncio mostra só o último mês com "alta de 25%". O que está escondido?', 'Que no ano houve queda de 50%', [['Que a alta foi de 10%', '10/40 = 25%, isso está correto.'], ['Que no ano houve queda de 60%', 'De 100 para 50: queda de 50%.'], ['Nada, o anúncio está completo', 'O recorte esconde a queda anual.']], ['Mês: 10/40 = 25%.', 'Ano: de 100 para 50 = −50%.']),
    mc('HARD', 'context', 'grafico-duplo-eixo', 'Um gráfico mostra vendas (eixo esquerdo de 0 a 100) e lucro (eixo direito de 40 a 45) com linhas que sobem juntas. Por que cuidado?', 'O eixo do lucro foi ampliado e exagera a variação', [['As linhas deveriam ser barras', 'O tipo de gráfico não é o problema principal.'], ['O lucro não pode ser mostrado', 'Pode, com escala honesta.'], ['Vendas e lucro nunca se relacionam', 'Podem se relacionar; o problema é a escala.']], ['Eixo de 40 a 45 amplia pequenas variações.']),
  ],
});

export const M18_LESSONS = byId([t02, t01, t03, t04, t05, t06, t07, t08]);
