// Pack de Matemática · Módulo 9 · Equações, inequações e sistemas do 1º grau
export default {
  number: 9, id: 'math.m29', title: 'Equações, inequações e sistemas do 1º grau', level: 'Nível 2 · Fundamental',
  lessons: {eq: 'math.m06.t06', prob: 'math.m06.t09', ineq: 'math.m06.t07', sist: 'math.m06.t08'},

  objectives: `
**Ao terminar este módulo, você vai conseguir:**

- resolver equações do 1º grau, inclusive com parênteses e frações;
- transformar um problema escrito em equação e conferir a resposta;
- resolver inequações do 1º grau, sabendo quando o sinal se inverte;
- resolver sistemas 2 × 2 por substituição e por adição, e interpretar sistemas sem solução ou com infinitas soluções.

**Pré-requisitos.** Módulo 8 (expressões algébricas e distributiva) e módulo 4 (números inteiros e racionais).

**Por que importa.**

- **Escola:** é a primeira ferramenta para "achar o número que falta" em qualquer disciplina.
- **ENEM:** muitos problemas de contexto (planos de celular, tarifas, misturas) se resolvem montando uma equação ou um sistema.
- **Vestibular:** sistemas e inequações aparecem combinados com funções.
- **Concurso:** "problemas com incógnitas" (idades, moedas, torneiras, divisões) são clássicos.
- **Faculdade:** sistemas lineares crescem até virar a Álgebra Linear, usada em computação, economia e engenharia.
`,

  theory: `
## 2.1 Equação do 1º grau

Uma **equação** é uma igualdade com uma incógnita. Ela é **do 1º grau** quando pode ser escrita como ax + b = 0, com a ≠ 0. **Resolver** é achar o valor de x que torna a igualdade verdadeira (a **raiz** ou **solução**).

**Princípio da balança.** Uma igualdade continua verdadeira se fizermos **a mesma operação dos dois lados**: somar, subtrair, multiplicar ou dividir (por número diferente de zero).

$$
3x + 7 = 22 \\;\\Rightarrow\\; 3x = 15 \\;\\Rightarrow\\; x = 5
$$

"Passar para o outro lado trocando o sinal" é só um atalho do princípio da balança: subtraímos 7 dos dois lados.

**Com parênteses:** primeiro aplique a distributiva. 2(x − 3) = x + 4 → 2x − 6 = x + 4 → x = 10.

**Com frações:** multiplique tudo pelo MMC dos denominadores.

$$
\\frac{x}{2} + \\frac{x}{3} = 10 \\;\\xrightarrow{\\times 6}\\; 3x + 2x = 60 \\;\\Rightarrow\\; x = 12
$$

**Sempre confira:** 12/2 + 12/3 = 6 + 4 = 10. ✓

## 2.2 Problemas com incógnitas

1. **Leia** e identifique o que se quer saber: isso será o x.
2. **Traduza** cada frase para a linguagem algébrica.
3. **Monte** a equação e **resolva**.
4. **Responda** à pergunta (às vezes ela pede 2x, e não x) e **confira** no enunciado.

**Exemplo:** a soma de três números consecutivos é 72. Os números são x, x + 1 e x + 2; então 3x + 3 = 72, x = 23. Resposta: 23, 24 e 25.

## 2.3 Inequações do 1º grau

Uma **inequação** usa >, <, ≥ ou ≤. A solução é um **conjunto** de valores, que se pode desenhar na reta numérica.

As regras são as mesmas da equação, com **uma exceção**: ao multiplicar ou dividir os dois lados por um número **negativo**, o sinal se **inverte**.

$$
-2x > 6 \\;\\Rightarrow\\; x < -3
$$

**Por que inverte.** Multiplicar por −1 "espelha" a reta numérica: 2 < 5, mas −2 > −5. O que estava à direita passa para a esquerda.

Na reta, bolinha **cheia** quando o extremo está incluído (≤, ≥) e **vazia** quando não está (<, >).

## 2.4 Sistemas lineares 2 × 2

Um **sistema** reúne duas equações com duas incógnitas; a solução é o **par** (x, y) que satisfaz as duas ao mesmo tempo.

$$
\\begin{cases} x + y = 10 \\\\ x - y = 4 \\end{cases}
$$

**Método da adição.** Some as equações para eliminar uma incógnita: 2x = 14, x = 7; então y = 3.

**Método da substituição.** Isole uma incógnita numa equação e substitua na outra: x = 10 − y → (10 − y) − y = 4 → y = 3, x = 7.

**Interpretação geométrica.** Cada equação é uma reta no plano. A solução é o ponto de encontro:

- retas concorrentes → **uma** solução (sistema possível e determinado);
- retas paralelas distintas → **nenhuma** solução (impossível);
- retas coincidentes → **infinitas** soluções (possível e indeterminado).

Exemplo impossível: x + y = 3 e 2x + 2y = 7. A segunda diz x + y = 3,5, o que contradiz a primeira.
`,

  examples: `
**Exemplo 1 (equação com frações).** Resolva (x − 1)/4 = (x + 2)/6.

1. MMC(4, 6) = 12. Multiplique os dois lados por 12: 3(x − 1) = 2(x + 2).
2. 3x − 3 = 2x + 4.
3. x = 7. Conferência: 6/4 = 9/6 = 1,5. ✓

**Resposta:** x = 7.

**Exemplo 2 (problema).** Um pai tem 40 anos e o filho tem 10. Daqui a quantos anos a idade do pai será o dobro da do filho?

1. Daqui a x anos: pai 40 + x, filho 10 + x.
2. 40 + x = 2(10 + x) → 40 + x = 20 + 2x.
3. x = 20. Conferência: 60 = 2 · 30. ✓

**Resposta:** daqui a 20 anos.

**Exemplo 3 (inequação).** Resolva 5 − 3x ≥ 11.

1. Subtraia 5: −3x ≥ 6.
2. Divida por −3 e **inverta** o sinal: x ≤ −2.
3. Teste: x = −3 → 5 + 9 = 14 ≥ 11. ✓

**Resposta:** x ≤ −2.

**Exemplo 4 (sistema em contexto).** Num estacionamento há carros e motos, 30 veículos e 100 rodas. Quantos são carros?

1. c + m = 30 e 4c + 2m = 100.
2. Da primeira, m = 30 − c. Na segunda: 4c + 60 − 2c = 100 → 2c = 40.
3. c = 20 e m = 10. Conferência: 80 + 20 = 100 rodas. ✓

**Resposta:** 20 carros.

**Exemplo 5 (comparar planos).** O plano A cobra R$ 50 fixos + R$ 0,20 por minuto; o plano B, R$ 30 + R$ 0,40 por minuto. A partir de quantos minutos o A fica mais barato?

1. 50 + 0,20t < 30 + 0,40t.
2. 20 < 0,20t.
3. t > 100.

**Resposta:** para mais de 100 minutos o plano A é mais barato (em 100 minutos empatam, R$ 70).
`,

  mistakes: `
| Erro | Exemplo errado | Correção |
| --- | --- | --- |
| Trocar o sinal ao "passar" um fator | 3x = 15 → x = 15 − 3 | 3 multiplica: divida, x = 5 |
| Esquecer de distribuir o sinal | 5 − (x − 2) = 5 − x − 2 | −(x − 2) = −x + 2 |
| Multiplicar só um termo pelo MMC | x/2 + 3 = 5 → x + 3 = 10 | Todos os termos: x + 6 = 10 |
| Não inverter a desigualdade | −2x > 6 → x > −3 | Dividindo por −2: x < −3 |
| Responder x quando se pede outra coisa | Pede-se o maior número, responde-se x | Volte ao enunciado antes de responder |
| Achar só x no sistema | x = 7 e parar | A solução é o par (7, 3) |
| Dizer que 0x = 5 tem solução 0 | x = 0 | Nenhum x satisfaz: sem solução |
`,

  shortcut: `
**O atalho (teste das alternativas).** Em questões de múltipla escolha com equação ou sistema, **substitua as alternativas** no enunciado em vez de resolver.

Exemplo: "Ana tem o triplo da idade de Bia, e juntas têm 48 anos. Qual a idade de Bia?" Alternativas: 10, 12, 16. Teste 12: Ana tem 36, e 36 + 12 = 48. ✓

**Por que funciona.** A resposta certa é, por definição, o valor que satisfaz todas as condições. Conferir é sempre mais rápido que resolver, e as alternativas erradas costumam falhar logo.

**Quando não usar.**

- Em questões abertas ou com muitas alternativas próximas, resolva diretamente.
- Em inequações, a resposta é um **intervalo**: testar um ponto não confirma o intervalo inteiro.
- Quando as alternativas são expressões com letras, substitua um número fácil (como x = 1) com cuidado: um único teste pode não eliminar todas as erradas.
`,

  application: `
**Ponto de equilíbrio de um negócio.** Uma pessoa vende brigadeiros a R$ 2,50 cada. O custo fixo mensal (gás, embalagens, transporte) é de R$ 300 e cada brigadeiro custa R$ 1,00 para fazer. Quantos precisa vender por mês para não ter prejuízo?

$$
2{,}50\\,n \\geq 300 + 1{,}00\\,n \\;\\Rightarrow\\; 1{,}50\\,n \\geq 300 \\;\\Rightarrow\\; n \\geq 200
$$

São pelo menos 200 brigadeiros por mês, uns 10 por dia útil. Com 200, a receita (R$ 500) cobre exatamente os custos (300 + 200). Cada brigadeiro a mais dá R$ 1,50 de lucro. A inequação mostra também o efeito de mudar o preço: a R$ 3,00, bastariam 150 unidades (2n ≥ 300).
`,

  exercises: [
    {level: 'easy', lesson: 'eq', skill: 'equacao-simples', kind: 'direct',
      q: 'Resolva 3x + 7 = 22.', a: 'x = 5',
      wrong: [['x = 29/3', 'O 7 deve ser subtraído de 22, não somado.'], ['x = 45', 'O 3 multiplica x: divida 15 por 3.'], ['x = 12', '22 − 7 = 15, e 15 − 3 não resolve a multiplicação.']],
      steps: ['3x = 22 − 7 = 15.', 'x = 15 ÷ 3 = 5.']},
    {level: 'easy', lesson: 'eq', skill: 'equacao-parenteses', kind: 'direct',
      q: 'Resolva 2(x − 3) = x + 4.', a: 'x = 10',
      wrong: [['x = 7', 'O 2 multiplica também o 3: 2x − 6.'], ['x = −2', 'Confira: 2x − 6 = x + 4 → x = 10.'], ['x = 1', '2x − x = x, e 4 + 6 = 10.']],
      steps: ['2x − 6 = x + 4.', '2x − x = 4 + 6 → x = 10.']},
    {level: 'easy', lesson: 'eq', skill: 'equacao-fracao', kind: 'direct',
      q: 'Resolva x/2 + x/3 = 10.', a: 'x = 12',
      wrong: [['x = 2', 'x/2 + x/3 não é x/5: as frações têm denominadores diferentes.'], ['x = 50', 'Isso supõe x/5 = 10.'], ['x = 6', '6/2 + 6/3 = 5, não 10.']],
      steps: ['Multiplique por 6: 3x + 2x = 60.', '5x = 60 → x = 12.']},
    {level: 'easy', lesson: 'prob', skill: 'consecutivos', kind: 'context',
      q: 'A soma de três números inteiros consecutivos é 72. Qual é o maior deles?', a: '25',
      wrong: [['24', '24 é o do meio.'], ['23', '23 é o menor.'], ['26', '24 + 25 + 26 = 75.']],
      steps: ['x + (x + 1) + (x + 2) = 72 → 3x = 69 → x = 23.', 'Maior: 25.']},
    {level: 'easy', lesson: 'ineq', skill: 'inequacao-simples', kind: 'direct',
      q: 'Resolva 2x − 5 < 9.', a: 'x < 7',
      wrong: [['x < 2', 'O 5 passa somando: 2x < 14.'], ['x > 7', 'Dividir por 2 (positivo) não inverte o sinal.'], ['x < 14', 'Faltou dividir por 2.']],
      steps: ['2x < 14.', 'x < 7.']},
    {level: 'easy', lesson: 'ineq', skill: 'inverter-sinal', kind: 'concept',
      q: 'Resolva −2x > 6.', a: 'x < −3',
      wrong: [['x > −3', 'Ao dividir por número negativo, o sinal se inverte.'], ['x > 3', 'O sinal se inverte e o 6/(−2) é −3.'], ['x < 3', '6 ÷ (−2) = −3.']],
      steps: ['Divida por −2 e inverta: x < 6/(−2).', 'x < −3.']},
    {level: 'easy', lesson: 'sist', skill: 'sistema-adicao', kind: 'direct',
      q: 'Resolva o sistema x + y = 10 e x − y = 4.', a: '(7, 3)',
      wrong: [['(3, 7)', 'Com x = 3 e y = 7, x − y = −4.'], ['(6, 4)', '6 − 4 = 2, não 4.'], ['(14, −4)', '14 é o valor de 2x, não de x.']],
      steps: ['Somando: 2x = 14 → x = 7.', 'y = 10 − 7 = 3.']},
    {level: 'easy', lesson: 'prob', skill: 'traduzir-equacao', kind: 'concept',
      q: 'O dobro de um número, diminuído de 8, é igual a 20. Qual é o número?', a: '14',
      wrong: [['6', 'Isso resolve 2x + 8 = 20; o enunciado diz "diminuído de 8".'], ['28', '28 é o valor de 2x.'], ['12', '2 · 12 − 8 = 16.']],
      steps: ['2x − 8 = 20.', '2x = 28 → x = 14.']},
    {level: 'medium', lesson: 'eq', skill: 'equacao-fracao', kind: 'direct',
      q: 'Resolva (x − 1)/4 = (x + 2)/6.', a: 'x = 7',
      wrong: [['x = 1', 'Multiplicando por 12: 3(x − 1) = 2(x + 2), que dá 3x − 3 = 2x + 4.'], ['x = −7', '3x − 2x = 4 + 3 = 7.'], ['x = 5', 'Confira: 4/4 = 1 e 7/6 ≠ 1.']],
      steps: ['× 12: 3(x − 1) = 2(x + 2).', '3x − 3 = 2x + 4 → x = 7.']},
    {level: 'medium', lesson: 'prob', skill: 'idades', kind: 'context',
      q: 'Um pai tem 40 anos e o filho tem 10. Daqui a quantos anos a idade do pai será o dobro da do filho?', a: '20',
      wrong: [['10', 'Daqui a 10 anos: 50 e 20; 50 não é o dobro de 20.'], ['30', 'Daqui a 30 anos: 70 e 40.'], ['15', 'Daqui a 15 anos: 55 e 25.']],
      steps: ['40 + x = 2(10 + x).', '40 + x = 20 + 2x → x = 20.']},
    {level: 'medium', lesson: 'ineq', skill: 'inverter-sinal', kind: 'direct',
      q: 'Resolva 5 − 3x ≥ 11.', a: 'x ≤ −2',
      wrong: [['x ≥ −2', 'Dividindo por −3, o sinal se inverte.'], ['x ≤ 2', '6 ÷ (−3) = −2.'], ['x ≥ 2', 'O sinal se inverte e o valor é −2.']],
      steps: ['−3x ≥ 6.', 'Divida por −3 e inverta: x ≤ −2.']},
    {level: 'medium', lesson: 'sist', skill: 'sistema-contexto', kind: 'context',
      q: 'Num estacionamento há carros e motos: 30 veículos e 100 rodas. Quantos são os carros?', a: '20',
      wrong: [['10', '10 é o número de motos.'], ['25', '25 carros e 5 motos dariam 110 rodas.'], ['15', 'Metade dos veículos daria 90 rodas.']],
      steps: ['c + m = 30 e 4c + 2m = 100.', 'm = 30 − c: 4c + 60 − 2c = 100 → c = 20.']},
    {level: 'medium', lesson: 'sist', skill: 'sistema-substituicao', kind: 'direct',
      q: 'Resolva o sistema y = 2x − 1 e 3x + y = 14.', a: '(3, 5)',
      wrong: [['(5, 3)', 'Com x = 5, y = 2 · 5 − 1 = 9.'], ['(13/5, 21/5)', 'Substituindo: 3x + 2x − 1 = 14, então 5x = 15.'], ['(2, 3)', '3 · 2 + 3 = 9, não 14.']],
      steps: ['3x + (2x − 1) = 14 → 5x = 15 → x = 3.', 'y = 2 · 3 − 1 = 5.']},
    {level: 'medium', lesson: 'prob', skill: 'problema-dinheiro', kind: 'context',
      q: 'Ana e Bia têm juntas R$ 90,00. Ana tem R$ 18,00 a mais que Bia. Quanto tem Bia?', a: 'R$ 36,00',
      wrong: [['R$ 54,00', 'R$ 54 é o valor de Ana.'], ['R$ 45,00', 'Dividir igualmente ignora a diferença de R$ 18.'], ['R$ 72,00', '72 = 90 − 18 é o dobro do valor de Bia.']],
      steps: ['b + (b + 18) = 90 → 2b = 72.', 'b = 36.']},
    {level: 'medium', lesson: 'ineq', skill: 'inequacao-contexto', kind: 'context',
      q: 'O plano A custa R$ 50 + R$ 0,20 por minuto; o plano B, R$ 30 + R$ 0,40 por minuto. A partir de quantos minutos o A fica mais barato?', a: 'mais de 100 minutos',
      wrong: [['mais de 50 minutos', 'Em 50 minutos: A = 60 e B = 50; B ainda é mais barato.'], ['menos de 100 minutos', 'Abaixo de 100 minutos o plano B é mais barato.'], ['mais de 200 minutos', '50 + 0,2t < 30 + 0,4t → t > 100.']],
      steps: ['50 + 0,20t < 30 + 0,40t.', '20 < 0,20t → t > 100.']},
    {level: 'hard', lesson: 'sist', skill: 'sistema-classificacao', kind: 'concept',
      q: 'O sistema x + y = 3 e 2x + 2y = 7:', a: 'não tem solução',
      wrong: [['tem uma única solução', 'As duas retas são paralelas: a segunda diz x + y = 3,5.'], ['tem infinitas soluções', 'Seria assim se a segunda fosse 2x + 2y = 6.'], ['tem solução x = 0, y = 3', '(0, 3) não satisfaz 2x + 2y = 7.']],
      steps: ['Dividindo a segunda por 2: x + y = 3,5.', 'Não existe x + y valendo 3 e 3,5 ao mesmo tempo.']},
    {level: 'hard', lesson: 'prob', skill: 'problema-fracao', kind: 'multi-step',
      q: 'Gastei 1/3 do meu salário com aluguel e 1/4 com alimentação. Sobraram R$ 1 250,00. Qual é o salário?', a: 'R$ 3 000,00',
      wrong: [['R$ 2 142,86', '1/3 + 1/4 = 7/12, e sobram 5/12; não 7/12.'], ['R$ 1 785,71', 'Sobraram 5/12 do salário: 1 250 ÷ 5 × 12.'], ['R$ 2 500,00', 'Sobrar metade só valeria se se gastasse 1/2.']],
      steps: ['Gasto: 1/3 + 1/4 = 7/12; sobra 5/12.', '5/12 · s = 1 250 → s = 3 000.']},
    {level: 'hard', lesson: 'ineq', skill: 'inequacao-dupla', kind: 'multi-step',
      q: 'Quantos números inteiros satisfazem −3 < 2x + 1 ≤ 7?', a: '5',
      wrong: [['4', 'Os inteiros são −1, 0, 1, 2 e 3: o 3 entra (≤).'], ['6', 'O −2 não entra: 2 · (−2) + 1 = −3, e o sinal é <.'], ['7', '−4 < 2x ≤ 6 → −2 < x ≤ 3.']],
      steps: ['Subtraia 1: −4 < 2x ≤ 6.', 'Divida por 2: −2 < x ≤ 3.', 'Inteiros: −1, 0, 1, 2, 3.']},
    {level: 'hard', lesson: 'sist', skill: 'sistema-contexto', kind: 'multi-step',
      q: 'Um teatro vendeu 200 ingressos, inteiros a R$ 40 e meias a R$ 20, arrecadando R$ 6 200. Quantas meias foram vendidas?', a: '90',
      wrong: [['110', '110 é o número de inteiras.'], ['100', 'Metade de cada daria R$ 6 000.'], ['155', '6 200 ÷ 40 = 155 supõe que todos pagaram inteira.']],
      steps: ['i + m = 200 e 40i + 20m = 6 200.', 'i = 200 − m: 8 000 − 40m + 20m = 6 200 → 20m = 1 800 → m = 90.']},
    {level: 'hard', lesson: 'eq', skill: 'equacao-sem-solucao', kind: 'concept',
      q: 'Quantas soluções tem a equação 2(x + 3) = 2x + 5?', a: 'nenhuma',
      wrong: [['uma, x = 0', 'Com x = 0: 6 = 5, falso.'], ['infinitas', 'Seria assim se o lado direito fosse 2x + 6.'], ['uma, x = −1/2', 'Desenvolvendo: 2x + 6 = 2x + 5 → 6 = 5, impossível.']],
      steps: ['2x + 6 = 2x + 5.', '0x = −1: nenhum x satisfaz.']},
  ],

  exam: [
    {style: 'ENEM', lesson: 'ineq', skill: 'ponto-equilibrio', kind: 'context',
      q: 'Uma pessoa vende brigadeiros a R$ 2,50. O custo fixo mensal é R$ 300 e cada brigadeiro custa R$ 1,00 para fazer. Quantos, no mínimo, deve vender por mês para não ter prejuízo?', a: '200',
      wrong: [['120', '120 · 2,50 = 300 cobre só o custo fixo, não o custo de cada unidade.'], ['300', '300 é o custo fixo em reais.'], ['150', 'Com 150: receita 375 e custo 450.'], ['86', '2,50 + 1,00 = 3,50 soma preço e custo; o lucro por unidade é 1,50.']],
      steps: ['2,50n ≥ 300 + 1,00n.', '1,50n ≥ 300 → n ≥ 200.']},
    {style: 'vestibular', lesson: 'sist', skill: 'sistema-contexto', kind: 'multi-step',
      q: 'Num quintal há galinhas e coelhos: 35 cabeças e 94 pés. Quantos coelhos há?', a: '12',
      wrong: [['23', '23 é o número de galinhas.'], ['47', '94 ÷ 2 = 47 conta todos como galinhas.'], ['17', '17 coelhos e 18 galinhas dariam 104 pés.'], ['14', '14 coelhos e 21 galinhas dariam 98 pés.']],
      steps: ['g + c = 35 e 2g + 4c = 94.', 'g = 35 − c: 70 − 2c + 4c = 94 → 2c = 24 → c = 12.']},
    {style: 'concurso', lesson: 'prob', skill: 'problema-fracao', kind: 'multi-step',
      q: 'Um servidor leu 2/5 de um relatório num dia e 1/3 do restante no outro. Faltaram 48 páginas. Quantas páginas tem o relatório?', a: '120',
      wrong: [['96', 'Faltou 2/5 do total, não metade: 48 ÷ 2 × 5.'], ['180', 'O 1/3 é do restante, não do total: com 1 − 2/5 − 1/3 = 4/15 chega-se a 180.'], ['72', '72 é o restante depois do 1º dia.'], ['144', '48 × 3 supõe que faltou 1/3 do total.']],
      steps: ['Depois do 1º dia, restam 3/5.', 'No 2º lê 1/3 de 3/5 = 1/5; restam 3/5 − 1/5 = 2/5.', '2/5 · p = 48 → p = 120.']},
    {style: 'concurso', lesson: 'eq', skill: 'equacao-fracao', kind: 'direct',
      q: 'O valor de x em x/3 − (x − 2)/4 = 2 é:', a: '18',
      wrong: [['30', 'O sinal de menos atinge o −2: −(x − 2) = −x + 2.'], ['24', 'Confira: 24/3 − 22/4 = 8 − 5,5 = 2,5.'], ['6', 'Multiplicando por 12: 4x − 3x + 6 = 24.'], ['−18', 'x = 24 − 6 = 18, positivo.']],
      steps: ['× 12: 4x − 3(x − 2) = 24.', '4x − 3x + 6 = 24 → x = 18.']},
    {style: 'faculdade', lesson: 'sist', skill: 'sistema-parametro', kind: 'interpretation',
      q: 'Para qual valor de k o sistema x + 2y = 4 e 3x + ky = 5 NÃO tem solução única?', a: 'k = 6',
      wrong: [['k = 2', 'Com k = 2 as retas têm inclinações diferentes e se cruzam.'], ['k = 3', 'A proporção exige 3/1 = k/2, ou seja, k = 6.'], ['k = 0', 'Com k = 0 há solução única: x = 5/3.'], ['Para nenhum k', 'Com k = 6 as retas ficam paralelas (12 ≠ 5), sem solução.']],
      steps: ['As retas são paralelas quando os coeficientes são proporcionais: 3/1 = k/2.', 'k = 6. Como 4 · 3 = 12 ≠ 5, o sistema fica impossível.']},
  ],

  summary: `
- **Equação do 1º grau:** ax + b = 0. Mesma operação dos dois lados (balança).
- **Parênteses:** distributiva primeiro. **Frações:** multiplique tudo pelo MMC.
- **Problemas:** defina x, traduza, resolva, responda o que se pede e confira.
- **Inequação:** mesmas regras, mas multiplicar/dividir por negativo **inverte** o sinal.
- **Sistema 2 × 2:** adição (some para eliminar) ou substituição (isole e substitua).
- **Geometria do sistema:** concorrentes → 1 solução; paralelas → nenhuma; coincidentes → infinitas.
- **0x = número ≠ 0:** sem solução. **0x = 0:** infinitas soluções.
`,

  cards: [
    ['Princípio da balança', 'A mesma operação nos dois lados mantém a igualdade.'],
    ['Equação com frações', 'Multiplique todos os termos pelo MMC dos denominadores.'],
    ['Quando a desigualdade se inverte?', 'Ao multiplicar ou dividir por número negativo.'],
    ['−2x > 6', 'x < −3.'],
    ['Método da adição', 'Somar as equações para eliminar uma incógnita.'],
    ['Método da substituição', 'Isolar uma incógnita e substituir na outra equação.'],
    ['Sistema sem solução', 'Retas paralelas distintas.'],
    ['Sistema com infinitas soluções', 'Retas coincidentes.'],
    ['Três consecutivos', 'x, x + 1, x + 2.'],
    ['Bolinha cheia ou vazia na reta?', 'Cheia para ≤ e ≥; vazia para < e >.'],
  ],

  minitest: [
    {lesson: 'eq', skill: 'equacao-simples', kind: 'direct', q: 'Resolva 5x − 8 = 3x + 6.', a: 'x = 7',
      wrong: [['x = −1', '−8 passa somando: 5x − 3x = 6 + 8.'], ['x = 14', '14 é o valor de 2x.'], ['x = 1', '6 + 8 = 14, não 2.'], ['x = 7/4', '5x − 3x = 2x, não 8x.']],
      steps: ['5x − 3x = 6 + 8.', '2x = 14 → x = 7.']},
    {lesson: 'ineq', skill: 'inverter-sinal', kind: 'direct', q: 'Resolva 4 − x > 1.', a: 'x < 3',
      wrong: [['x > 3', 'Multiplicando por −1, o sinal se inverte.'], ['x > −3', '−x > −3 vira x < 3.'], ['x < −3', '−x > −3 → x < 3.'], ['x < 5', '4 − 1 = 3, não 5.']],
      steps: ['−x > −3.', 'Multiplique por −1 e inverta: x < 3.']},
    {lesson: 'sist', skill: 'sistema-adicao', kind: 'direct', q: 'Resolva o sistema 2x + y = 11 e x − y = 1.', a: '(4, 3)',
      wrong: [['(3, 4)', 'Com x = 3 e y = 4, x − y = −1.'], ['(12, −11)', 'Somando: 3x = 12, então x = 4.'], ['(5, 1)', '2 · 5 + 1 = 11, mas 5 − 1 = 4, não 1.'], ['(4, −3)', '2 · 4 + (−3) = 5, não 11.']],
      steps: ['Somando: 3x = 12 → x = 4.', 'y = 4 − 1 = 3.']},
    {lesson: 'prob', skill: 'traduzir-equacao', kind: 'context', q: 'Ana tem o triplo da idade de Bia, e juntas têm 48 anos. Qual é a idade de Bia?', a: '12',
      wrong: [['16', '16 é a terça parte de 48, mas as idades são b e 3b, ou seja, 4 partes.'], ['36', '36 é a idade de Ana.'], ['24', 'Dividir por 2 supõe idades iguais.'], ['8', '8 + 24 = 32, não 48.']],
      steps: ['b + 3b = 48.', '4b = 48 → b = 12.']},
    {lesson: 'eq', skill: 'equacao-fracao', kind: 'direct', q: 'Resolva x/4 + 3 = 5.', a: 'x = 8',
      wrong: [['x = 2', '2 é o valor de x/4.'], ['x = 32', 'x/4 = 2, não 8.'], ['x = 1/2', 'x/4 = 2 → x = 2 × 4.'], ['x = 5', '5/4 + 3 = 4,25.']],
      steps: ['x/4 = 2.', 'x = 8.']},
  ],
  review: 'questões 1 e 5 → seção 2.1; questão 2 → seção 2.3 e o exemplo 3; questão 3 → seção 2.4; questão 4 → seção 2.2.',
};
