// Módulo 41 · Probabilidade e inferência estatística (pack 33)
import {lesson, mc, byId} from './authoring.mjs';

const t01 = lesson(41, 1, {
  title: 'Variáveis aleatórias e esperança',
  objective: 'Descrever um experimento por uma variável aleatória, montar sua distribuição e calcular esperança e variância.',
  diagnostic: ['Ao lançar um dado honesto, qual a probabilidade de sair 6?', '1/6', 'Um caso favorável em seis igualmente prováveis.'],
  intro: 'Uma variável aleatória transforma o resultado de um experimento em número: “quantas caras em 3 moedas”, “lucro de uma aposta”. A esperança é a média que você obteria repetindo o experimento muitas vezes. Ela diz se um jogo vale a pena a longo prazo.',
  concepts: [
    ['Variável aleatória', 'Número associado a cada resultado de um experimento. Ex.: X = número de caras em 2 moedas (0, 1 ou 2).'],
    ['Distribuição', 'Tabela com cada valor x e sua probabilidade P(X = x). As probabilidades somam 1.'],
    ['Esperança', 'E(X) = Σ x·P(X = x): média ponderada pelos valores e suas probabilidades.'],
    ['Variância', 'Var(X) = E(X²) − [E(X)]². O desvio padrão é a raiz da variância.'],
  ],
  steps: [
    ['Liste os valores possíveis de X.', 'Define a variável.'],
    ['Calcule a probabilidade de cada valor e confira que somam 1.', 'Monta a distribuição.'],
    ['Multiplique cada valor pela sua probabilidade e some.', 'Isso é E(X).'],
  ],
  examples: [
    ['Dado', 'direct', 'Qual é a esperança do resultado de um dado honesto?', ['(1 + 2 + 3 + 4 + 5 + 6)/6.', '21/6 = 3,5.'], '3,5'],
    ['Aposta', 'context', 'Uma rifa paga R$ 50 com probabilidade 1/100 e custa R$ 1. Qual o ganho esperado?', ['Ganho líquido: 49 com prob. 1/100; −1 com prob. 99/100.', '49/100 − 99/100 = −0,50.'], 'perda média de R$ 0,50 por bilhete'],
  ],
  mistakes: [
    ['Achar que a esperança é um valor que precisa acontecer.', 'E(dado) = 3,5 nunca sai; é a média de longo prazo.'],
    ['Esquecer de subtrair o custo do jogo.', 'O ganho líquido é prêmio menos o que se paga.'],
    ['Calcular Var(X) como E(X)².', 'Var(X) = E(X²) − [E(X)]².'],
  ],
  summary: ['X associa um número a cada resultado.', 'As probabilidades da distribuição somam 1.', 'E(X) = Σ x·P(x): média de longo prazo.', 'Var(X) = E(X²) − [E(X)]².'],
  checks: [['E(X) para X = 0 ou 10 com probabilidades iguais?', '5']],
  links: [['m20.t02', 'Eventos equiprováveis.'], ['m18.t03', 'Média ponderada.'], ['m18.t07', 'Variância e desvio padrão.']],
  exercises: [
    mc('EASY', 'direct', 'esperanca', 'X vale 1, 2 ou 3 com probabilidades 0,2, 0,5 e 0,3. Qual é E(X)?', '2,1', [['2', 'Pondere: 0,2 + 1,0 + 0,9.'], ['1', 'Some valor × probabilidade.'], ['6', 'Isso é só a soma dos valores.']], ['1·0,2 + 2·0,5 + 3·0,3 = 2,1.']),
    mc('EASY', 'concept', 'distribuicao', 'X vale 0, 1 ou 2 com P(X = 0) = 0,25 e P(X = 1) = 0,5. Quanto vale P(X = 2)?', '0,25', [['0,5', 'As três somam 1.'], ['0,75', '1 − 0,25 − 0,5 = 0,25.'], ['1', 'Já há outros valores com probabilidade.']], ['1 − 0,75 = 0,25.']),
    mc('MEDIUM', 'context', 'jogo', 'Num jogo, você paga R$ 2 e lança um dado: se sair 6, recebe R$ 10. Qual é o ganho esperado por partida?', 'R$ −0,33 (perda)', [['R$ 1,67', 'Subtraia o custo: 10/6 − 2.'], ['R$ 8', 'O 6 só sai com probabilidade 1/6.'], ['R$ 0', '10/6 ≈ 1,67 < 2.']], ['E(prêmio) = 10/6 ≈ 1,67.', '1,67 − 2 ≈ −0,33.']),
    mc('MEDIUM', 'multi-step', 'moedas', 'X = número de caras em 2 moedas honestas. Qual é E(X)?', '1', [['0,5', 'P(1 cara) = 1/2 e P(2) = 1/4: 1/2 + 2/4.'], ['2', 'Esse é o máximo.'], ['1,5', '0·1/4 + 1·1/2 + 2·1/4 = 1.']], ['P(0) = 1/4, P(1) = 1/2, P(2) = 1/4.', 'E = 0 + 1/2 + 1/2 = 1.']),
    mc('HARD', 'multi-step', 'variancia', 'X vale 0 ou 2, cada um com probabilidade 1/2. Qual é Var(X)?', '1', [['2', 'E(X²) = 2 e E(X)² = 1.'], ['4', 'Isso é o maior valor de X².'], ['0', 'X varia.']], ['E(X) = 1; E(X²) = (0 + 4)/2 = 2.', 'Var = 2 − 1 = 1.']),
    mc('HARD', 'interpretation', 'seguro', 'Um seguro cobra R$ 300 por ano e paga R$ 20 000 se houver sinistro, que ocorre com probabilidade 1%. Qual é o lucro esperado da seguradora por cliente?', 'R$ 100', [['R$ 300', 'Desconte o pagamento esperado: 0,01 · 20 000.'], ['R$ −19 700', 'Isso é só o caso de sinistro.'], ['R$ 200', '300 − 200 = 100.']], ['Pagamento esperado: 0,01 · 20 000 = 200.', 'Lucro: 300 − 200 = 100.']),
  ],
});

const t02 = lesson(41, 2, {
  title: 'Distribuição binomial',
  objective: 'Reconhecer experimentos binomiais e calcular probabilidades, média e desvio padrão.',
  diagnostic: ['Quanto vale C(4, 2)?', '6', '4!/(2!·2!).'],
  intro: 'Repita n vezes uma tentativa com só dois resultados (sucesso ou fracasso), sempre com a mesma chance p e de forma independente. O número de sucessos segue a distribuição binomial. Ela responde perguntas como “qual a chance de acertar exatamente 3 de 5 questões chutando?”.',
  concepts: [
    ['Condições', 'n tentativas independentes, cada uma com sucesso de probabilidade p constante.'],
    ['Fórmula', 'P(X = k) = C(n, k)·pᵏ·(1 − p)ⁿ⁻ᵏ.'],
    ['Por que C(n, k)', 'Conta as ordens em que os k sucessos podem aparecer; cada ordem tem probabilidade pᵏ(1 − p)ⁿ⁻ᵏ.'],
    ['Média e variância', 'E(X) = np; Var(X) = np(1 − p).'],
  ],
  steps: [
    ['Identifique n, p e o k pedido.', 'Parâmetros.'],
    ['Calcule C(n, k).', 'Número de ordens.'],
    ['Multiplique por pᵏ(1 − p)ⁿ⁻ᵏ.', 'Probabilidade de cada ordem.'],
  ],
  examples: [
    ['Moedas', 'direct', 'Qual a probabilidade de exatamente 2 caras em 4 moedas honestas?', ['C(4, 2) = 6.', '6·(1/2)⁴ = 6/16.'], '3/8'],
    ['Chute', 'context', 'Uma prova tem 10 questões de 5 alternativas. Chutando todas, quantos acertos se espera?', ['n = 10, p = 0,2.', 'np = 2.'], '2 acertos'],
  ],
  mistakes: [
    ['Esquecer o C(n, k).', 'Sem ele, você conta uma única ordem dos sucessos.'],
    ['Usar binomial com tentativas dependentes.', 'Sortear sem reposição de um grupo pequeno muda p.'],
    ['Calcular “pelo menos 1” somando muitos casos.', 'Use o complementar: 1 − P(X = 0).'],
  ],
  summary: ['n tentativas independentes, p constante.', 'P(X = k) = C(n, k)pᵏ(1 − p)ⁿ⁻ᵏ.', 'E(X) = np; Var(X) = np(1 − p).', '“Pelo menos um” = 1 − P(nenhum).'],
  checks: [['Média de uma binomial com n = 20 e p = 0,3?', '6']],
  links: [[1, 'Variáveis aleatórias.'], ['m19.t06', 'Combinação.'], ['m20.t08', 'Probabilidade de múltiplas etapas.']],
  exercises: [
    mc('EASY', 'direct', 'media', 'Lança-se um dado 30 vezes. Quantos 6 se esperam?', '5', [['6', 'np = 30 · 1/6.'], ['3', '30/6 = 5.'], ['30', 'Só 1/6 dos lançamentos.']], ['E = np = 5.']),
    mc('EASY', 'direct', 'formula', 'Qual é a probabilidade de exatamente 3 caras em 3 moedas honestas?', '1/8', [['3/8', 'Isso é para exatamente 2 (ou 1) caras.'], ['1/2', '(1/2)³ = 1/8.'], ['1/3', 'Não é 1 sobre o número de moedas.']], ['C(3, 3)(1/2)³ = 1/8.']),
    mc('MEDIUM', 'multi-step', 'exato', 'Uma questão tem 4 alternativas. Chutando 3 questões, qual é a probabilidade de acertar exatamente 1?', '27/64', [['9/64', 'Falta multiplicar por C(3, 1) = 3.'], ['1/4', 'Isso é a chance em uma só questão.'], ['3/64', '(1/4)(3/4)² = 9/64; vezes 3 = 27/64.']], ['C(3, 1) = 3.', '3·(1/4)·(3/4)² = 27/64.']),
    mc('MEDIUM', 'multi-step', 'pelo-menos', 'Qual a probabilidade de sair pelo menos uma cara em 4 moedas honestas?', '15/16', [['1/2', 'Use o complementar.'], ['4/16', 'Isso é para exatamente 1 cara.'], ['1/16', 'Essa é a chance de nenhuma cara.']], ['P(nenhuma) = 1/16.', '1 − 1/16 = 15/16.']),
    mc('HARD', 'multi-step', 'desvio', 'Numa binomial com n = 100 e p = 0,5, qual é o desvio padrão?', '5', [['25', '25 é a variância; tire a raiz.'], ['50', '50 é a média.'], ['10', '√25 = 5.']], ['Var = 100·0,5·0,5 = 25.', 'σ = 5.']),
    mc('HARD', 'context', 'defeito', 'Uma fábrica tem 10% de peças defeituosas. Em 5 peças independentes, qual a probabilidade de nenhuma ser defeituosa?', '0,9⁵ ≈ 0,59', [['0,5', 'Não é 1 − 5·0,1.'], ['0,1⁵', 'Essa é a chance de todas serem defeituosas.'], ['0,9', 'São 5 peças: 0,9⁵.']], ['P(X = 0) = 0,9⁵ ≈ 0,590.']),
  ],
});

const t03 = lesson(41, 3, {
  title: 'Distribuição normal',
  objective: 'Usar a curva normal, padronizar com o escore z e aplicar a regra 68–95–99,7.',
  diagnostic: ['Média 50 e desvio padrão 10: quantos desvios acima da média está 70?', '2', '(70 − 50)/10.'],
  intro: 'Muitas medidas (alturas, erros de medida, notas de provas grandes) se distribuem em forma de sino: a maioria perto da média e poucos nos extremos. A distribuição normal descreve isso com só dois números: a média μ e o desvio padrão σ.',
  concepts: [
    ['Curva normal', 'Simétrica em torno da média μ; a largura é dada por σ. A área sob a curva é 1.'],
    ['Regra 68–95–99,7', 'Cerca de 68% dos dados ficam a 1σ da média, 95% a 2σ e 99,7% a 3σ.'],
    ['Escore z', 'z = (x − μ)/σ: quantos desvios padrão x está da média. Permite usar uma única tabela.'],
    ['Probabilidade = área', 'P(a < X < b) é a área sob a curva entre a e b; P(X = a) é zero.'],
  ],
  steps: [
    ['Calcule z = (x − μ)/σ.', 'Padroniza.'],
    ['Use a regra 68–95–99,7 ou a tabela da normal padrão.', 'Obtém a área.'],
    ['Use a simetria: metade da área fica de cada lado da média.', 'Evita contas extras.'],
  ],
  examples: [
    ['Escore z', 'direct', 'Notas com μ = 600 e σ = 100. Qual o z de uma nota 750?', ['z = (750 − 600)/100.'], '1,5'],
    ['Regra', 'context', 'Alturas com μ = 170 cm e σ = 8 cm. Que porcentagem fica acima de 186 cm?', ['186 = μ + 2σ.', 'Fora de ±2σ: 5%, metade acima.'], 'cerca de 2,5%'],
  ],
  mistakes: [
    ['Esquecer de dividir por σ no escore z.', 'z = (x − μ)/σ, não x − μ.'],
    ['Usar a regra 68–95–99,7 para dados não normais.', 'Ela vale para formato de sino.'],
    ['Esquecer que só metade da área de fora fica de cada lado.', 'Fora de ±2σ são 5%: 2,5% acima e 2,5% abaixo.'],
  ],
  summary: ['Curva em sino, simétrica em μ.', '68% em ±1σ, 95% em ±2σ, 99,7% em ±3σ.', 'z = (x − μ)/σ.', 'Probabilidade é área sob a curva.'],
  checks: [['Que porcentagem fica acima da média numa normal?', '50%']],
  links: [[2, 'Distribuição binomial.'], ['m23.t07', 'Distribuição normal (intuição).'], ['m18.t07', 'Desvio padrão.']],
  exercises: [
    mc('EASY', 'direct', 'z', 'μ = 80 e σ = 5. Qual é o z de x = 70?', '−2', [['2', 'x está abaixo da média.'], ['−10', 'Divida por σ = 5.'], ['−0,5', '(70 − 80)/5 = −2.']], ['(70 − 80)/5 = −2.']),
    mc('EASY', 'concept', 'regra', 'Numa normal, cerca de que porcentagem dos dados está a até 1 desvio padrão da média?', '68%', [['95%', '95% é para 2σ.'], ['50%', '50% é só um lado da média.'], ['99,7%', '99,7% é para 3σ.']], ['Regra 68–95–99,7.']),
    mc('MEDIUM', 'context', 'acima', 'Pesos com μ = 3,2 kg e σ = 0,4 kg. Que porcentagem tem mais de 3,6 kg?', 'cerca de 16%', [['cerca de 34%', '34% é entre μ e μ + σ.'], ['cerca de 32%', '32% é fora de ±1σ, nos dois lados.'], ['cerca de 2,5%', 'Isso seria acima de μ + 2σ.']], ['3,6 = μ + σ.', '(100 − 68)/2 = 16%.']),
    mc('MEDIUM', 'multi-step', 'entre', 'Tempos com μ = 30 min e σ = 5 min. Que porcentagem fica entre 20 e 35 min?', 'cerca de 81,5%', [['cerca de 95%', '35 é só μ + σ.'], ['cerca de 68%', '20 é μ − 2σ.'], ['cerca de 47,5%', 'Some as duas partes: 47,5 + 34.']], ['De μ − 2σ a μ: 47,5%.', 'De μ a μ + σ: 34%.', 'Total: 81,5%.']),
    mc('HARD', 'interpretation', 'comparar', 'Ana tirou 720 numa prova (μ = 600, σ = 80). Bia tirou 85 em outra (μ = 70, σ = 12). Quem foi relativamente melhor?', 'Ana (z = 1,5 contra 1,25)', [['Bia (z = 1,5 contra 1,25)', 'Ana: 120/80 = 1,5; Bia: 15/12 = 1,25.'], ['Empate', 'Os escores z diferem.'], ['Ana, porque 720 > 85', 'As escalas são diferentes; compare z.']], ['z(Ana) = 1,5.', 'z(Bia) = 1,25.']),
    mc('HARD', 'context', 'corte', 'Notas com μ = 500 e σ = 100. A partir de qual nota fica, aproximadamente, o grupo dos 2,5% maiores?', '700', [['600', 'Acima de μ + σ ficam 16%.'], ['750', 'μ + 2σ = 700.'], ['800', 'Acima de μ + 3σ ficam só 0,15%.']], ['2,5% acima ↔ z = 2.', '500 + 2·100 = 700.']),
  ],
});

const t04 = lesson(41, 4, {
  title: 'Intervalos de confiança',
  objective: 'Estimar uma média ou proporção da população com margem de erro e nível de confiança.',
  diagnostic: ['Qual o desvio padrão se a variância é 36?', '6', 'Raiz da variância.'],
  intro: 'Uma pesquisa com 1 000 pessoas não diz exatamente o que pensa o país inteiro, mas permite uma faixa provável. O intervalo de confiança é essa faixa: estimativa ± margem de erro. Com amostras maiores, a margem diminui.',
  concepts: [
    ['Erro padrão', 'Variação da média amostral: σ/√n. Para proporção: √(p(1 − p)/n).'],
    ['Intervalo de 95%', 'Estimativa ± 1,96 · erro padrão (≈ 2 erros padrão).'],
    ['Interpretação', 'Se repetíssemos a amostragem muitas vezes, cerca de 95% dos intervalos conteriam o valor verdadeiro.'],
    ['Tamanho da amostra', 'A margem cai com √n: para cortar a margem pela metade, é preciso 4 vezes mais dados.'],
  ],
  steps: [
    ['Calcule a estimativa (média ou proporção amostral).', 'Centro do intervalo.'],
    ['Calcule o erro padrão.', 'Mede a incerteza.'],
    ['Multiplique por 1,96 (95%) e some e subtraia.', 'Monta o intervalo.'],
  ],
  examples: [
    ['Média', 'direct', 'n = 100, média 50, σ = 10. IC de 95%?', ['EP = 10/10 = 1.', '50 ± 1,96.'], '[48,04; 51,96]'],
    ['Pesquisa', 'context', 'Numa amostra de 400 pessoas, 50% aprovam. Qual a margem de erro de 95%?', ['EP = √(0,25/400) = 0,025.', '1,96·0,025 ≈ 0,049.'], 'cerca de 5 pontos percentuais'],
  ],
  mistakes: [
    ['Dizer que há 95% de chance de o valor verdadeiro estar neste intervalo específico.', 'Os 95% se referem ao método, repetido muitas vezes.'],
    ['Dividir σ por n em vez de √n.', 'O erro padrão é σ/√n.'],
    ['Achar que dobrar a amostra corta a margem pela metade.', 'É preciso quadruplicar.'],
  ],
  summary: ['IC = estimativa ± z·erro padrão.', 'Média: EP = σ/√n.', '95% ↔ z ≈ 1,96.', 'Margem cai com √n.'],
  checks: [['Para reduzir a margem à metade, a amostra deve ser multiplicada por?', '4']],
  links: [[3, 'Distribuição normal.'], ['m23.t01', 'Amostragem.'], ['m23.t08', 'Variabilidade e decisões.']],
  exercises: [
    mc('EASY', 'direct', 'erro-padrao', 'σ = 20 e n = 25. Qual é o erro padrão da média?', '4', [['0,8', 'Divida por √25 = 5, não por 25.'], ['20', 'Falta dividir por √n.'], ['100', 'Divide-se, não se multiplica.']], ['20/5 = 4.']),
    mc('EASY', 'concept', 'amostra', 'O que acontece com a margem de erro quando a amostra aumenta?', 'diminui', [['aumenta', 'Mais dados, menos incerteza.'], ['não muda', 'Ela depende de √n.'], ['dobra', 'Ela diminui.']], ['EP = σ/√n.']),
    mc('MEDIUM', 'multi-step', 'ic-media', 'Amostra de 64 peças tem média 200 g; σ = 16 g. Qual é o IC de 95% (z = 1,96)?', '[196,08; 203,92]', [['[199,51; 200,49]', 'EP = 16/8 = 2, não 16/64.'], ['[168,64; 231,36]', 'Falta dividir σ por √64.'], ['[198; 202]', 'Multiplique o EP por 1,96.']], ['EP = 16/8 = 2.', '1,96·2 = 3,92.']),
    mc('MEDIUM', 'interpretation', 'interpretar', 'Uma pesquisa diz “42%, margem de 3 pontos, 95% de confiança”. Qual leitura é correta?', 'O método gera intervalos que acertam o valor real em cerca de 95% das vezes; aqui o intervalo é de 39% a 45%.', [['Exatamente 42% da população pensa assim.', '42% é só a estimativa.'], ['95% das pessoas estão entre 39% e 45%.', 'O intervalo é para a proporção, não para pessoas.'], ['O valor real certamente está entre 39% e 45%.', 'Não há certeza; há 95% de confiança.']], ['IC = 42 ± 3.']),
    mc('HARD', 'multi-step', 'tamanho', 'Uma pesquisa com 400 pessoas tem margem de 5 pontos. Quantas pessoas seriam necessárias para margem de 2,5 pontos?', '1 600', [['800', 'A margem cai com √n: precisa de 4 vezes.'], ['200', 'Menos gente aumenta a margem.'], ['3 200', '(5/2,5)² = 4 → 1 600.']], ['Margem ∝ 1/√n.', 'n·4 = 1 600.']),
    mc('HARD', 'context', 'proporcao', 'Em 100 peças, 20 são defeituosas. Qual é a margem de erro de 95% da proporção (z ≈ 2)?', '0,08', [['0,04', '0,04 é o erro padrão; multiplique por 2.'], ['0,16', '√(0,2·0,8/100) = 0,04.'], ['0,2', '0,2 é a estimativa.']], ['EP = √(0,16/100) = 0,04.', 'Margem = 2·0,04 = 0,08.']),
  ],
});

const t05 = lesson(41, 5, {
  title: 'Testes de hipótese',
  objective: 'Formular hipóteses, calcular a estatística de teste e decidir com nível de significância e valor-p.',
  diagnostic: ['Média 100, erro padrão 4: quantos erros padrão está 108?', '2', '(108 − 100)/4.'],
  intro: 'Um teste de hipótese é um julgamento: começamos supondo que “nada mudou” (H₀) e só a rejeitamos se os dados forem muito improváveis sob essa suposição. Serve para decidir se um remédio funciona, se uma moeda é viciada ou se uma máquina saiu do ajuste.',
  concepts: [
    ['Hipóteses', 'H₀ (nula): não há efeito, ex. μ = 500. H₁ (alternativa): há efeito, ex. μ ≠ 500.'],
    ['Estatística z', 'z = (x̄ − μ₀)/(σ/√n): quantos erros padrão a amostra está de H₀.'],
    ['Valor-p e significância', 'Valor-p é a chance de um resultado tão extremo se H₀ fosse verdadeira. Se valor-p < α (como 5%), rejeita-se H₀.'],
    ['Erros', 'Tipo I: rejeitar H₀ verdadeira (probabilidade α). Tipo II: não rejeitar H₀ falsa.'],
  ],
  steps: [
    ['Escreva H₀ e H₁.', 'Define o que se testa.'],
    ['Calcule z com o erro padrão.', 'Mede a distância.'],
    ['Compare com o valor crítico (1,96 para 5% bilateral) ou o valor-p com α.', 'Decide.'],
  ],
  examples: [
    ['Máquina', 'direct', 'H₀: μ = 500 g; n = 100, x̄ = 497, σ = 10. Rejeita a 5%?', ['EP = 1; z = −3.', '|z| = 3 > 1,96.'], 'Sim, rejeita H₀'],
    ['Moeda', 'context', 'Uma moeda deu 60 caras em 100. Ela é viciada, a 5%?', ['EP = √(0,25/100) = 0,05.', 'z = (0,6 − 0,5)/0,05 = 2 > 1,96.'], 'Rejeita H₀: há evidência de vício'],
  ],
  mistakes: [
    ['Dizer “provamos H₀” ao não rejeitá-la.', 'Só se conclui que não há evidência suficiente contra H₀.'],
    ['Ler o valor-p como a probabilidade de H₀ ser verdadeira.', 'É a probabilidade dos dados (ou mais extremos) supondo H₀.'],
    ['Confundir significância estatística com importância prática.', 'Com amostras enormes, diferenças minúsculas viram significativas.'],
  ],
  summary: ['H₀: nada mudou; H₁: há efeito.', 'z = (x̄ − μ₀)/(σ/√n).', 'Rejeita H₀ se valor-p < α (ou |z| > 1,96 a 5%).', 'Erro tipo I tem probabilidade α.'],
  checks: [['Valor-p = 0,02 e α = 0,05: rejeita H₀?', 'Sim']],
  links: [[4, 'Intervalos de confiança.'], [3, 'Distribuição normal.'], ['m23.t03', 'Correlação e causalidade.']],
  exercises: [
    mc('EASY', 'concept', 'decisao', 'Num teste com α = 5%, o valor-p foi 0,12. O que se conclui?', 'Não se rejeita H₀', [['Rejeita-se H₀', '0,12 > 0,05.'], ['H₀ está provada', 'Não rejeitar não prova H₀.'], ['H₁ está provada', 'Não há evidência suficiente.']], ['0,12 > 0,05 → não rejeita.']),
    mc('EASY', 'concept', 'hipoteses', 'Um fabricante diz que a lâmpada dura 1 000 h em média. Qual é a hipótese nula?', 'μ = 1 000 h', [['μ ≠ 1 000 h', 'Essa é a alternativa.'], ['x̄ = 1 000 h', 'Hipóteses são sobre a população.'], ['μ > 1 000 h', 'H₀ é a afirmação de “nenhuma diferença”.']], ['H₀: μ = 1 000.']),
    mc('MEDIUM', 'multi-step', 'z', 'H₀: μ = 50; σ = 8; n = 16; x̄ = 54. Qual é z?', '2', [['0,5', 'Divida pelo erro padrão 8/4 = 2.'], ['4', '4 é x̄ − μ₀.'], ['8', 'EP = 2.']], ['EP = 8/√16 = 2.', 'z = 4/2 = 2.']),
    mc('MEDIUM', 'interpretation', 'erro-tipo', 'Um teste conclui que um remédio funciona, mas na verdade ele não funciona. Que erro é esse?', 'Erro tipo I', [['Erro tipo II', 'Tipo II é não detectar um efeito real.'], ['Nenhum erro', 'A conclusão é falsa.'], ['Erro de amostragem impossível', 'É um erro possível, com probabilidade α.']], ['Rejeitou-se H₀ verdadeira.']),
    mc('HARD', 'context', 'moeda', 'Uma moeda deu 58 caras em 100 lançamentos. A 5% (bilateral), há evidência de vício?', 'Não: z = 1,6 < 1,96', [['Sim: z = 1,6 > 1,96', '1,6 é menor que 1,96.'], ['Sim: 58 ≠ 50', 'A diferença pode ser acaso.'], ['Não: z = 0,8', 'EP = 0,05; z = 0,08/0,05 = 1,6.']], ['EP = √(0,25/100) = 0,05.', 'z = 1,6 < 1,96.']),
    mc('HARD', 'multi-step', 'maquina', 'H₀: μ = 200 ml; σ = 6 ml; amostra de 36 garrafas com x̄ = 197,5 ml. A 5% (bilateral), a máquina está desregulada?', 'Sim: z = −2,5', [['Não: z = −0,42', 'EP = 6/6 = 1, não 6.'], ['Não: z = −2,5 é aceitável', '|−2,5| > 1,96.'], ['Sim: z = −0,07', 'z = (197,5 − 200)/1.']], ['EP = 6/√36 = 1.', 'z = −2,5; |z| > 1,96 → rejeita H₀.']),
  ],
});

export const M41_LESSONS = byId([t01, t02, t03, t04, t05]);
