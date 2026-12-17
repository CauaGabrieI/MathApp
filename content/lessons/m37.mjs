// Módulo 37 · Sequências e séries infinitas (pack 29)
import {lesson, mc, byId} from './authoring.mjs';

const t01 = lesson(37, 1, {
  title: 'Sequências e convergência',
  objective: 'Decidir se uma sequência converge, calcular seu limite e reconhecer sequências monótonas e limitadas.',
  diagnostic: ['Qual o 4º termo de aₙ = 1/n?', '1/4', 'Troque n por 4.'],
  intro: 'Uma sequência é uma lista infinita a₁, a₂, a₃, … Ela converge quando seus termos se aproximam de um número fixo. Esse número é o limite da sequência, e a ideia é a mesma dos limites de funções no infinito.',
  concepts: [
    ['Convergência', 'aₙ → L quando os termos ficam tão perto de L quanto se queira, a partir de algum n. Se não existe tal L, a sequência diverge.'],
    ['Cálculo', 'Se aₙ = f(n) e f(x) → L quando x → ∞, então aₙ → L. Valem as regras de limites (graus, frações).'],
    ['Sequências notáveis', '1/n → 0; rⁿ → 0 se |r| < 1; rⁿ diverge se r > 1; (1 + 1/n)ⁿ → e.'],
    ['Monótona e limitada', 'Toda sequência crescente e limitada superiormente converge. É um dos fatos mais usados da Análise.'],
  ],
  steps: [
    ['Escreva o termo geral aₙ.', 'É a fórmula a analisar.'],
    ['Calcule o limite quando n → ∞ (graus, potências, notáveis).', 'Decide para onde vai.'],
    ['Responda: converge para L ou diverge.', 'Oscilações sem destino também divergem.'],
  ],
  examples: [
    ['Fração', 'direct', 'Calcule o limite de aₙ = (3n + 1)/(n + 2).', ['Graus iguais.', 'Razão dos líderes: 3/1.'], '3'],
    ['Oscilação', 'interpretation', 'A sequência aₙ = (−1)ⁿ converge?', ['Os termos alternam: −1, 1, −1, 1, …', 'Não se aproximam de um único número.'], 'Não, diverge'],
  ],
  mistakes: [
    ['Achar que “cresce sempre” implica divergir.', '1 − 1/n cresce sempre e converge para 1.'],
    ['Confundir convergir com ser limitada.', '(−1)ⁿ é limitada e diverge.'],
    ['Achar que 0,9ⁿ cresce.', 'Base entre 0 e 1: rⁿ → 0.'],
  ],
  summary: ['Converge: termos se aproximam de um L.', 'Use limites no infinito.', 'Monótona e limitada → converge.'],
  checks: [['Limite de aₙ = 5/n²?', '0']],
  links: [['m12.t01', 'Sequências e padrões.'], ['m34.t03', 'Limites no infinito.'], [2, 'Séries.']],
  exercises: [
    mc('EASY', 'direct', 'limite-simples', 'Qual é o limite de aₙ = 7/n?', '0', [['7', 'O denominador cresce sem parar.'], ['∞', 'A fração encolhe.'], ['1', '7/n → 0.']], ['n → ∞: 7/n → 0.']),
    mc('EASY', 'concept', 'convergir', 'Dizer que uma sequência converge significa que:', 'seus termos se aproximam de um número fixo', [['seus termos crescem sempre', 'Pode crescer e convergir ou crescer e divergir.'], ['ela tem um termo igual a zero', 'Não tem relação.'], ['ela é finita', 'Sequências são listas infinitas.']], ['Definição de convergência.']),
    mc('MEDIUM', 'direct', 'fracao', 'Qual é o limite de aₙ = (3n + 1)/(n + 2)?', '3', [['1/2', 'Use os coeficientes líderes, não os constantes.'], ['1', '3/1 = 3.'], ['∞', 'Graus iguais: limite finito.']], ['Graus iguais: 3/1.']),
    mc('MEDIUM', 'interpretation', 'oscila', 'A sequência aₙ = (−1)ⁿ · 1/n converge?', 'Sim, para 0', [['Não, porque alterna sinais', 'Os termos alternam, mas encolhem para 0.'], ['Sim, para 1', 'Os módulos vão a 0.'], ['Sim, para −1', 'Os módulos vão a 0.']], ['−1, 1/2, −1/3, 1/4, …', 'Os termos ficam cada vez mais perto de 0.']),
    mc('HARD', 'multi-step', 'potencia', 'Para quais valores de r a sequência rⁿ converge para 0?', '−1 < r < 1', [['r > 1', 'Aí rⁿ cresce sem limite.'], ['r ≥ 0', 'Com r = 2, rⁿ → ∞.'], ['r = 1', '1ⁿ = 1 → 1, não 0.']], ['Se a distância de r a 0 é menor que 1, as potências encolhem.', 'r = 1 converge para 1; r = −1 oscila.']),
    mc('HARD', 'context', 'remedio', 'A cada dia, o corpo elimina metade de um remédio, e a pessoa toma uma nova dose de 100 mg. A quantidade logo após cada dose segue aₙ₊₁ = aₙ/2 + 100. Para que valor ela tende?', '200 mg', [['100 mg', 'No equilíbrio, L = L/2 + 100.'], ['150 mg', 'Resolva L/2 = 100.'], ['Cresce sem limite', 'A eliminação compensa a dose.']], ['No limite, L = L/2 + 100.', 'L = 200 mg.']),
  ],
});

const t02 = lesson(37, 2, {
  title: 'Séries e série geométrica',
  objective: 'Entender uma série como limite das somas parciais e somar séries geométricas e telescópicas.',
  diagnostic: ['Quanto é 1/2 + 1/4 + 1/8?', '7/8', '4/8 + 2/8 + 1/8.'],
  intro: 'Uma série é a soma de infinitos termos. Somamos os primeiros n termos (soma parcial) e vemos se essas somas se aproximam de um número. Se sim, esse número é a soma da série. A série geométrica é a mais importante.',
  concepts: [
    ['Somas parciais', 'Sₙ = a₁ + a₂ + … + aₙ. A série Σ aₙ converge para S se Sₙ → S.'],
    ['Série geométrica', 'Σ a·rⁿ⁻¹ = a + ar + ar² + … converge para a/(1 − r) se |r| < 1 e diverge se |r| ≥ 1.'],
    ['Teste do termo geral', 'Se aₙ não tende a 0, a série diverge. Mas aₙ → 0 não garante convergência.'],
    ['Série telescópica', 'Quando aₙ = bₙ − bₙ₊₁, a soma parcial “encolhe” para b₁ − bₙ₊₁.'],
  ],
  steps: [
    ['Identifique o tipo (geométrica? telescópica?).', 'Cada tipo tem um caminho.'],
    ['Na geométrica, ache a e r e confira |r| < 1.', 'Condição de convergência.'],
    ['Calcule S = a/(1 − r).', 'É a soma infinita.'],
  ],
  examples: [
    ['Geométrica', 'direct', 'Some 1/2 + 1/4 + 1/8 + …', ['a = 1/2, r = 1/2.', 'S = (1/2)/(1 − 1/2) = 1.'], '1'],
    ['Dízima', 'multi-step', 'Escreva 0,777… como fração.', ['0,7 + 0,07 + 0,007 + …', 'a = 7/10, r = 1/10.', 'S = (7/10)/(9/10) = 7/9.'], '7/9'],
  ],
  mistakes: [
    ['Somar geométrica com r ≥ 1.', '1 + 2 + 4 + … diverge.'],
    ['Achar que aₙ → 0 garante convergência.', 'A série harmônica 1 + 1/2 + 1/3 + … diverge.'],
    ['Usar a/(1 − r) com a errado.', 'a é o primeiro termo da série.'],
  ],
  summary: ['Série = limite das somas parciais.', 'Geométrica: a/(1 − r) se |r| < 1.', 'Se aₙ não vai a 0, diverge.'],
  checks: [['Soma de 1 + 1/3 + 1/9 + …?', '3/2']],
  links: [[1, 'Sequências.'], ['m12.t05', 'Soma da PG finita.'], [3, 'Testes de convergência.']],
  exercises: [
    mc('EASY', 'direct', 'geometrica', 'Quanto vale 1 + 1/3 + 1/9 + 1/27 + …?', '3/2', [['4/3', 'S = 1/(1 − 1/3) = 3/2.'], ['3', 'Divida 1 por 2/3.'], ['∞', '|r| = 1/3 < 1: converge.']], ['a = 1, r = 1/3.', 'S = 1/(2/3) = 3/2.']),
    mc('EASY', 'concept', 'termo-geral', 'Se os termos aₙ de uma série não tendem a 0, a série:', 'diverge', [['converge', 'Somar infinitos termos que não encolhem não dá número finito.'], ['pode convergir ou divergir', 'Se aₙ não vai a 0, certamente diverge.'], ['converge para 0', 'A soma não pode ser finita.']], ['Teste do termo geral.']),
    mc('MEDIUM', 'multi-step', 'dizima', 'Qual fração representa 0,444…?', '4/9', [['4/10', 'Isso é 0,4.'], ['4/99', 'Isso é 0,0404…'], ['4/90', '4/90 = 0,0444…']], ['0,4 + 0,04 + …: a = 4/10, r = 1/10.', 'S = (4/10)/(9/10) = 4/9.']),
    mc('MEDIUM', 'direct', 'geometrica-alternada', 'Quanto vale 8 − 4 + 2 − 1 + …?', '16/3', [['16', 'r = −1/2: S = 8/(1 + 1/2).'], ['8', 'Divida por 3/2.'], ['15', 'Não se somam só os primeiros termos.']], ['a = 8, r = −1/2.', 'S = 8/(3/2) = 16/3.']),
    mc('HARD', 'multi-step', 'telescopica', 'Quanto vale Σ (n ≥ 1) 1/(n(n + 1)) = 1/2 + 1/6 + 1/12 + …?', '1', [['1/2', '1/2 é só o primeiro termo.'], ['∞', 'Os termos encolhem rápido e a série é telescópica.'], ['2', 'Sₙ = 1 − 1/(n + 1) → 1.']], ['1/(n(n + 1)) = 1/n − 1/(n + 1).', 'Sₙ = 1 − 1/(n + 1).', 'Limite: 1.']),
    mc('HARD', 'context', 'bola', 'Uma bola cai de 10 m e cada quique sobe metade da altura anterior. Qual a distância total percorrida na vertical?', '30 m', [['20 m', 'Cada subida também desce: 10 + 2 · (5 + 2,5 + …).'], ['15 m', 'Isso conta só uma vez cada quique.'], ['∞', 'A soma é geométrica com r = 1/2.']], ['Descidas: 10 + 5 + 2,5 + … = 20.', 'Subidas: 5 + 2,5 + … = 10.', 'Total: 30 m.']),
  ],
});

const t03 = lesson(37, 3, {
  title: 'Testes de convergência',
  objective: 'Decidir se uma série converge usando a série p, comparação, razão e o teste das alternadas.',
  diagnostic: ['A série 1 + 1/2 + 1/3 + 1/4 + … converge?', 'Não', 'É a série harmônica, que diverge.'],
  intro: 'Quase nunca conseguimos a fórmula da soma de uma série. Mas podemos decidir se ela converge comparando com séries conhecidas ou olhando como os termos encolhem. Esses testes são a base das séries de potências.',
  concepts: [
    ['Série p', 'Σ 1/nᵖ converge se p > 1 e diverge se p ≤ 1. Ex.: Σ 1/n² converge; Σ 1/n (harmônica) diverge.'],
    ['Comparação', 'Termos positivos: se 0 ≤ aₙ ≤ bₙ e Σ bₙ converge, Σ aₙ converge. Se aₙ ≥ bₙ e Σ bₙ diverge, Σ aₙ diverge.'],
    ['Teste da razão', 'L = lim |aₙ₊₁/aₙ|. Se L < 1, converge; L > 1, diverge; L = 1, o teste não decide. Ótimo com fatoriais e potências.'],
    ['Alternadas', 'Σ (−1)ⁿ bₙ com bₙ decrescente e bₙ → 0 converge (teste de Leibniz).'],
  ],
  steps: [
    ['Verifique primeiro se aₙ → 0.', 'Se não, diverge e acabou.'],
    ['Escolha o teste pela forma: potência de n → série p ou comparação; fatorial ou rⁿ → razão; sinais alternados → Leibniz.', 'Cada teste tem sua forma.'],
    ['Conclua com o critério do teste.', 'Cuidado com L = 1 na razão.'],
  ],
  examples: [
    ['Série p', 'direct', 'Σ 1/n³ converge?', ['Série p com p = 3 > 1.'], 'Sim'],
    ['Razão', 'multi-step', 'Σ 2ⁿ/n! converge?', ['aₙ₊₁/aₙ = 2/(n + 1).', 'Limite 0 < 1.'], 'Sim, converge'],
  ],
  mistakes: [
    ['Concluir convergência só porque aₙ → 0.', 'Σ 1/n tem aₙ → 0 e diverge.'],
    ['Usar o teste da razão quando L = 1 e concluir algo.', 'L = 1 não decide; use outro teste.'],
    ['Comparar com a desigualdade no sentido errado.', 'Menor que convergente → converge; maior que divergente → diverge.'],
  ],
  summary: ['Σ 1/nᵖ: converge se p > 1.', 'Razão: L < 1 converge, L > 1 diverge, L = 1 nada diz.', 'Alternada com bₙ ↓ 0 converge.'],
  checks: [['Σ 1/√n converge?', 'Não (p = 1/2)']],
  links: [[2, 'Séries geométricas.'], ['m34.t03', 'Limites no infinito.'], [4, 'Séries de potências.']],
  exercises: [
    mc('EASY', 'concept', 'serie-p', 'A série Σ 1/n² converge?', 'Sim, é série p com p = 2 > 1', [['Não, porque tem infinitos termos', 'Séries infinitas podem convergir.'], ['Não, como a harmônica', 'A harmônica tem p = 1.'], ['Sim, para 1/2', 'Converge, mas a soma é π²/6 ≈ 1,64.']], ['p = 2 > 1.']),
    mc('EASY', 'concept', 'harmonica', 'Sobre a série harmônica 1 + 1/2 + 1/3 + …, é correto dizer:', 'diverge, embora os termos tendam a 0', [['converge, porque os termos tendem a 0', 'Termos indo a 0 não bastam.'], ['converge para 2', 'Ela cresce sem limite (devagar).'], ['diverge porque os termos crescem', 'Os termos diminuem.']], ['Série p com p = 1: diverge.']),
    mc('MEDIUM', 'direct', 'razao', 'Aplicando o teste da razão a Σ n/3ⁿ, qual é o limite L e a conclusão?', 'L = 1/3, converge', [['L = 3, diverge', 'aₙ₊₁/aₙ = (n + 1)/(3n) → 1/3.'], ['L = 1, nada se conclui', 'O limite é 1/3.'], ['L = 0, diverge', 'L < 1 indica convergência.']], ['aₙ₊₁/aₙ = (n + 1)/(3n) → 1/3 < 1.']),
    mc('MEDIUM', 'interpretation', 'alternada', 'A série 1 − 1/2 + 1/3 − 1/4 + … converge?', 'Sim, pelo teste das alternadas', [['Não, porque a harmônica diverge', 'Com sinais alternados, os cancelamentos fazem convergir.'], ['Não, porque alterna sinais', 'Alternar não impede convergir.'], ['Só se somar os positivos', 'Somar só os positivos daria uma série divergente.']], ['bₙ = 1/n decresce e tende a 0.', 'Leibniz: converge (soma ln 2).']),
    mc('HARD', 'multi-step', 'comparacao', 'A série Σ 1/(n² + 5) converge?', 'Sim, por comparação com Σ 1/n²', [['Não, por comparação com Σ 1/n', '1/(n² + 5) < 1/n² e Σ 1/n² converge.'], ['Não, porque aₙ → 0 não basta', 'Aqui há um teste que garante convergência.'], ['Só se n começar em 5', 'O começo não muda a convergência.']], ['1/(n² + 5) ≤ 1/n².', 'Σ 1/n² converge (p = 2).']),
    mc('HARD', 'multi-step', 'fatorial', 'A série Σ n!/2ⁿ converge?', 'Não, diverge', [['Sim, pelo teste da razão', 'aₙ₊₁/aₙ = (n + 1)/2 → ∞ > 1.'], ['Sim, porque 2ⁿ cresce', 'n! cresce mais rápido que 2ⁿ.'], ['Não dá para saber', 'O teste da razão decide.']], ['aₙ₊₁/aₙ = (n + 1)/2 → ∞.', 'L > 1: diverge (os termos nem vão a 0).']),
  ],
});

const t04 = lesson(37, 4, {
  title: 'Séries de potências',
  objective: 'Encontrar o raio e o intervalo de convergência de uma série de potências e reconhecer funções escritas como séries.',
  diagnostic: ['Para que x a soma 1 + x + x² + … converge?', '−1 < x < 1', 'Série geométrica com r = x.'],
  intro: 'Uma série de potências é como um “polinômio infinito”: Σ cₙxⁿ. Para alguns x ela converge e define uma função. A série geométrica mostra o modelo: 1 + x + x² + … = 1/(1 − x) quando −1 < x < 1.',
  concepts: [
    ['Forma', 'Σ cₙ(x − a)ⁿ, centrada em a. Para cada x, vira uma série numérica.'],
    ['Raio de convergência', 'Existe R tal que a série converge para |x − a| < R e diverge para |x − a| > R. Em geral, R vem do teste da razão.'],
    ['Extremos', 'Em x = a ± R, o teste da razão não decide: teste cada extremo separadamente.'],
    ['Operações', 'Dentro do raio, pode-se derivar e integrar termo a termo. Ex.: integrando 1/(1 + x) = Σ (−x)ⁿ obtém-se ln(1 + x).'],
  ],
  steps: [
    ['Aplique o teste da razão a |cₙ₊₁xⁿ⁺¹/(cₙxⁿ)|.', 'Dá uma condição sobre |x|.'],
    ['Exija que o limite seja menor que 1.', 'Isso dá o raio R.'],
    ['Teste os extremos separadamente.', 'Completa o intervalo de convergência.'],
  ],
  examples: [
    ['Raio', 'direct', 'Ache o raio de convergência de Σ xⁿ/3ⁿ.', ['Razão: |x|/3.', '|x|/3 < 1 → |x| < 3.'], 'R = 3'],
    ['Função como série', 'multi-step', 'Escreva 1/(1 − 2x) como série de potências.', ['Geométrica com r = 2x.', 'Σ (2x)ⁿ, válida para |2x| < 1.'], '1 + 2x + 4x² + …, para |x| < 1/2'],
  ],
  mistakes: [
    ['Esquecer de testar os extremos.', 'Neles a série pode convergir ou não.'],
    ['Achar que toda série de potências converge para todo x.', 'Só dentro do raio (a de eˣ é exceção, com R = ∞).'],
    ['Confundir raio com intervalo.', 'O raio é uma distância; o intervalo inclui o centro e os extremos testados.'],
  ],
  summary: ['Σ cₙ(x − a)ⁿ converge para |x − a| < R.', 'R vem do teste da razão.', 'Dentro do raio, derive e integre termo a termo.'],
  checks: [['Raio de Σ xⁿ?', '1']],
  links: [[3, 'Teste da razão.'], [2, 'Série geométrica.'], [5, 'Séries de Taylor.']],
  exercises: [
    mc('EASY', 'concept', 'geometrica', 'Para que x vale 1 + x + x² + x³ + … = 1/(1 − x)?', '−1 < x < 1', [['para todo x', 'Com x = 2 a soma diverge.'], ['x > 0', 'x = 2 não serve.'], ['x ≠ 1', 'x = −2 também diverge.']], ['Série geométrica com r = x: exige |x| < 1.']),
    mc('EASY', 'direct', 'raio-simples', 'Qual é o raio de convergência de Σ xⁿ/5ⁿ?', '5', [['1/5', 'A razão é |x|/5 < 1 → |x| < 5.'], ['1', 'O 5ⁿ muda o raio.'], ['∞', 'Para |x| > 5 diverge.']], ['|x|/5 < 1 → R = 5.']),
    mc('MEDIUM', 'direct', 'serie-funcao', 'Qual série representa 1/(1 + x), para |x| < 1?', '1 − x + x² − x³ + …', [['1 + x + x² + …', 'Essa é 1/(1 − x).'], ['x − x²/2 + x³/3 − …', 'Essa é ln(1 + x).'], ['1 + x + x²/2 + …', 'Essa é eˣ.']], ['Geométrica com r = −x.']),
    mc('MEDIUM', 'multi-step', 'raio-fatorial', 'Qual é o raio de convergência de Σ xⁿ/n!?', '∞ (converge para todo x)', [['1', 'aₙ₊₁/aₙ = |x|/(n + 1) → 0 para todo x.'], ['0', 'Converge para todo x, não só em 0.'], ['e', 'A soma é eˣ; o raio é infinito.']], ['Razão: |x|/(n + 1) → 0 < 1.', 'Para todo x.']),
    mc('HARD', 'multi-step', 'extremos', 'Qual é o intervalo de convergência de Σ xⁿ/n (n ≥ 1)?', '−1 ≤ x < 1', [['−1 < x < 1', 'Em x = −1 a série é alternada e converge.'], ['−1 ≤ x ≤ 1', 'Em x = 1 é a harmônica, que diverge.'], ['−1 < x ≤ 1', 'É o contrário: inclui −1, exclui 1.']], ['Razão: |x| < 1, R = 1.', 'x = 1: harmônica, diverge.', 'x = −1: alternada, converge.']),
    mc('HARD', 'multi-step', 'derivar', 'Derivando termo a termo 1/(1 − x) = Σ xⁿ, que série se obtém para 1/(1 − x)²?', '1 + 2x + 3x² + 4x³ + …', [['1 + x + x² + …', 'Essa é a própria 1/(1 − x).'], ['x + x²/2 + x³/3 + …', 'Isso é integrar.'], ['2 + 2x + 2x² + …', 'A derivada de xⁿ é n·xⁿ⁻¹.']], ['(1/(1 − x))′ = 1/(1 − x)².', 'Σ n·xⁿ⁻¹ = 1 + 2x + 3x² + …']),
  ],
});

const t05 = lesson(37, 5, {
  title: 'Polinômio e série de Taylor',
  objective: 'Aproximar funções por polinômios de Taylor e conhecer as séries de eˣ, sen x e cos x.',
  diagnostic: ['Qual a derivada de eˣ?', 'eˣ', 'eˣ é sua própria derivada.'],
  intro: 'Calculadoras não sabem “o que é” sen 0,1 ou e^0,5. Elas usam polinômios que imitam a função perto de um ponto. O polinômio de Taylor escolhe os coeficientes para que valor, derivada, segunda derivada etc. coincidam com os da função.',
  concepts: [
    ['Polinômio de Taylor', 'Em torno de a: Pₙ(x) = f(a) + f′(a)(x − a) + f″(a)(x − a)²/2! + … + f⁽ⁿ⁾(a)(x − a)ⁿ/n!. Em a = 0 chama-se Maclaurin.'],
    ['Séries notáveis', 'eˣ = 1 + x + x²/2! + x³/3! + …; sen x = x − x³/3! + x⁵/5! − …; cos x = 1 − x²/2! + x⁴/4! − …'],
    ['Aproximação linear', 'P₁(x) = f(a) + f′(a)(x − a) é a reta tangente: a melhor reta perto de a.'],
    ['Erro', 'Quanto mais termos e mais perto de a, menor o erro. Em séries alternadas, o erro é menor que o primeiro termo desprezado.'],
  ],
  steps: [
    ['Calcule f(a), f′(a), f″(a), …', 'São os ingredientes.'],
    ['Monte Σ f⁽ᵏ⁾(a)(x − a)ᵏ/k!.', 'Divida cada derivada pelo fatorial.'],
    ['Substitua x para aproximar.', 'Quanto mais termos, melhor.'],
  ],
  examples: [
    ['eˣ', 'direct', 'Aproxime e^0,1 com o polinômio de grau 2.', ['P₂(x) = 1 + x + x²/2.', '1 + 0,1 + 0,005 = 1,105.'], '1,105 (valor real ≈ 1,10517)'],
    ['Seno pequeno', 'interpretation', 'Por que sen x ≈ x para x pequeno (em radianos)?', ['sen x = x − x³/6 + …', 'Para x pequeno, x³/6 é desprezível.'], 'É o polinômio de Taylor de grau 1'],
  ],
  mistakes: [
    ['Esquecer de dividir pelo fatorial.', 'O termo de grau k leva k!.'],
    ['Usar graus em vez de radianos no seno.', 'As séries do seno e cosseno valem em radianos.'],
    ['Usar o polinômio longe do centro.', 'A aproximação é boa perto de a.'],
  ],
  summary: ['Pₙ(x) = Σ f⁽ᵏ⁾(a)(x − a)ᵏ/k!.', 'eˣ = Σ xⁿ/n!; sen e cos têm só potências ímpares e pares.', 'Grau 1 = reta tangente.'],
  checks: [['Coeficiente de x² na série de eˣ?', '1/2']],
  links: [[4, 'Séries de potências.'], ['m35.t01', 'Reta tangente.'], ['m11.t02', 'Função exponencial.']],
  exercises: [
    mc('EASY', 'direct', 'serie-exp', 'Quais são os três primeiros termos da série de eˣ?', '1 + x + x²/2', [['1 + x + x²', 'O termo de grau 2 leva 1/2!.'], ['x + x²/2 + x³/6', 'Começa em 1 (e⁰ = 1).'], ['1 − x + x²/2', 'Os sinais de eˣ são todos positivos.']], ['eˣ = Σ xⁿ/n!.']),
    mc('EASY', 'concept', 'linear', 'O polinômio de Taylor de grau 1 de f em torno de a é:', 'a reta tangente ao gráfico em a', [['a reta secante entre 0 e a', 'Grau 1 usa f(a) e f′(a): é a tangente.'], ['uma parábola', 'Parábola é grau 2.'], ['f(a), constante', 'Isso é o grau 0.']], ['P₁(x) = f(a) + f′(a)(x − a).']),
    mc('MEDIUM', 'direct', 'aproximar', 'Usando 1 + x + x²/2, qual é a aproximação de e^0,2?', '1,22', [['1,2', 'Falta 0,2²/2 = 0,02.'], ['1,24', '0,2²/2 = 0,02, não 0,04.'], ['1,04', 'Some 1 + 0,2 + 0,02.']], ['1 + 0,2 + 0,02 = 1,22.']),
    mc('MEDIUM', 'direct', 'serie-cos', 'Quais são os primeiros termos da série de cos x?', '1 − x²/2 + x⁴/24', [['x − x³/6 + x⁵/120', 'Essa é a do seno.'], ['1 + x²/2 + x⁴/24', 'Os sinais alternam.'], ['1 − x + x²/2', 'cos tem só potências pares.']], ['cos x = 1 − x²/2! + x⁴/4! − …']),
    mc('HARD', 'multi-step', 'taylor-ln', 'Qual é o polinômio de Taylor de grau 2 de ln x em torno de a = 1?', '(x − 1) − (x − 1)²/2', [['(x − 1) + (x − 1)²/2', 'f″(1) = −1: o termo é negativo.'], ['1 + (x − 1) − (x − 1)²/2', 'ln 1 = 0.'], ['x − x²/2', 'O centro é 1: use (x − 1).']], ['f(1) = 0; f′ = 1/x → 1; f″ = −1/x² → −1.', 'P₂ = 0 + (x − 1) − (x − 1)²/2.']),
    mc('HARD', 'context', 'pendulo', 'Engenheiros usam sen θ ≈ θ para pêndulos com ângulos pequenos. Para θ = 0,1 rad, qual é o tamanho aproximado do primeiro termo desprezado?', 'cerca de 0,00017', [['cerca de 0,1', 'O primeiro termo desprezado é θ³/6.'], ['cerca de 0,01', 'Isso seria θ².'], ['cerca de 0,001', '0,1³ = 0,001; dividido por 6 ≈ 0,00017.']], ['sen θ = θ − θ³/6 + …', '0,001/6 ≈ 0,00017.']),
  ],
});

export const M37_LESSONS = byId([t01, t02, t03, t04, t05]);
