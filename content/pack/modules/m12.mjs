// Pack de Matemática · Módulo 12 · Estatística descritiva
export default {
  number: 12, id: 'math.m18', title: 'Gráficos, tabelas, média, moda e mediana', level: 'Nível 2 · Fundamental',
  lessons: {tab: 'math.m18.t02', freq: 'math.m18.t01', media: 'math.m18.t03', medmo: 'math.m18.t04', ampl: 'math.m18.t05', quart: 'math.m18.t06', var: 'math.m18.t07', engan: 'math.m18.t08'},

  objectives: `
**Ao terminar este módulo, você vai conseguir:**

- ler tabelas, gráficos de barras, de linhas, de setores e histogramas, e montar uma distribuição de frequências;
- calcular média simples e ponderada, mediana e moda, e escolher a medida mais adequada;
- medir a dispersão dos dados com amplitude, quartis, variância e desvio padrão;
- identificar gráficos enganosos (eixo cortado, escala desigual, áreas distorcidas).

**Pré-requisitos.** Módulo 6 (porcentagem e proporção) e módulo 5 (raízes quadradas).

**Por que importa.**

- **Escola:** estatística aparece em geografia, biologia e ciências sociais.
- **ENEM:** é um dos temas mais cobrados: leitura de gráficos, média, mediana e moda caem em quase toda prova.
- **Vestibular:** médias ponderadas, mediana de dados agrupados e desvio padrão.
- **Concurso:** médias e interpretação de tabelas são presença garantida.
- **Faculdade:** é a porta de entrada para probabilidade, inferência, ciência de dados e pesquisa em qualquer área.
`,

  theory: `
## 2.1 Tabelas, gráficos e frequências

Os dados de uma pesquisa são organizados numa **distribuição de frequências**:

- **Frequência absoluta (f):** quantas vezes o valor aparece.
- **Frequência relativa:** f ÷ total, em fração ou porcentagem.
- **Frequência acumulada:** soma das frequências até aquele valor.

Cada gráfico serve para uma coisa:

- **Barras ou colunas:** comparar categorias.
- **Linhas:** mostrar evolução no tempo.
- **Setores (pizza):** mostrar partes de um todo. O ângulo de cada setor é (porcentagem) × 360°.
- **Histograma:** barras coladas para dados numéricos agrupados em **classes** (intervalos).

Exemplo: se 25% dos alunos preferem vôlei, o setor tem 0,25 × 360° = 90°.

## 2.2 Medidas de tendência central

**Média aritmética:** soma dos valores dividida pela quantidade.

$$
\\bar{x} = \\frac{x_1 + x_2 + \\cdots + x_n}{n}
$$

**Média ponderada:** cada valor tem um peso.

$$
\\bar{x} = \\frac{p_1 x_1 + p_2 x_2 + \\cdots + p_n x_n}{p_1 + p_2 + \\cdots + p_n}
$$

**Por que funciona.** A média é o valor que, colocado no lugar de todos, mantém a mesma soma. Na ponderada, um valor de peso 3 "conta como se aparecesse 3 vezes".

**Mediana:** o valor do meio, com os dados **em ordem**. Com n ímpar, é o termo central; com n par, a média dos dois centrais.

**Moda:** o valor mais frequente. Pode haver mais de uma (bimodal) ou nenhuma.

**Qual usar.** A média é sensível a valores extremos; a mediana não. Para salários (alguns muito altos), a mediana descreve melhor o "típico". Para categorias (cor preferida), só a moda faz sentido.

## 2.3 Medidas de dispersão

Duas turmas com média 6 podem ser muito diferentes: uma com todas as notas perto de 6, outra com notas 2 e 10. A **dispersão** mede esse espalhamento.

- **Amplitude:** maior valor − menor valor. Simples, mas depende só dos extremos.
- **Quartis:** dividem os dados ordenados em quatro partes iguais. Q1 deixa 25% abaixo, Q2 é a mediana, Q3 deixa 75% abaixo. A **amplitude interquartil** Q3 − Q1 mede o espalhamento dos 50% centrais.

**Variância:** média dos quadrados dos desvios em relação à média.

$$
\\sigma^2 = \\frac{(x_1 - \\bar{x})^2 + \\cdots + (x_n - \\bar{x})^2}{n} \\qquad \\sigma = \\sqrt{\\sigma^2}
$$

**Desvio padrão (σ):** raiz da variância, na mesma unidade dos dados.

**Por que elevar ao quadrado.** Os desvios somam sempre zero (os positivos cancelam os negativos). Elevando ao quadrado, todos ficam positivos. A raiz no fim devolve a unidade original.

(Em amostras, muitos livros dividem por n − 1 em vez de n; neste módulo usamos n, a variância da população.)

## 2.4 Gráficos enganosos

- **Eixo vertical cortado:** começar o eixo em 90 em vez de 0 faz uma diferença de 2% parecer enorme.
- **Escalas desiguais:** intervalos de tempo diferentes no eixo horizontal.
- **Figuras em vez de barras:** dobrar a altura **e** a largura de um ícone quadruplica a área, exagerando a diferença.
- **Porcentagens sem total:** "crescimento de 100%" pode ser de 1 para 2 casos.

Leia sempre os números do eixo, a fonte e o que exatamente está sendo medido.
`,

  examples: `
**Exemplo 1 (média ponderada).** Uma escola calcula a nota final com prova (peso 3), trabalho (peso 2) e participação (peso 1). Um aluno tirou 6, 8 e 10. Qual é a nota final?

1. Soma ponderada: 3 · 6 + 2 · 8 + 1 · 10 = 18 + 16 + 10 = 44.
2. Soma dos pesos: 6.
3. 44 ÷ 6 ≈ 7,33.

**Resposta:** cerca de 7,3.

**Exemplo 2 (mediana com n par).** As idades de 8 pessoas são 23, 31, 19, 27, 45, 22, 30, 28. Qual é a mediana?

1. Em ordem: 19, 22, 23, 27, 28, 30, 31, 45.
2. Os dois centrais são o 4º e o 5º: 27 e 28.
3. Mediana = (27 + 28)/2 = 27,5.

**Resposta:** 27,5 anos.

**Exemplo 3 (média × mediana).** Numa empresa, 9 funcionários ganham R$ 2 000 e o dono ganha R$ 40 000. Compare média e mediana.

1. Média: (9 · 2 000 + 40 000)/10 = 58 000/10 = R$ 5 800.
2. Mediana: em ordem, os dois centrais (5º e 6º) são 2 000: mediana R$ 2 000.
3. A média é puxada pelo salário extremo; a mediana representa melhor o funcionário típico.

**Resposta:** média R$ 5 800; mediana R$ 2 000.

**Exemplo 4 (desvio padrão).** Calcule o desvio padrão de 2, 4, 4, 4, 5, 5, 7, 9.

1. Média: 40/8 = 5.
2. Desvios ao quadrado: 9, 1, 1, 1, 0, 0, 4, 16; soma 32.
3. Variância 32/8 = 4; desvio padrão √4 = 2.

**Resposta:** σ = 2.

**Exemplo 5 (setores).** Numa pesquisa com 360 pessoas, 90 preferem ônibus. Qual é o ângulo desse setor num gráfico de pizza?

1. Frequência relativa: 90/360 = 1/4 = 25%.
2. Ângulo: 0,25 × 360° = 90°.

**Resposta:** 90°.
`,

  mistakes: `
| Erro | Exemplo errado | Correção |
| --- | --- | --- |
| Achar a mediana sem ordenar | 23, 31, 19 → mediana 31 | Ordene: 19, 23, 31 → 23 |
| Média simples quando há pesos | Notas 6, 8, 10 (pesos 3, 2, 1) → 8 | (18 + 16 + 10)/6 ≈ 7,33 |
| Dividir pela soma dos valores na ponderada | 44 ÷ 24 | Divida pela soma dos pesos: 44 ÷ 6 |
| Achar que a moda é a maior frequência | "A moda é 5" (5 vezes) | A moda é o VALOR que aparece 5 vezes |
| Mediana com n par: pegar um só termo | 8 dados → 4º termo | Média do 4º e do 5º |
| Esquecer a raiz no desvio padrão | Variância 4 → σ = 4 | σ = √4 = 2 |
| Confiar no tamanho visual da barra | Eixo começando em 90 | Leia os valores, não a altura |
`,

  shortcut: `
**O atalho (média pelos desvios).** Para calcular a média de números próximos, escolha um valor de referência e faça a média só das diferenças.

Notas 78, 82, 85, 79, 81: referência 80. Diferenças −2, +2, +5, −1, +1, soma 5, média 1. Média = 80 + 1 = 81.

**Por que funciona.** Somar uma constante a todos os valores soma a mesma constante à média: (80 + d₁ + … + 80 + dₙ)/n = 80 + (d₁ + … + dₙ)/n.

**Quando não usar.**

- Quando os valores estão muito espalhados, as diferenças ficam grandes e não ajudam.
- Em médias ponderadas, cada diferença deve ser multiplicada pelo peso; é fácil esquecer.
- Atenção: somar constante não muda o **desvio padrão**; multiplicar todos por k multiplica a média e o desvio por k.
`,

  application: `
**Escolher entre dois fornecedores.** Uma padaria mede o tempo de entrega (em minutos) de dois fornecedores em 5 dias:

- A: 30, 31, 29, 30, 30.
- B: 15, 45, 20, 40, 30.

Os dois têm média 30 minutos. Mas os desvios padrão são muito diferentes:

$$
\\sigma_A = \\sqrt{\\frac{0 + 1 + 1 + 0 + 0}{5}} \\approx 0{,}63 \\qquad \\sigma_B = \\sqrt{\\frac{225 + 225 + 100 + 100 + 0}{5}} = \\sqrt{130} \\approx 11{,}4
$$

O fornecedor A é **previsível**: a padaria pode programar a produção sabendo que o pão chega por volta de 30 minutos. O B às vezes chega em 15, às vezes em 45. A média sozinha esconde essa diferença; a dispersão mostra que A é mais confiável.
`,

  exercises: [
    {level: 'easy', lesson: 'media', skill: 'media-simples', kind: 'direct',
      q: 'Qual é a média de 4, 7, 8, 9 e 12?', a: '8',
      wrong: [['40', '40 é a soma; falta dividir por 5.'], ['8,5', '40 ÷ 5 = 8.'], ['9', '9 não é a média; a soma é 40.']],
      steps: ['Soma: 40.', '40 ÷ 5 = 8.']},
    {level: 'easy', lesson: 'medmo', skill: 'mediana', kind: 'direct',
      q: 'Qual é a mediana de 23, 31, 19, 27 e 45?', a: '27',
      wrong: [['19', 'Os dados precisam estar em ordem: 19, 23, 27, 31, 45.'], ['29', '29 é a média, não a mediana.'], ['31', '31 é o termo central da lista desordenada.']],
      steps: ['Ordem: 19, 23, 27, 31, 45.', 'Termo central: 27.']},
    {level: 'easy', lesson: 'medmo', skill: 'moda', kind: 'direct',
      q: 'Qual é a moda de 3, 5, 5, 7, 5, 8, 7?', a: '5',
      wrong: [['3', '3 é quantas vezes o 5 aparece; a moda é o próprio valor.'], ['7', '7 aparece 2 vezes; 5 aparece 3.'], ['8', '8 aparece uma vez só.']],
      steps: ['5 aparece 3 vezes, mais que qualquer outro.', 'Moda: 5.']},
    {level: 'easy', lesson: 'ampl', skill: 'amplitude', kind: 'direct',
      q: 'As temperaturas de uma semana foram 18, 22, 25, 19, 30, 27 e 21 °C. Qual é a amplitude?', a: '12 °C',
      wrong: [['30 °C', '30 é a máxima; a amplitude é máxima − mínima.'], ['48 °C', 'A amplitude é diferença, não soma.'], ['7 °C', '7 é o número de dias.']],
      steps: ['Máxima 30, mínima 18.', '30 − 18 = 12 °C.']},
    {level: 'easy', lesson: 'freq', skill: 'frequencia-relativa', kind: 'direct',
      q: 'Numa turma de 40 alunos, 14 usam óculos. Qual é a frequência relativa?', a: '35%',
      wrong: [['14%', '14 é a frequência absoluta.'], ['26%', '26 alunos não usam óculos, e isso nem é porcentagem.'], ['2,86%', 'A conta é 14 ÷ 40, não 40 ÷ 14.']],
      steps: ['14 ÷ 40 = 0,35.', '35%.']},
    {level: 'easy', lesson: 'tab', skill: 'grafico-setores', kind: 'direct',
      q: 'Num gráfico de setores, uma categoria representa 25% do total. Qual é o ângulo do setor?', a: '90°',
      wrong: [['25°', 'O ângulo é 25% de 360°.'], ['45°', '45° corresponde a 12,5%.'], ['180°', '180° corresponde a 50%.']],
      steps: ['0,25 × 360° = 90°.']},
    {level: 'easy', lesson: 'tab', skill: 'escolher-grafico', kind: 'concept',
      q: 'Qual gráfico é o mais adequado para mostrar a evolução da inflação mês a mês durante dois anos?', a: 'gráfico de linhas',
      wrong: [['gráfico de setores', 'Setores mostram partes de um todo, não evolução.'], ['tabela de frequências', 'A tabela guarda os dados, mas não mostra a tendência visualmente.'], ['histograma', 'Histograma é para dados agrupados em classes.']],
      steps: ['Evolução ao longo do tempo → gráfico de linhas.']},
    {level: 'easy', lesson: 'medmo', skill: 'mediana-par', kind: 'direct',
      q: 'Qual é a mediana de 19, 22, 23, 27, 28, 30, 31, 45?', a: '27,5',
      wrong: [['27', 'Com 8 dados, a mediana é a média dos dois centrais (27 e 28).'], ['28', 'Use a média do 4º e do 5º termos.'], ['28,125', '28,125 é a média aritmética.']],
      steps: ['n = 8: centrais são o 4º e o 5º: 27 e 28.', '(27 + 28)/2 = 27,5.']},
    {level: 'medium', lesson: 'media', skill: 'media-ponderada', kind: 'context',
      q: 'A nota final é a média de prova (peso 3), trabalho (peso 2) e participação (peso 1). Um aluno tirou 6, 8 e 10. Qual é a nota final, aproximadamente?', a: '7,3',
      wrong: [['8', '8 é a média simples; os pesos mudam o resultado.'], ['14,7', 'Divide-se pela soma dos pesos (6), não por 3.'], ['8,7', 'Os pesos foram trocados de lugar.']],
      steps: ['3 · 6 + 2 · 8 + 1 · 10 = 44.', '44 ÷ 6 ≈ 7,33.']},
    {level: 'medium', lesson: 'media', skill: 'media-faltante', kind: 'multi-step',
      q: 'A média de 4 provas é 7. Qual nota o aluno precisa tirar na 5ª prova para a média passar a ser 7,4?', a: '9',
      wrong: [['7,4', 'Para subir a média, a nova nota deve ser maior que 7,4.'], ['8', 'Com 8: (28 + 8)/5 = 7,2.'], ['10', 'Com 10: (28 + 10)/5 = 7,6.']],
      steps: ['Soma atual: 4 · 7 = 28.', 'Soma necessária: 5 · 7,4 = 37.', '37 − 28 = 9.']},
    {level: 'medium', lesson: 'medmo', skill: 'media-vs-mediana', kind: 'interpretation',
      q: 'Numa empresa, 9 funcionários ganham R$ 2 000 e o dono ganha R$ 40 000. Qual medida representa melhor o salário típico, e quanto vale?', a: 'a mediana, R$ 2 000',
      wrong: [['a média, R$ 5 800', 'A média é puxada pelo salário extremo do dono.'], ['a média, R$ 2 000', 'A média é 58 000 ÷ 10 = 5 800.'], ['a amplitude, R$ 38 000', 'Amplitude mede dispersão, não o valor típico.']],
      steps: ['Média: 58 000/10 = 5 800.', 'Mediana: 2 000. Como há um valor extremo, a mediana representa melhor.']},
    {level: 'medium', lesson: 'freq', skill: 'tabela-frequencia', kind: 'direct',
      q: 'Numa pesquisa, o número de filhos por família foi: 0 filhos (4 famílias), 1 (6), 2 (8), 3 (2). Qual é a média de filhos por família?', a: '1,4',
      wrong: [['1,5', '(0 + 1 + 2 + 3)/4 ignora as frequências.'], ['5', '5 é a média das frequências (20 ÷ 4).'], ['2', '2 é a moda.']],
      steps: ['Soma: 0 · 4 + 1 · 6 + 2 · 8 + 3 · 2 = 28.', 'Total de famílias: 20.', '28 ÷ 20 = 1,4.']},
    {level: 'medium', lesson: 'var', skill: 'desvio-padrao', kind: 'multi-step',
      q: 'Qual é o desvio padrão de 2, 4, 4, 4, 5, 5, 7, 9?', a: '2',
      wrong: [['4', '4 é a variância; o desvio padrão é a raiz.'], ['5', '5 é a média.'], ['0', 'Os desvios somam zero, mas seus quadrados não.']],
      steps: ['Média: 5.', 'Desvios ao quadrado: 9, 1, 1, 1, 0, 0, 4, 16 → soma 32.', 'Variância 4; σ = 2.']},
    {level: 'medium', lesson: 'quart', skill: 'quartis', kind: 'direct',
      q: 'Os dados ordenados são 3, 5, 7, 8, 10, 12, 15, 18. Usando a mediana de cada metade, quanto valem Q1 e Q3?', a: 'Q1 = 6 e Q3 = 13,5',
      wrong: [['Q1 = 5 e Q3 = 15', 'Cada metade tem 4 dados: use a média dos dois centrais.'], ['Q1 = 7 e Q3 = 12', 'Esses são os valores vizinhos da mediana.'], ['Q1 = 9 e Q3 = 13,5', '9 é a mediana geral (Q2).']],
      steps: ['Metade inferior: 3, 5, 7, 8 → Q1 = (5 + 7)/2 = 6.', 'Metade superior: 10, 12, 15, 18 → Q3 = (12 + 15)/2 = 13,5.']},
    {level: 'medium', lesson: 'engan', skill: 'grafico-enganoso', kind: 'interpretation',
      q: 'Um gráfico de barras mostra as vendas de A (98 mil) e B (100 mil), com o eixo vertical começando em 96 mil. A barra de B parece o dobro da de A. O que de fato ocorre?', a: 'B vendeu cerca de 2% a mais que A',
      wrong: [['B vendeu o dobro de A', 'O eixo cortado exagera a diferença: 100 contra 98.'], ['B vendeu 50% a mais que A', 'A diferença é 2 mil sobre 98 mil, cerca de 2%.'], ['Não é possível comparar', 'Os valores estão no gráfico; só a escala engana.']],
      steps: ['Diferença: 2 mil.', '2 ÷ 98 ≈ 0,02 = 2%.']},
    {level: 'hard', lesson: 'media', skill: 'media-grupos', kind: 'multi-step',
      q: 'Uma turma A de 20 alunos tem média 6,0 e uma turma B de 30 alunos tem média 7,0. Qual é a média das duas turmas juntas?', a: '6,6',
      wrong: [['6,5', 'A média simples das médias ignora que B tem mais alunos.'], ['6,4', 'Os pesos foram trocados: B (com média 7) tem 30 alunos.'], ['13', '13 é a soma das médias.']],
      steps: ['Soma das notas: 20 · 6 + 30 · 7 = 120 + 210 = 330.', '330 ÷ 50 = 6,6.']},
    {level: 'hard', lesson: 'var', skill: 'transformacao-dados', kind: 'concept',
      q: 'Todas as notas de uma turma (média 6, desvio padrão 1,5) receberam 1 ponto a mais. Qual é a nova média e o novo desvio padrão?', a: 'média 7 e desvio padrão 1,5',
      wrong: [['média 7 e desvio padrão 2,5', 'Somar uma constante não muda o espalhamento.'], ['média 6 e desvio padrão 1,5', 'A média sobe 1 ponto.'], ['média 7 e desvio padrão 0,5', 'O desvio padrão não diminui ao somar constantes.']],
      steps: ['Somar 1 a todos soma 1 à média: 7.', 'As distâncias até a média não mudam: σ continua 1,5.']},
    {level: 'hard', lesson: 'var', skill: 'comparar-dispersao', kind: 'context',
      q: 'Entregas em minutos: fornecedor A = 30, 31, 29, 30, 30; B = 15, 45, 20, 40, 30. Qual afirmação é correta?', a: 'As médias são iguais, mas A tem desvio padrão bem menor',
      wrong: [['A tem média menor que B', 'As duas médias valem 30.'], ['B é mais confiável porque às vezes entrega em 15 minutos', 'B é imprevisível: varia de 15 a 45.'], ['Os desvios padrão são iguais porque as médias são iguais', 'Média igual não implica dispersão igual.']],
      steps: ['Médias: 150/5 = 30 nos dois.', 'σ_A ≈ 0,63; σ_B = √130 ≈ 11,4.']},
    {level: 'hard', lesson: 'freq', skill: 'histograma', kind: 'interpretation',
      q: 'Num histograma de alturas, as classes 150–160, 160–170, 170–180 e 180–190 cm têm 5, 12, 18 e 5 pessoas. Qual é a classe da mediana?', a: '170–180 cm',
      wrong: [['160–170 cm', 'Até 170 há 17 pessoas; a mediana (20º e 21º) está depois.'], ['150–160 cm', 'Essa classe tem só as 5 primeiras.'], ['180–190 cm', 'Até 180 já há 35 pessoas.']],
      steps: ['Total: 40. A mediana é a média do 20º e do 21º.', 'Acumuladas: 5, 17, 35, 40.', 'O 20º e o 21º estão na classe 170–180.']},
    {level: 'hard', lesson: 'engan', skill: 'pictograma', kind: 'interpretation',
      q: 'Uma propaganda representa vendas com sacos de dinheiro: o de 2024 tem o dobro da altura e o dobro da largura do de 2023. As vendas dobraram. Por que o desenho engana?', a: 'A área do saco ficou 4 vezes maior, exagerando o crescimento',
      wrong: [['O desenho está correto, porque a altura dobrou', 'O olho compara áreas: largura e altura dobradas dão área 4 vezes maior.'], ['A área ficou 2 vezes maior, o que está certo', 'Área = largura × altura: 2 × 2 = 4.'], ['A área ficou 8 vezes maior', '8 seria o volume, se também dobrasse a profundidade.']],
      steps: ['Área ∝ largura × altura.', '2 × 2 = 4: o desenho sugere 4 vezes mais.']},
  ],

  exam: [
    {style: 'ENEM', lesson: 'medmo', skill: 'media-mediana-moda', kind: 'interpretation',
      q: 'Os gols marcados por um time em 10 jogos foram: 0, 1, 1, 2, 2, 2, 3, 3, 4, 6. Qual é a relação correta entre média, mediana e moda?', a: 'média 2,4; mediana 2; moda 2',
      wrong: [['média 2; mediana 2; moda 2', 'A soma é 24, então a média é 2,4.'], ['média 2,4; mediana 2,5; moda 2', 'Os dois centrais são o 5º e o 6º termos: 2 e 2.'], ['média 2,4; mediana 2; moda 3', '2 aparece 3 vezes, mais que o 3 (2 vezes).'], ['média 2,67; mediana 2; moda 2', 'Divide-se por 10 jogos, não por 9.']],
      steps: ['Soma: 24 → média 2,4.', '5º e 6º termos: 2 e 2 → mediana 2.', 'Mais frequente: 2.']},
    {style: 'vestibular', lesson: 'media', skill: 'media-exclusao', kind: 'multi-step',
      q: 'A média de 10 números é 15. Retirando-se um deles, a média dos 9 restantes passa a 14. Qual número foi retirado?', a: '24',
      wrong: [['1', '1 é a diferença das médias, não o número retirado.'], ['14', 'Retirar o 14 manteria a média acima de 14.'], ['15', 'Retirar um número igual à média não muda a média.'], ['29', 'Soma inicial 150; restante 126; 150 − 126 = 24.']],
      steps: ['Soma dos 10: 150.', 'Soma dos 9: 126.', 'Retirado: 150 − 126 = 24.']},
    {style: 'concurso', lesson: 'freq', skill: 'tabela-frequencia', kind: 'direct',
      q: 'Uma tabela mostra a quantidade de servidores por faixa de idade: 20–30 (12), 30–40 (18), 40–50 (20), 50–60 (10). Qual porcentagem tem 40 anos ou mais?', a: '50%',
      wrong: [['33,3%', '20 ÷ 60 considera só a faixa 40–50.'], ['16,7%', '10 ÷ 60 considera só a faixa 50–60.'], ['30%', '30 é o número de servidores, não a porcentagem.'], ['20%', 'A soma de 40–50 e 50–60 é 30 de 60.']],
      steps: ['Total: 60.', '40 ou mais: 20 + 10 = 30.', '30 ÷ 60 = 50%.']},
    {style: 'concurso', lesson: 'media', skill: 'media-ponderada', kind: 'context',
      q: 'Num concurso, as notas de Português, Matemática e Conhecimentos Específicos têm pesos 2, 3 e 5. Um candidato tirou 8, 6 e 7. Qual é sua média?', a: '6,9',
      wrong: [['7', '7 é a média simples.'], ['21', '21 é a soma das notas.'], ['6,5', 'Os pesos mudam o resultado: 69 ÷ 10.'], ['69', '69 é a soma ponderada; falta dividir por 10.']],
      steps: ['2 · 8 + 3 · 6 + 5 · 7 = 16 + 18 + 35 = 69.', '69 ÷ 10 = 6,9.']},
    {style: 'faculdade', lesson: 'var', skill: 'variancia', kind: 'multi-step',
      q: 'Calcule a variância populacional dos dados 1, 3, 5, 7, 9.', a: '8',
      wrong: [['10', '10 é a variância amostral (dividindo por n − 1 = 4).'], ['2,83', '2,83 ≈ √8 é o desvio padrão.'], ['5', '5 é a média.'], ['40', '40 é a soma dos quadrados dos desvios.']],
      steps: ['Média: 25/5 = 5.', 'Desvios ao quadrado: 16, 4, 0, 4, 16 → soma 40.', 'Variância: 40 ÷ 5 = 8.']},
  ],

  summary: `
- **Frequência:** absoluta (contagem), relativa (÷ total), acumulada (soma até ali).
- **Gráficos:** barras (comparar), linhas (tempo), setores (partes do todo; ângulo = % × 360°), histograma (classes).
- **Média:** soma ÷ n. **Ponderada:** Σ(peso·valor) ÷ Σpesos.
- **Mediana:** valor do meio dos dados ordenados (n par: média dos dois centrais).
- **Moda:** valor mais frequente.
- **Valores extremos** afetam a média, não a mediana.
- **Amplitude:** máx − mín. **Quartis:** Q1, Q2 (mediana), Q3.
- **Variância:** média dos quadrados dos desvios. **Desvio padrão:** √variância.
- **Somar constante:** muda a média, não o desvio. **Multiplicar por k:** os dois × k.
- **Gráficos enganosos:** eixo cortado, escala desigual, áreas no lugar de alturas.
`,

  cards: [
    ['Média ponderada', 'Σ(peso × valor) ÷ Σ(pesos).'],
    ['Mediana com número par de dados', 'Média dos dois valores centrais (com os dados em ordem).'],
    ['Moda', 'O valor que mais se repete.'],
    ['Qual medida resiste a valores extremos?', 'A mediana.'],
    ['Ângulo de um setor de 25%', '0,25 × 360° = 90°.'],
    ['Amplitude', 'Maior valor − menor valor.'],
    ['Desvio padrão', 'Raiz quadrada da variância.'],
    ['Somar 1 ponto a todas as notas', 'Média sobe 1; desvio padrão não muda.'],
    ['O que é Q1?', 'Valor que deixa 25% dos dados abaixo.'],
    ['Eixo cortado num gráfico', 'Exagera diferenças pequenas: leia os números.'],
  ],

  minitest: [
    {lesson: 'media', skill: 'media-simples', kind: 'direct', q: 'Qual é a média de 10, 12, 15 e 19?', a: '14',
      wrong: [['56', '56 é a soma.'], ['13,5', '13,5 é a mediana.'], ['15', '56 ÷ 4 = 14.'], ['18,7', 'Divide-se por 4, não por 3.']],
      steps: ['Soma: 56.', '56 ÷ 4 = 14.']},
    {lesson: 'medmo', skill: 'mediana', kind: 'direct', q: 'Qual é a mediana de 8, 3, 9, 1, 6?', a: '6',
      wrong: [['9', 'É preciso ordenar: 1, 3, 6, 8, 9.'], ['5,4', '5,4 é a média.'], ['3', '3 é o 2º termo em ordem.'], ['1', '1 é o menor valor.']],
      steps: ['Ordem: 1, 3, 6, 8, 9.', 'Central: 6.']},
    {lesson: 'media', skill: 'media-ponderada', kind: 'direct', q: 'Notas 5 (peso 1) e 8 (peso 2). Qual é a média ponderada?', a: '7',
      wrong: [['6,5', '6,5 é a média simples.'], ['10,5', 'Divide-se pela soma dos pesos (3).'], ['21', '21 é a soma ponderada.'], ['7,5', '(5 + 16)/3 = 7.']],
      steps: ['5 · 1 + 8 · 2 = 21.', '21 ÷ 3 = 7.']},
    {lesson: 'ampl', skill: 'amplitude', kind: 'direct', q: 'Qual é a amplitude de 12, 7, 20, 15, 9?', a: '13',
      wrong: [['20', '20 é o máximo.'], ['27', 'Amplitude é máximo − mínimo.'], ['8', '20 − 12 não usa o mínimo (7).'], ['5', '5 é a quantidade de dados.']],
      steps: ['Máximo 20, mínimo 7.', '20 − 7 = 13.']},
    {lesson: 'var', skill: 'desvio-padrao', kind: 'direct', q: 'A variância de um conjunto de dados é 9. Qual é o desvio padrão?', a: '3',
      wrong: [['81', 'O desvio é a raiz da variância, não o quadrado.'], ['4,5', 'Desvio padrão não é metade da variância.'], ['9', '9 é a variância.'], ['18', 'O desvio padrão é √9.']],
      steps: ['σ = √9 = 3.']},
  ],
  review: 'questões 1 e 3 → seção 2.2 e o exemplo 1; questão 2 → seção 2.2; questões 4 e 5 → seção 2.3.',
};
