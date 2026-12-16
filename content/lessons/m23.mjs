// Módulo 23 · Estatística e inferência
import {lesson, mc, byId} from './authoring.mjs';

const t01 = lesson(23, 1, {
  title: 'Amostragem e representatividade',
  objective: 'Distinguir população e amostra e reconhecer amostras representativas e os principais tipos de amostragem.',
  diagnostic: ['Para saber o gosto de uma panela de sopa, é preciso tomar tudo?', 'Não', 'Basta uma colherada, se a sopa estiver bem mexida.'],
  intro: 'Raramente dá para perguntar a todos. Estudamos uma amostra e usamos o resultado para estimar a população. Para funcionar, a amostra precisa representar bem a população, como uma colherada de sopa bem mexida.',
  concepts: [['População e amostra', 'População é o grupo inteiro que você quer conhecer (todos os alunos da escola). Amostra é a parte que você realmente pesquisa (100 alunos).'], ['Aleatória simples', 'Todo mundo tem a mesma chance de ser escolhido, como num sorteio.'], ['Estratificada', 'Divida a população em grupos (por exemplo, por série) e sorteie em cada grupo, na mesma proporção que ele tem na população.'], ['Sistemática', 'Escolha um a cada k de uma lista: a cada 10º cliente que entra, por exemplo.'], ['Tamanho', 'Amostras maiores costumam dar resultados mais precisos, desde que sejam bem escolhidas.']],
  steps: [
    ['Defina a população de interesse.', 'Sobre quem se quer concluir.'],
    ['Escolha um método que dê chance a todos os grupos.', 'Evita viés.'],
    ['Use a amostra para estimar e informe a margem de erro.', 'Toda estimativa tem incerteza.'],
  ],
  examples: [
    ['Estratificada', 'direct', 'Uma escola tem 600 alunos do fundamental e 400 do médio. Numa amostra estratificada de 50, quantos do médio?', ['Médio: 40% da população.', '0,4·50 = 20.'], '20'],
    ['Representatividade', 'interpretation', 'Para estimar a renda média de uma cidade, entrevistam-se só pessoas num shopping de luxo. É representativo?', ['Não: superrepresenta pessoas de renda alta.'], 'Não'],
  ],
  mistakes: [
    ['Achar que amostra grande corrige escolha enviesada.', 'Uma amostra enviesada grande continua enviesada.'],
    ['Confundir população com amostra.', 'A amostra é a parte observada.'],
    ['Generalizar para quem não foi representado.', 'Conclusões valem para a população amostrada.'],
  ],
  summary: ['Amostra representa a população.', 'Aleatória, estratificada, sistemática.', 'Tamanho ajuda; viés não se corrige com tamanho.'],
  checks: [['Amostra a cada 20º cliente é que tipo?', 'Sistemática']],
  links: [['m18.t03', 'Médias.'], [2, 'Viés amostral.'], ['m20.t02', 'Sorteio equiprovável.']],
  exercises: [
    mc('EASY', 'concept', 'populacao-amostra', 'Uma pesquisa entrevista 1 000 eleitores para prever o resultado de uma eleição no estado. Os 1 000 entrevistados são:', 'a amostra', [['a população', 'A população são todos os eleitores do estado.'], ['o parâmetro', 'Parâmetro é um número da população.'], ['o viés', 'Viés é uma distorção, não um grupo.']], ['Parte estudada: amostra.']),
    mc('EASY', 'direct', 'tipo-amostragem', 'Uma loja entrevista cada 10º cliente que passa pelo caixa. Que tipo de amostragem é essa?', 'Sistemática', [['Estratificada', 'Não há divisão em grupos.'], ['Por conveniência', 'Há uma regra fixa de seleção.'], ['Censo', 'Censo entrevista todos.']], ['A cada k elementos: sistemática.']),
    mc('MEDIUM', 'direct', 'estratificada', 'Uma empresa tem 300 funcionários na produção, 150 no escritório e 50 na diretoria. Numa amostra estratificada proporcional de 40, quantos são da produção?', '24', [['20', 'A produção é 60% do total: 0,6·40.'], ['13', 'Proporção: 300/500 = 60%.'], ['30', '30 ignora a proporção.']], ['300/500 = 0,6.', '0,6·40 = 24.']),
    mc('MEDIUM', 'interpretation', 'representativa', 'Para saber o tempo médio que os moradores de uma cidade gastam no transporte, qual amostra é mais representativa?', 'Sorteio de endereços em todos os bairros', [['Usuários de um único terminal de ônibus', 'Exclui quem usa outros meios ou outros bairros.'], ['Seguidores de uma página sobre trânsito', 'Quem se interessa pelo tema é um grupo específico.'], ['Funcionários de uma empresa no centro', 'Exclui quem trabalha em outros lugares.']], ['Sorteio por toda a cidade: todos têm chance.']),
    mc('HARD', 'multi-step', 'estimar-populacao', 'Numa amostra aleatória de 200 moradores, 30 usam bicicleta. A cidade tem 80 000 moradores. Qual a estimativa de ciclistas?', '12 000', [['30', '30 é o número da amostra.'], ['2 400', 'Use 30/200 = 15%.'], ['6 000', '0,15·80 000 = 12 000.']], ['30/200 = 15%.', '0,15·80 000 = 12 000.']),
    mc('HARD', 'context', 'amostra-grande', 'Um site recebeu 50 000 votos online numa enquete sobre um político e 70% o aprovaram. Isso indica que 70% da população aprova?', 'Não, porque quem vota numa enquete online não é uma amostra aleatória', [['Sim, porque 50 000 é uma amostra muito grande', 'Tamanho não corrige o viés de autosseleção.'], ['Sim, porque 70% é maioria clara', 'A amostra pode não representar a população.'], ['Não, porque a amostra é pequena demais', '50 000 é grande; o problema é o viés.']], ['Autosseleção: não representativo.']),
  ],
});

const t02 = lesson(23, 2, {
  title: 'Viés amostral',
  objective: 'Identificar fontes de viés em pesquisas: seleção, não resposta, autosseleção, sobrevivência e perguntas tendenciosas.',
  diagnostic: ['Se uma pesquisa sobre uso da internet for feita só por e-mail, ela tende a superestimar ou subestimar o uso?', 'Superestimar', 'Quem não usa internet fica de fora.'],
  intro: 'Viés é um erro sistemático: a amostra ou o método puxam o resultado sempre para o mesmo lado. Diferente do erro aleatório, ele não diminui aumentando a amostra.',
  concepts: [['Viés de seleção', 'Uma parte da população tem menos chance de entrar na amostra. Ex.: pesquisa por telefone fixo deixa de fora quem só usa celular.'], ['Autosseleção', 'Só participa quem quer, como em enquetes online. Em geral, responde quem tem opinião forte.'], ['Não resposta', 'Quem não responde pode pensar diferente de quem responde.'], ['Sobrevivência', 'Olhar só os casos que “sobreviveram”, como estudar só as empresas que deram certo e esquecer as que fecharam.'], ['Pergunta tendenciosa', 'O jeito de perguntar empurra a resposta: “Você concorda que…?”.']],
  steps: [
    ['Pergunte quem ficou de fora da amostra.', 'Revela viés de seleção.'],
    ['Pergunte como as pessoas entraram.', 'Revela autosseleção.'],
    ['Leia a pergunta feita.', 'Revela indução.'],
  ],
  examples: [
    ['Sobrevivência', 'interpretation', 'Estudam-se só empresas de sucesso e conclui-se que "todas arriscaram muito". O que falta?', ['Empresas que arriscaram e faliram não foram vistas.'], 'Viés de sobrevivência'],
    ['Pergunta', 'direct', '"Você concorda que o prefeito, que reduziu a criminalidade, merece reeleição?" Qual o problema?', ['A pergunta afirma um fato favorável e induz o "sim".'], 'Pergunta tendenciosa'],
  ],
  mistakes: [
    ['Achar que muitas respostas garantem bom resultado.', 'Viés não some com o tamanho.'],
    ['Ignorar quem não respondeu.', 'A não resposta pode distorcer.'],
    ['Confiar em enquetes de redes sociais como pesquisa.', 'Há autosseleção.'],
  ],
  summary: ['Viés: erro sistemático.', 'Seleção, autosseleção, não resposta, sobrevivência, pergunta.', 'Aumentar a amostra não resolve.'],
  checks: [['Pesquisa por telefone fixo às 10h sobre emprego: que viés?', 'Seleção']],
  links: [[1, 'Amostragem.'], ['m18.t08', 'Gráficos enganosos.'], [3, 'Correlação e causalidade.']],
  exercises: [
    mc('EASY', 'concept', 'vies-definicao', 'Viés amostral é:', 'um erro sistemático que puxa o resultado para um lado', [['um erro de conta no cálculo da média', 'Viés vem da forma de coletar.'], ['a variação natural entre amostras', 'Essa é a variação aleatória.'], ['o tamanho da amostra', 'Viés não depende do tamanho.']], ['Erro sistemático.']),
    mc('EASY', 'direct', 'autosselecao', 'Uma rádio pede que ouvintes liguem para opinar sobre um tema polêmico. Qual o principal viés?', 'Autosseleção', [['Sobrevivência', 'Não se trata de analisar só sucessos.'], ['Pergunta tendenciosa', 'O problema é quem escolhe participar.'], ['Nenhum', 'Ligam mais os que têm opinião forte.']], ['Participa quem quer.']),
    mc('MEDIUM', 'interpretation', 'sobrevivencia', 'Na guerra, aviões que voltavam tinham furos nas asas. Alguém sugeriu reforçar as asas. Por que isso pode estar errado?', 'Os aviões atingidos em outras partes não voltaram para ser analisados', [['As asas são as partes mais leves', 'O problema é estatístico, não de peso.'], ['A amostra de aviões era pequena', 'O problema é quem ficou fora da amostra.'], ['Os furos eram aleatórios', 'O ponto é que só os sobreviventes foram vistos.']], ['Viés de sobrevivência.']),
    mc('MEDIUM', 'direct', 'pergunta-tendenciosa', 'Qual pergunta é mais neutra?', '"Qual sua opinião sobre o novo horário do comércio?"', [['"Você não acha que o novo horário prejudica os trabalhadores?"', 'Induz a concordar.'], ['"Você apoia o ótimo novo horário do comércio?"', '"Ótimo" induz a resposta.'], ['"Como o novo horário vai melhorar sua vida?"', 'Pressupõe que melhora.']], ['Sem adjetivos nem pressupostos.']),
    mc('HARD', 'multi-step', 'nao-resposta', 'Uma pesquisa de satisfação enviada a 1 000 clientes teve 100 respostas, 90% satisfeitas. Por que não se pode afirmar que 90% dos clientes estão satisfeitos?', 'Os 900 que não responderam podem ter opinião diferente', [['Porque 100 é menos que 1 000', 'O problema é quem respondeu, não só o número.'], ['Porque 90% é um valor alto demais', 'O valor pode ser alto; a questão é a representatividade.'], ['Porque deveria ter 100% de satisfação', 'Não há exigência assim.']], ['Taxa de resposta de 10%.', 'Não resposta pode distorcer.']),
    mc('HARD', 'context', 'vies-selecao', 'Para estimar quantos brasileiros leem livros, uma pesquisa entrevista pessoas na saída de bibliotecas. O resultado tende a:', 'superestimar a proporção de leitores', [['subestimar a proporção de leitores', 'Quem sai de bibliotecas lê mais que a média.'], ['ser exato, se a amostra for grande', 'Tamanho não corrige viés.'], ['não ter relação com a população', 'Tem relação, mas distorcida para cima.']], ['Seleção de leitores: superestima.']),
  ],
});

const t03 = lesson(23, 3, {
  title: 'Correlação e causalidade',
  objective: 'Interpretar a correlação entre duas variáveis e não confundi-la com relação de causa e efeito.',
  diagnostic: ['Venda de sorvete e afogamentos sobem juntos no verão. Sorvete causa afogamento?', 'Não', 'O calor causa os dois.'],
  intro: 'Duas variáveis estão correlacionadas quando variam juntas. Isso não prova que uma causa a outra: pode haver uma terceira variável, coincidência ou causa no sentido inverso.',
  concepts: [['Correlação positiva', 'Quando uma aumenta, a outra tende a aumentar (horas de estudo e nota).'], ['Correlação negativa', 'Quando uma aumenta, a outra tende a diminuir (velocidade e tempo de viagem).'], ['Coeficiente r', 'Um número de −1 a 1 que mede essa relação. Perto de 1 ou de −1: relação forte, quase em linha reta. Perto de 0: relação fraca.'], ['Variável escondida', 'Uma terceira coisa pode causar as duas. No verão vende mais sorvete e há mais afogamentos; quem causa os dois é o calor, e não o sorvete.']],
  steps: [
    ['Observe o gráfico de dispersão.', 'Mostra a tendência.'],
    ['Avalie direção e força (sinal e tamanho de r).', 'Descreve a relação.'],
    ['Antes de falar em causa, procure terceiras variáveis e o sentido da relação.', 'Causa exige mais evidências, como experimentos.'],
  ],
  examples: [
    ['Força', 'direct', 'Entre r = 0,9, r = −0,95 e r = 0,2, qual indica a relação linear mais forte?', ['Compare |r|.', '|−0,95| é o maior.'], 'r = −0,95'],
    ['Confusão', 'interpretation', 'Cidades com mais bombeiros têm mais incêndios. Bombeiros causam incêndios?', ['Cidades maiores têm mais de ambos.'], 'Não: o tamanho da cidade explica'],
  ],
  mistakes: [
    ['Concluir causa a partir de correlação.', 'Correlação é só associação.'],
    ['Achar que r negativo é relação fraca.', 'O sinal é a direção; a força é |r|.'],
    ['Ignorar causalidade reversa.', 'Pode ser B que causa A.'],
  ],
  summary: ['Correlação: variam juntas.', 'r entre −1 e 1; força = |r|.', 'Correlação não implica causalidade.'],
  checks: [['r = −0,8 é forte ou fraca?', 'Forte (negativa)']],
  links: [[4, 'Tendências e previsões.'], ['m09.t03', 'Gráficos e retas.'], ['m18.t08', 'Gráficos enganosos.']],
  exercises: [
    mc('EASY', 'concept', 'correlacao-causa', 'Duas variáveis com forte correlação positiva:', 'tendem a crescer juntas, mas isso não prova causa', [['têm sempre relação de causa e efeito', 'Correlação não implica causalidade.'], ['são independentes', 'Elas estão associadas.'], ['diminuem juntas sempre', 'Positiva: crescem juntas.']], ['Associação, não prova de causa.']),
    mc('EASY', 'direct', 'sinal-correlacao', 'Quanto mais horas de estudo, menos erros na prova. Que tipo de correlação é essa?', 'Negativa', [['Positiva', 'Uma sobe e a outra desce.'], ['Nula', 'Há uma tendência clara.'], ['Causal', 'Correlação não se classifica como causal.']], ['Sentidos opostos: negativa.']),
    mc('MEDIUM', 'direct', 'forca-r', 'Qual coeficiente indica a relação linear mais forte?', 'r = −0,92', [['r = 0,85', '|−0,92| > 0,85.'], ['r = 0,1', '0,1 é fraca.'], ['r = 0,5', '0,5 é moderada.']], ['Compare os valores absolutos.']),
    mc('MEDIUM', 'interpretation', 'confusao', 'Pessoas que usam isqueiro têm mais câncer de pulmão. Qual a explicação mais provável?', 'O hábito de fumar influencia as duas coisas', [['Isqueiros causam câncer', 'É uma correlação explicada por uma terceira variável.'], ['Câncer faz as pessoas usarem isqueiro', 'Causalidade reversa não faz sentido aqui.'], ['É pura coincidência', 'Há uma explicação clara: o fumo.']], ['Variável de confusão: fumar.']),
    mc('HARD', 'multi-step', 'causalidade-reversa', 'Um estudo mostra que pessoas que dormem mais têm menos estresse. Qual afirmação é mais cuidadosa?', 'Há associação, mas o estresse também pode atrapalhar o sono', [['Dormir mais elimina o estresse', 'Afirma causa sem prova.'], ['Estresse não tem relação com sono', 'Há associação observada.'], ['Quem dorme pouco é preguiçoso', 'Não há base para isso.']], ['Associação; a causa pode ir nos dois sentidos.']),
    mc('HARD', 'context', 'experimento', 'Para saber se um novo adubo aumenta a colheita, o que dá melhor evidência de causa?', 'Sortear canteiros para receber ou não o adubo e comparar', [['Perguntar a agricultores se acham que funciona', 'Opiniões não testam causa.'], ['Comparar fazendas que já usam com as que não usam', 'As fazendas podem diferir em outros fatores.'], ['Observar uma única fazenda antes e depois', 'Outros fatores (chuva) mudam no tempo.']], ['Experimento com sorteio controla outras variáveis.']),
  ],
});

const t04 = lesson(23, 4, {
  title: 'Interpolação e extrapolação',
  objective: 'Estimar valores dentro do intervalo dos dados (interpolação) e reconhecer os riscos de prever fora dele (extrapolação).',
  diagnostic: ['Uma criança tinha 100 cm aos 4 anos e 110 cm aos 6. Quanto media aos 5, aproximadamente?', '105 cm', 'Meio do caminho.'],
  intro: 'Com dados que seguem uma tendência, podemos estimar valores intermediários (interpolar) ou futuros (extrapolar). Interpolar costuma ser seguro; extrapolar pode falhar, porque a tendência pode mudar.',
  concepts: [['Interpolação', 'Estimar um valor que fica entre valores que você já conhece.'], ['Interpolação linear', 'Supor que, entre dois pontos conhecidos, a mudança é constante, e usar a reta que liga os dois.'], ['Extrapolação', 'Estimar um valor fora dos dados que você tem (por exemplo, o futuro). É bem mais arriscado, porque a tendência pode mudar.']],
  steps: [
    ['Ache a taxa de variação entre os pontos.', 'Δy/Δx.'],
    ['Multiplique pela distância até o valor procurado e some ao ponto inicial.', 'Reta entre os pontos.'],
    ['Avalie se a tendência pode valer fora do intervalo.', 'Cuidado com a extrapolação.'],
  ],
  examples: [
    ['Interpolar', 'direct', 'Em 2010 havia 200 mil habitantes; em 2020, 260 mil. Estime 2016 (linear).', ['Taxa: 6 mil/ano.', '200 + 6·6 = 236.'], '236 mil'],
    ['Extrapolar', 'interpretation', 'Uma criança cresceu 6 cm por ano dos 2 aos 10 anos. Extrapolando, quanto cresceria até os 40?', ['Daria +180 cm em 30 anos, absurdo.', 'O crescimento para na adolescência.'], 'Extrapolação inválida'],
  ],
  mistakes: [
    ['Extrapolar tendências por muito tempo.', 'Tendências mudam.'],
    ['Interpolar linearmente algo claramente não linear.', 'Verifique o padrão antes.'],
    ['Esquecer que estimativas têm incerteza.', 'Use "aproximadamente".'],
  ],
  summary: ['Interpolar: entre os dados.', 'Extrapolar: fora dos dados, com cautela.', 'Linear: taxa constante.'],
  checks: [['10 °C às 6h e 20 °C às 11h. Estimativa às 8h (linear)?', '14 °C']],
  links: [['m09.t02', 'Equação da reta.'], [3, 'Correlação.'], [5, 'Séries temporais.']],
  exercises: [
    mc('EASY', 'concept', 'interpolar-conceito', 'Estimar um valor entre dois dados conhecidos é chamado de:', 'interpolação', [['extrapolação', 'Extrapolação é fora do intervalo.'], ['amostragem', 'Amostragem é escolher dados.'], ['correlação', 'Correlação é associação entre variáveis.']], ['Entre dados: interpolação.']),
    mc('EASY', 'direct', 'interpolar-meio', 'Um carro tinha 40 L no tanque às 8h e 20 L às 10h, consumindo de forma constante. Quantos litros tinha às 9h?', '30 L', [['20 L', '20 L era às 10h.'], ['25 L', 'No meio do tempo, o meio do caminho: 30.'], ['35 L', 'Consome 10 L por hora.']], ['Taxa: −10 L/h.', '40 − 10 = 30.']),
    mc('MEDIUM', 'direct', 'interpolar-linear', 'Uma planta tinha 12 cm no dia 2 e 27 cm no dia 7. Estime a altura no dia 4 (linear).', '18 cm', [['19,5 cm', '19,5 é o ponto médio, que seria no dia 4,5.'], ['15 cm', 'Taxa: 3 cm/dia; 12 + 2·3.'], ['21 cm', '21 seria no dia 5.']], ['Taxa: 15/5 = 3 cm/dia.', '12 + 2·3 = 18.']),
    mc('MEDIUM', 'interpretation', 'extrapolar-risco', 'Um corredor fez 100 m em 10 s. Extrapolando, faria a maratona (42 195 m) em cerca de 70 min. Por que essa conclusão é ruim?', 'Não é possível manter a velocidade dos 100 m por 42 km', [['A conta está errada', '42 195 m a 10 m/s dá cerca de 70 min; o erro é supor a mesma velocidade.'], ['Maratonas não têm tempo', 'Têm, mas muito maior.'], ['Ele faria em menos tempo', 'A velocidade cai em provas longas.']], ['Extrapolar fora do contexto observado.']),
    mc('HARD', 'multi-step', 'extrapolar-tendencia', 'Uma cidade tinha 50 mil habitantes em 2000 e 62 mil em 2015. Supondo crescimento linear, qual a estimativa para 2025?', '70 mil', [['74 mil', 'Taxa: 12/15 = 0,8 mil por ano; 10 anos dão 8 mil.'], ['66 mil', '62 + 0,8·10 = 70.'], ['72 mil', '72 usa 1 mil/ano.']], ['Taxa: 0,8 mil/ano.', '62 + 8 = 70 mil.']),
    mc('HARD', 'context', 'interpolar-tabela', 'Numa tabela de frete, 10 kg custam R$ 30 e 20 kg custam R$ 50. Estimando linearmente, quanto custariam 14 kg?', 'R$ 38', [['R$ 42', '14·3 = 42 trata o frete como proporcional; use a taxa de R$ 2/kg a partir de 10 kg.'], ['R$ 40', 'R$ 40 seria para 15 kg.'], ['R$ 35', 'A taxa é R$ 2 por kg: 30 + 4·2.']], ['Taxa: 20/10 = 2 por kg.', '30 + 4·2 = 38.']),
  ],
});

const t05 = lesson(23, 5, {
  title: 'Séries temporais',
  objective: 'Ler dados ao longo do tempo identificando tendência, sazonalidade e variações irregulares, e usar médias móveis.',
  diagnostic: ['Vendas de sorvete são maiores no verão todo ano. Como se chama esse padrão?', 'Sazonalidade', 'Repete-se a cada ano.'],
  intro: 'Séries temporais são dados medidos em sequência no tempo: temperatura diária, vendas mensais, inflação anual. Separar a tendência de longo prazo dos ciclos e do ruído ajuda a entender e a prever.',
  concepts: [['Tendência', 'É a direção geral ao longo de muito tempo: subindo, caindo ou estável.'], ['Sazonalidade', 'É um padrão que se repete sempre na mesma época, como as vendas que sobem todo dezembro.'], ['Variações irregulares', 'São altos e baixos por acaso ou por eventos únicos.'], ['Média móvel', 'É a média dos últimos k valores, recalculada a cada período. Ela suaviza os sobe e desce e deixa a tendência mais visível.']],
  steps: [
    ['Plote os dados no tempo (gráfico de linhas).', 'Visualiza o padrão.'],
    ['Procure repetições periódicas e a direção geral.', 'Sazonalidade e tendência.'],
    ['Use médias móveis para suavizar.', 'Destaca a tendência.'],
  ],
  examples: [
    ['Média móvel', 'direct', 'Vendas: 10, 14, 12, 16, 18. Média móvel de 3 períodos para o 3º e o 5º valores.', ['(10 + 14 + 12)/3 = 12.', '(12 + 16 + 18)/3 ≈ 15,3.'], '12 e ≈ 15,3'],
    ['Comparação', 'interpretation', 'Uma loja vendeu mais em dezembro que em novembro. Isso prova crescimento do negócio?', ['Dezembro tem o Natal (sazonal).', 'Compare dezembro com dezembro do ano anterior.'], 'Não necessariamente'],
  ],
  mistakes: [
    ['Confundir sazonalidade com tendência.', 'Compare períodos equivalentes (ano contra ano).'],
    ['Tirar conclusões de um único ponto atípico.', 'Olhe a série toda.'],
    ['Calcular a média móvel com quantidade errada de termos.', 'Use sempre k termos consecutivos.'],
  ],
  summary: ['Tendência, sazonalidade, irregular.', 'Média móvel suaviza.', 'Compare períodos equivalentes.'],
  checks: [['Média móvel de 3 para 4, 6, 8?', '6']],
  links: [[4, 'Previsões.'], ['m18.t02', 'Gráficos de linhas.'], ['m15.t08', 'Fenômenos periódicos.']],
  exercises: [
    mc('EASY', 'concept', 'sazonalidade', 'O consumo de energia sobe todo verão por causa do ar-condicionado. Isso é um exemplo de:', 'sazonalidade', [['tendência', 'Tendência é a direção de longo prazo.'], ['variação irregular', 'Repete-se todo ano: é sazonal.'], ['correlação negativa', 'Não se trata de duas variáveis em sentidos opostos.']], ['Padrão periódico: sazonalidade.']),
    mc('EASY', 'direct', 'media-movel', 'Qual a média móvel de 3 períodos dos valores 9, 12 e 15?', '12', [['36', '36 é a soma; divida por 3.'], ['15', '15 é o último valor.'], ['13,5', 'Divida 36 por 3.']], ['(9 + 12 + 15)/3 = 12.']),
    mc('MEDIUM', 'direct', 'media-movel-serie', 'Vendas: 20, 26, 23, 29, 32. Qual a média móvel de 3 períodos no 5º mês?', '28', [['26', '26 é a média móvel do 4º mês.'], ['32', '32 é o valor do 5º mês.'], ['23', '23 é a média móvel do 3º mês.']], ['(23 + 29 + 32)/3 = 84/3 = 28.']),
    mc('MEDIUM', 'interpretation', 'comparar-periodos', 'Uma sorveteria vendeu 30% menos em junho do que em janeiro. A melhor forma de saber se o negócio piorou é comparar:', 'junho deste ano com junho do ano anterior', [['junho com janeiro deste ano', 'Inverno e verão diferem por sazonalidade.'], ['junho com dezembro', 'Também há efeito de estação.'], ['só o total de junho', 'Sem comparação, não se avalia.']], ['Compare períodos equivalentes.']),
    mc('HARD', 'multi-step', 'tendencia-media-movel', 'Valores mensais: 8, 14, 9, 15, 10, 16. As médias móveis de 2 meses são 11, 11,5, 12, 12,5, 13. O que elas mostram?', 'Uma tendência de leve alta escondida pela oscilação', [['Que a série é sempre crescente', 'Os valores originais sobem e descem.'], ['Que não há tendência', 'As médias sobem 0,5 por mês.'], ['Que a série cai', 'As médias aumentam.']], ['Médias móveis crescem de 11 a 13.', 'Oscilação mascara a alta.']),
    mc('HARD', 'context', 'ponto-atipico', 'As vendas de uma loja foram estáveis por 2 anos, com um pico enorme num único mês em que houve uma liquidação. Prever o próximo ano usando aquele mês seria:', 'um erro, porque o pico foi uma variação irregular', [['correto, porque é o maior valor', 'Um evento único não indica tendência.'], ['correto, porque mostra sazonalidade', 'Aconteceu uma vez só.'], ['indiferente', 'Usar o pico superestimaria as vendas.']], ['Evento único: componente irregular.']),
  ],
});

const t06 = lesson(23, 6, {
  title: 'Leitura de boxplots',
  objective: 'Ler boxplots (diagramas de caixa), identificando mínimo, quartis, mediana, máximo e valores atípicos, e comparar grupos.',
  diagnostic: ['O que a mediana divide?', 'Os dados ordenados ao meio', '50% abaixo e 50% acima.'],
  intro: 'O boxplot resume um conjunto de dados em cinco números: mínimo, Q1, mediana, Q3 e máximo. A caixa mostra a metade central dos dados; as hastes mostram o resto. É ótimo para comparar grupos lado a lado.',
  concepts: [['A caixa', 'Vai do Q1 ao Q3 e guarda os 50% de dados do meio. A linha dentro da caixa é a mediana.'], ['As hastes', 'São os “bigodes” que saem da caixa e vão até o menor e o maior valor que não são atípicos.'], ['Pontos soltos', 'São os valores atípicos (outliers), muito diferentes do resto.'], ['Assimetria', 'Se a mediana não está no meio da caixa, ou um bigode é bem mais comprido, os dados estão mais espalhados para um lado.']],
  steps: [
    ['Leia os cinco números no eixo.', 'Mín, Q1, Mediana, Q3, Máx.'],
    ['Calcule AIQ = Q3 − Q1 e a amplitude.', 'Dispersão.'],
    ['Compare caixas: mediana (centro) e tamanho (dispersão).', 'Comparação de grupos.'],
  ],
  examples: [
    ['Leitura', 'direct', 'Um boxplot mostra mín 2, Q1 5, mediana 7, Q3 9, máx 15. Qual a AIQ e que porcentagem está entre 5 e 9?', ['AIQ = 4.', 'Entre Q1 e Q3: 50%.'], 'AIQ = 4; 50%'],
    ['Comparar', 'interpretation', 'Turma A: mediana 7, caixa de 6 a 8. Turma B: mediana 7, caixa de 4 a 9. O que se conclui?', ['Mesmo centro.', 'B mais espalhada.'], 'A é mais homogênea'],
  ],
  mistakes: [
    ['Achar que a caixa maior tem mais dados.', 'Toda caixa tem 50% dos dados; maior significa mais espalhado.'],
    ['Confundir a linha da caixa com a média.', 'É a mediana.'],
    ['Ignorar os pontos isolados.', 'São valores atípicos, importantes de analisar.'],
  ],
  summary: ['Cinco números: mín, Q1, Md, Q3, máx.', 'Caixa: 50% centrais.', 'Caixa larga: mais dispersão.'],
  checks: [['Que porcentagem dos dados fica abaixo de Q1?', '25%']],
  links: [['m18.t06', 'Quartis.'], ['m18.t04', 'Mediana.'], [8, 'Decisões com variabilidade.']],
  exercises: [
    mc('EASY', 'concept', 'linha-caixa', 'A linha dentro da caixa de um boxplot representa:', 'a mediana', [['a média', 'O boxplot usa a mediana.'], ['a moda', 'A moda não aparece no boxplot.'], ['o desvio padrão', 'Desvio padrão não aparece.']], ['Linha central: mediana.']),
    mc('EASY', 'direct', 'aiq-boxplot', 'Num boxplot, Q1 = 20 e Q3 = 35. Qual a amplitude interquartil?', '15', [['55', 'Subtraia: 35 − 20.'], ['27,5', '27,5 é a média de Q1 e Q3.'], ['35', '35 é o Q3.']], ['35 − 20 = 15.']),
    mc('MEDIUM', 'interpretation', 'porcentagem-boxplot', 'Num boxplot de salários, Q3 = R$ 5 000 e máximo = R$ 12 000. Que porcentagem ganha entre R$ 5 000 e R$ 12 000?', '25%', [['75%', '75% ganha até Q3.'], ['50%', '50% fica na caixa.'], ['7%', 'A porcentagem vem da posição, não da diferença de valores.']], ['De Q3 ao máximo: 25%.']),
    mc('MEDIUM', 'direct', 'caixa-larga', 'Dois boxplots têm a mesma mediana; o de A tem caixa bem mais larga que o de B. Isso indica que:', 'os dados centrais de A são mais dispersos', [['A tem mais dados', 'Cada caixa tem 50% dos dados de seu grupo.'], ['A tem média maior', 'A largura não indica o centro.'], ['B tem valores atípicos', 'A largura da caixa não indica isso.']], ['Caixa larga: maior AIQ.']),
    mc('HARD', 'multi-step', 'atipico-boxplot', 'Num boxplot, Q1 = 10, Q3 = 18 e o maior valor é 35. Pela regra 1,5·AIQ, o valor 35 é atípico?', 'Sim, pois o limite superior é 30', [['Não, pois 35 é o máximo', 'O máximo pode ser atípico.'], ['Não, pois o limite superior é 36', '18 + 1,5·8 = 30.'], ['Sim, pois 35 > 18', 'Basta passar de Q3 + 1,5·AIQ, não de Q3.']], ['AIQ = 8.', 'Limite: 18 + 12 = 30.', '35 > 30: atípico.']),
    mc('HARD', 'context', 'comparar-boxplots', 'Dois remédios reduzem a dor. A: mediana 6 pontos, caixa de 5 a 7. B: mediana 7 pontos, caixa de 2 a 10. Para um paciente que quer um efeito previsível, qual escolher?', 'A, pois o efeito varia menos', [['B, pois tem mediana maior', 'B varia muito: pode reduzir só 2 pontos.'], ['B, pois tem caixa maior', 'Caixa maior significa menos previsível.'], ['Tanto faz', 'A dispersão é bem diferente.']], ['A: AIQ = 2.', 'B: AIQ = 8.']),
  ],
});

const t07 = lesson(23, 7, {
  title: 'Distribuição normal (intuição)',
  objective: 'Reconhecer a distribuição normal e usar a regra 68–95–99,7 para estimar porcentagens.',
  diagnostic: ['Alturas de adultos: há mais pessoas perto da média ou nos extremos?', 'Perto da média', 'Extremos são raros.'],
  intro: 'Muitas medidas naturais (altura, erros de medida, notas de grandes provas) se distribuem em forma de sino: a maioria perto da média, poucos nos extremos. É a distribuição normal, descrita pela média e pelo desvio padrão.',
  concepts: [['Forma de sino', 'Muitos dados (altura, notas, erros de medida) se distribuem num formato de sino: a maioria perto da média e poucos nos extremos. Média, mediana e moda ficam no mesmo lugar.'], ['Regra 68–95–99,7', 'Cerca de 68% dos dados ficam a até 1 desvio padrão da média; 95% a até 2; e 99,7% a até 3.'], ['Escore z', 'z = (valor − média) ÷ desvio padrão. Diz quantos desvios padrão o valor está acima (z positivo) ou abaixo (z negativo) da média.']],
  steps: [
    ['Ache a média e o desvio padrão.', 'Parâmetros da curva.'],
    ['Calcule quantos desvios o valor está da média (z).', 'Posição relativa.'],
    ['Use a regra 68–95–99,7 e a simetria.', 'Estimativa da porcentagem.'],
  ],
  examples: [
    ['Regra', 'direct', 'Alturas: média 170 cm, σ = 10 cm. Que porcentagem entre 160 e 180 cm?', ['±1σ.', '≈ 68%.'], '≈ 68%'],
    ['Escore z', 'interpretation', 'Na prova A (média 60, σ 10) você tirou 80; na B (média 70, σ 5) tirou 80. Em qual foi melhor relativamente?', ['A: z = 2.', 'B: z = 2.'], 'Igual nas duas (z = 2)'],
  ],
  mistakes: [
    ['Usar a regra para dados claramente assimétricos.', 'Ela vale para distribuições aproximadamente normais.'],
    ['Esquecer a simetria (metade de cada lado).', 'Acima da média: 50%.'],
    ['Comparar notas de provas diferentes sem padronizar.', 'Use o escore z.'],
  ],
  summary: ['Sino simétrico.', '68–95–99,7.', 'z = (x − média)/σ.'],
  checks: [['Que porcentagem fica acima da média numa normal?', '50%']],
  links: [['m18.t07', 'Desvio padrão.'], [6, 'Boxplots.'], [8, 'Decisões.']],
  exercises: [
    mc('EASY', 'concept', 'forma-normal', 'A distribuição normal tem forma de:', 'sino simétrico em torno da média', [['reta crescente', 'A curva sobe e desce.'], ['U', 'Na normal, o centro é mais frequente.'], ['escada', 'É uma curva suave.']], ['Sino simétrico.']),
    mc('EASY', 'direct', 'regra-68', 'Numa normal com média 50 e σ = 5, cerca de que porcentagem dos dados está entre 45 e 55?', '68%', [['95%', '95% vale para ±2σ (40 a 60).'], ['50%', '50% é a metade acima da média.'], ['99,7%', '99,7% vale para ±3σ.']], ['±1σ: 68%.']),
    mc('MEDIUM', 'direct', 'regra-95', 'Tempos de entrega seguem uma normal com média 30 min e σ = 4 min. Cerca de que porcentagem chega entre 22 e 38 min?', '95%', [['68%', '22 a 38 é ±2σ.'], ['99,7%', '±3σ seria 18 a 42.'], ['47,5%', '47,5% é só um dos lados.']], ['8 min = 2σ.', '±2σ: 95%.']),
    mc('MEDIUM', 'interpretation', 'escore-z', 'Numa prova com média 70 e σ = 8, um aluno tirou 86. Qual seu escore z?', '2', [['16', '16 é a diferença; divida por σ.'], ['1,23', '86/70 não é o escore z.'], ['0,5', '(86 − 70)/8 = 2.']], ['z = 16/8 = 2.']),
    mc('HARD', 'multi-step', 'cauda', 'Alturas: média 165 cm, σ = 7 cm (normal). Que porcentagem tem mais de 179 cm?', '2,5%', [['5%', '5% fica fora de ±2σ nos dois lados juntos.'], ['16%', '16% está acima de 172 (1σ).'], ['95%', '95% está entre 151 e 179.']], ['179 = média + 2σ.', 'Fora de ±2σ: 5%.', 'Só a cauda de cima: 2,5%.']),
    mc('HARD', 'context', 'comparar-z', 'Ana tirou 75 em Matemática (média 65, σ 5) e 80 em Português (média 72, σ 8). Em qual matéria ela se saiu melhor em relação à turma?', 'Matemática, com z = 2', [['Português, porque 80 > 75', 'Compare escores z, não notas brutas.'], ['Português, com z = 2', 'Em Português, z = 8/8 = 1.'], ['Iguais, z = 1', 'Em Matemática, z = 10/5 = 2.']], ['Mat: (75 − 65)/5 = 2.', 'Port: (80 − 72)/8 = 1.']),
  ],
});

const t08 = lesson(23, 8, {
  title: 'Variabilidade e tomada de decisões',
  objective: 'Usar média, dispersão e margem de erro para tomar decisões e avaliar se diferenças são relevantes.',
  diagnostic: ['Duas lâmpadas duram em média 1 000 h. Uma varia entre 950 e 1 050 h; outra entre 200 e 1 800 h. Qual você compraria?', 'A primeira', 'É mais previsível.'],
  intro: 'Decidir bem com dados exige olhar além da média: quanto os resultados variam, quão grande é a amostra e qual a margem de erro. Diferenças pequenas podem ser só acaso.',
  concepts: [['Centro e espalhamento', 'A média diz onde está o centro; o desvio padrão diz o quanto os valores variam, ou seja, o “risco” ou a imprevisibilidade.'], ['Margem de erro', 'Uma pesquisa dá uma faixa, não um número exato: 52% com margem de 3 pontos quer dizer algo entre 49% e 55%.'], ['Empate técnico', 'Se as faixas de dois candidatos se encostam ou se cruzam, a diferença pode ser só acaso.'], ['Amostra maior', 'Diminui a margem de erro. Mas, para cortar a margem pela metade, é preciso uma amostra cerca de 4 vezes maior.']],
  steps: [
    ['Compare as médias.', 'Centro.'],
    ['Compare as dispersões ou as margens de erro.', 'Risco e incerteza.'],
    ['Decida considerando o objetivo (previsibilidade ou máximo resultado).', 'Contexto.'],
  ],
  examples: [
    ['Empate técnico', 'interpretation', 'Candidato A: 48%, B: 45%, margem de 3 pontos. Quem vence?', ['A: 45% a 51%.', 'B: 42% a 48%.', 'Intervalos se sobrepõem.'], 'Empate técnico'],
    ['Margem', 'direct', 'Pesquisa: 60% ± 4 pontos. Qual o intervalo?', ['56% a 64%.'], '56% a 64%'],
  ],
  mistakes: [
    ['Decidir só pela média.', 'Considere a variação.'],
    ['Ignorar a margem de erro.', 'Diferenças menores que a margem podem ser acaso.'],
    ['Achar que amostra 4 vezes maior divide o erro por 4.', 'A margem cai pela raiz: divide por 2.'],
  ],
  summary: ['Média + dispersão.', 'Margem de erro define um intervalo.', 'Intervalos sobrepostos: empate técnico.'],
  checks: [['45% ± 2 pontos: intervalo?', '43% a 47%']],
  links: [[1, 'Amostragem.'], [7, 'Distribuição normal.'], ['m18.t07', 'Desvio padrão.']],
  exercises: [
    mc('EASY', 'direct', 'margem-intervalo', 'Uma pesquisa indica 35% de intenção de voto, com margem de erro de 2 pontos. Qual o intervalo?', '33% a 37%', [['35% a 37%', 'A margem vale para os dois lados.'], ['30% a 40%', 'A margem é 2, não 5.'], ['34% a 36%', '35 ± 2.']], ['35 − 2 = 33; 35 + 2 = 37.']),
    mc('EASY', 'concept', 'media-dispersao', 'Para escolher um fornecedor com prazos confiáveis, além do prazo médio deve-se olhar:', 'a dispersão dos prazos', [['só o prazo máximo já registrado', 'O máximo isolado pode ser atípico.'], ['o nome da empresa', 'Não é uma medida estatística.'], ['nada além da média', 'A média não mostra a variação.']], ['Dispersão mede a confiabilidade.']),
    mc('MEDIUM', 'interpretation', 'empate-tecnico', 'Candidato X tem 41% e Y tem 38%, com margem de erro de 2 pontos. O que se pode afirmar?', 'Há empate técnico', [['X vence com certeza', 'Os intervalos (39–43 e 36–40) se sobrepõem.'], ['Y vence', 'Y está numericamente atrás.'], ['A pesquisa é inválida', 'Ela é válida, apenas inconclusiva.']], ['X: 39% a 43%.', 'Y: 36% a 40%.', 'Sobreposição: empate técnico.']),
    mc('MEDIUM', 'direct', 'margem-tamanho', 'Uma pesquisa com 400 pessoas tem margem de erro de 5 pontos. Com 1 600 pessoas (4 vezes mais), a margem fica aproximadamente:', '2,5 pontos', [['1,25 pontos', 'A margem cai pela raiz: √4 = 2.'], ['5 pontos', 'Mais pessoas reduzem a margem.'], ['20 pontos', 'A margem diminui, não aumenta.']], ['Margem ∝ 1/√n.', '5/2 = 2,5.']),
    mc('HARD', 'multi-step', 'decisao-investimento', 'Investimento A rende em média 8% ao ano, com σ = 1%. B rende em média 10%, com σ = 12%. Para quem não pode perder dinheiro no ano, qual é mais adequado e por quê?', 'A, pois raramente rende abaixo de 6%', [['B, pois a média é maior', 'Com σ = 12%, B pode render bem negativo.'], ['B, pois tem mais variação', 'Variação alta é risco.'], ['Tanto faz', 'O risco é muito diferente.']], ['A: 8 ± 2σ = 6% a 10%.', 'B: 10 ± 2σ = −14% a 34%.']),
    mc('HARD', 'context', 'diferenca-relevante', 'Um novo método de ensino elevou a média de uma turma de 6,8 para 7,0. As notas têm desvio padrão de 1,5. O que é mais prudente concluir?', 'A diferença é pequena diante da variação e pode ser acaso', [['O método é claramente melhor', '0,2 é pequeno perto de σ = 1,5.'], ['O método piorou o ensino', 'A média subiu.'], ['O desvio padrão prova o efeito', 'O desvio mostra a variação, não o efeito.']], ['Diferença: 0,2.', 'Muito menor que σ = 1,5.']),
  ],
});

export const M23_LESSONS = byId([t01, t02, t03, t04, t05, t06, t07, t08]);
