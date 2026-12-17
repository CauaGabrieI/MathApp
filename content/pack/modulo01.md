
# 1. Objetivos, pré-requisitos e por que este módulo importa

**Ao terminar este módulo, você vai conseguir:**

- ler, escrever e decompor números naturais, entendendo o valor de cada algarismo pela posição;
- fazer adição, subtração, multiplicação e divisão no papel e de cabeça, e conferir o resultado;
- usar as propriedades das operações (comutativa, associativa, distributiva e elemento neutro) para calcular mais rápido;
- resolver expressões numéricas na ordem certa, com parênteses, colchetes e chaves;
- ler um problema, escolher a operação e interpretar o resultado (inclusive o resto de uma divisão).

**Pré-requisitos.** Saber contar e reconhecer os algarismos de 0 a 9. A tabuada ajuda muito; se você ainda não a sabe de cor, estude este módulo com ela ao lado e use os atalhos da seção 5.

**Por que importa.**

- **Escola:** é a base de toda a Matemática; quem erra a ordem das operações erra contas em todos os módulos seguintes.
- **ENEM:** quase toda questão termina numa conta com naturais (custos, quantidades, tabelas). Errar a conta é perder um ponto que você já tinha raciocinado.
- **Vestibular:** aparece dentro de questões maiores, e o tempo de prova exige conta rápida e certa.
- **Concurso:** as bancas cobram diretamente expressões numéricas, divisão com resto e problemas com as quatro operações.
- **Faculdade:** planilhas, calculadoras e linguagens de programação seguem exatamente a mesma ordem das operações.

# 2. Teoria

## 2.1 Números naturais

**Intuição.** São os números que usamos para contar: nenhum, um, dois, três…

**Definição.** O conjunto dos números naturais é

$$\mathbb{N} = \{0, 1, 2, 3, 4, \dots\}$$

As reticências (…) dizem que a lista não acaba: depois de qualquer natural sempre existe outro. O número que vem logo depois é o **sucessor** ($n + 1$); o que vem logo antes é o **antecessor** ($n - 1$). O zero não tem antecessor natural.

## 2.2 Sistema de numeração decimal

**Intuição.** Contamos agrupando de 10 em 10: dez unidades formam uma dezena, dez dezenas formam uma centena, e assim por diante. Por isso usamos só dez símbolos (os **algarismos** 0, 1, 2, …, 9) e a **posição** de cada algarismo diz quanto ele vale.

- **Valor absoluto** de um algarismo: o próprio algarismo.
- **Valor relativo** (ou posicional): quanto ele vale na posição em que está.

No número 4 725, o algarismo 7 tem valor absoluto 7 e valor relativo 700, porque está na casa das centenas.

**Decomposição.** Escrever o número como soma dos valores relativos:

$$4\,725 = 4 \times 1\,000 + 7 \times 100 + 2 \times 10 + 5$$

**Por que funciona.** Cada casa vale 10 vezes a casa da direita, porque cada novo grupo é formado por 10 grupos do tamanho anterior. As casas se organizam em **ordens** (unidades, dezenas, centenas…) e, de três em três, em **classes** (unidades simples, milhares, milhões…). É por isso que escrevemos 2 345 678 com espaços de três em três e lemos "dois milhões, trezentos e quarenta e cinco mil, seiscentos e setenta e oito".

O zero é essencial: em 3 050 ele marca que não há centenas nem unidades. Sem ele, 3 050 e 35 seriam escritos igual.

## 2.3 Adição

**Intuição.** Juntar ou acrescentar quantidades.

**Nomes.** Em $a + b = c$, $a$ e $b$ são as **parcelas** e $c$ é a **soma** (ou total).

**Como fazer no papel.** Alinhe os números pela **direita** (unidade embaixo de unidade) e some casa por casa, da direita para a esquerda. Quando uma casa passa de 9, as 10 unidades daquela casa viram 1 da casa seguinte: é o famoso "vai um".

**Propriedades.**

$$a + b = b + a \qquad \text{(comutativa: a ordem das parcelas não muda a soma)}$$

$$(a + b) + c = a + (b + c) \qquad \text{(associativa: posso agrupar como quiser)}$$

$$a + 0 = a \qquad \text{(o zero é o elemento neutro)}$$

**Por que valem.** Juntar 3 bolinhas com 5 dá o mesmo que juntar 5 com 3: a quantidade final não depende da ordem em que as coisas foram juntadas.

## 2.4 Subtração

**Intuição.** Três ideias diferentes levam à mesma conta: **tirar** (tinha 10, gastei 3), **comparar** (quanto 10 tem a mais que 3) e **completar** (quanto falta de 3 para chegar a 10).

**Nomes.** Em $a - b = c$: $a$ é o **minuendo**, $b$ o **subtraendo** e $c$ a **diferença** (ou resto).

**Definição pela adição.** A subtração é a operação inversa da adição:

$$a - b = c \iff c + b = a$$

O símbolo $\iff$ quer dizer "se, e somente se": as duas frases dizem a mesma coisa. É isso que permite **conferir** uma subtração somando.

**No papel.** Alinhe pela direita. Se um algarismo de cima for menor que o de baixo, "empreste" 1 da casa da esquerda: ele vale 10 na casa atual.

**Cuidado.** A subtração **não** é comutativa ($10 - 3 \neq 3 - 10$) nem associativa: $(20 - 5) - 3 = 12$, mas $20 - (5 - 3) = 18$. Nos naturais, $a - b$ só existe se $a \geq b$; os negativos aparecem no Módulo 4.

## 2.5 Multiplicação

**Intuição.** Somar parcelas iguais: $4 \times 3 = 3 + 3 + 3 + 3 = 12$.

**Figura a imaginar:** um retângulo de bolinhas com 4 linhas e 3 colunas. Contar por linhas dá $4 \times 3$; contar por colunas dá $3 \times 4$. São as mesmas 12 bolinhas.

**Nomes.** Em $a \times b = c$, $a$ e $b$ são os **fatores** e $c$ é o **produto**. Também escrevemos $a \cdot b$.

**Propriedades.**

$$a \times b = b \times a \qquad \text{(comutativa)}$$

$$(a \times b) \times c = a \times (b \times c) \qquad \text{(associativa)}$$

$$a \times 1 = a \qquad \text{(o 1 é o elemento neutro)} \qquad a \times 0 = 0$$

$$a \times (b + c) = a \times b + a \times c \qquad \text{(distributiva)}$$

**Por que vale a distributiva.** Imagine um retângulo de 23 por 14 dividido em dois: um de 23 por 10 e outro de 23 por 4. A área total é a soma das duas partes:

$$23 \times 14 = 23 \times 10 + 23 \times 4 = 230 + 92 = 322$$

É exatamente isso que o algoritmo da multiplicação faz quando você multiplica "pelo 4" e depois "pelo 1 deslocado uma casa".

## 2.6 Divisão

**Intuição.** Duas ideias: **repartir** igualmente (12 balas para 3 crianças) e **medir** quantas vezes cabe (quantos grupos de 3 cabem em 12).

**Nomes.** Dividendo $D$, divisor $d$, quociente $q$ e resto $r$.

**Relação fundamental da divisão.**

$$D = d \times q + r, \qquad 0 \leq r < d$$

O resto é sempre **menor que o divisor**: se sobrasse $d$ ou mais, caberia mais um grupo. Quando $r = 0$, a divisão é **exata** e dizemos que $d$ divide $D$.

**Por que não existe divisão por zero.** Dividir 5 por 0 seria achar um número $q$ com $0 \times q = 5$; isso é impossível, porque qualquer número vezes zero dá zero. Já $0 \div 5 = 0$ existe e vale zero (repartir nada entre 5 pessoas).

**Cuidado.** A divisão não é comutativa ($12 \div 3 \neq 3 \div 12$) nem associativa: $(24 \div 4) \div 2 = 3$, mas $24 \div (4 \div 2) = 12$.

## 2.7 Expressões numéricas e ordem das operações

Uma **expressão numérica** junta várias operações. Para que todo mundo chegue ao mesmo resultado, existe uma ordem combinada:

1. **Sinais de associação**, de dentro para fora: primeiro parênteses ( ), depois colchetes [ ], depois chaves { }.
2. **Potências e raízes** (se aparecerem; você as estuda no Módulo 5). Por enquanto basta saber que $2^3 = 2 \times 2 \times 2 = 8$.
3. **Multiplicações e divisões**, na ordem em que aparecem, da esquerda para a direita.
4. **Adições e subtrações**, na ordem em que aparecem, da esquerda para a direita.

**Por que a multiplicação vem antes da adição.** Em "3 reais mais 2 pacotes de 4 reais", a conta é $3 + 2 \times 4$: os pacotes precisam ser contados primeiro ($2 \times 4 = 8$), e só depois somados aos 3 reais. A convenção escreve isso sem precisar de parênteses: $3 + 2 \times 4 = 11$.

**Por que "da esquerda para a direita" importa.** Subtração e divisão não são associativas. Em $20 - 5 - 3$, quem desconta o 5 e depois o 3 fica com 12; mudar o agrupamento muda o resultado. Multiplicação e divisão têm a **mesma** prioridade, assim como adição e subtração: nenhuma vem sempre antes da outra; vale a que aparecer primeiro.

# 3. Exemplos resolvidos

**Exemplo 1 (valor posicional).** No número 30 508, qual é o valor relativo do algarismo 5? Decomponha o número.

1. Da direita para a esquerda, as casas são: unidade (8), dezena (0), centena (5), unidade de milhar (0) e dezena de milhar (3).
2. O 5 está na casa das centenas, então vale $5 \times 100 = 500$.
3. Decomposição: $30\,508 = 3 \times 10\,000 + 5 \times 100 + 8$.

**Resposta:** o 5 vale 500. Os zeros mostram que não há unidades de milhar nem dezenas.

**Exemplo 2 (adição com "vai um" e conferência).** Calcule $1\,248 + 3\,976$.

1. Unidades: $8 + 6 = 14$. Escreva 4 e "vai 1" dezena.
2. Dezenas: $4 + 7 + 1 = 12$. Escreva 2 e "vai 1" centena.
3. Centenas: $2 + 9 + 1 = 12$. Escreva 2 e "vai 1" milhar.
4. Milhares: $1 + 3 + 1 = 5$.
5. Resultado: 5 224.
6. Conferência pela operação inversa: $5\,224 - 3\,976 = 1\,248$. Confere.
7. Estimativa: $1\,200 + 4\,000 = 5\,200$, perto de 5 224. O tamanho está certo.

**Resposta:** 5 224.

**Exemplo 3 (multiplicação pela distributiva).** Calcule $47 \times 36$.

1. Separe o 36 em $30 + 6$.
2. $47 \times 30 = 47 \times 3 \times 10 = 141 \times 10 = 1\,410$.
3. $47 \times 6 = 282$.
4. Some: $1\,410 + 282 = 1\,692$.
5. Estimativa: $50 \times 36 = 1\,800$, um pouco acima, como esperado, porque arredondamos 47 para cima.

**Resposta:** 1 692.

**Exemplo 4 (divisão com resto e interpretação).** Uma fábrica precisa guardar 1 035 garrafas em caixas de 7. Quantas caixas cheias saem? Quantas caixas são necessárias para guardar todas?

1. Divida: quantas vezes o 7 cabe em 10 (as primeiras centenas)? 1 vez, sobra 3. Baixe o 3: 33.
2. O 7 cabe 4 vezes em 33 ($28$), sobra 5. Baixe o 5: 55.
3. O 7 cabe 7 vezes em 55 ($49$), sobra 6.
4. Quociente 147 e resto 6. Confira com a relação fundamental: $7 \times 147 + 6 = 1\,029 + 6 = 1\,035$. Confere, e $6 < 7$.
5. Interpretação: 147 caixas ficam cheias e sobram 6 garrafas. Para guardar **todas**, é preciso mais uma caixa.

**Resposta:** 147 caixas cheias; são necessárias 148 caixas.

**Exemplo 5 (expressão com parênteses e colchetes).** Calcule $50 - [3 \times (8 - 2) + 12 \div 4]$.

1. Parênteses: $8 - 2 = 6$. Fica $50 - [3 \times 6 + 12 \div 4]$.
2. Dentro dos colchetes, primeiro multiplicação e divisão: $3 \times 6 = 18$ e $12 \div 4 = 3$. Fica $50 - [18 + 3]$.
3. Termine os colchetes: $18 + 3 = 21$.
4. Por fim: $50 - 21 = 29$.

**Resposta:** 29.

# 4. Erros comuns

| Erro | Exemplo errado | Correção |
| --- | --- | --- |
| Fazer tudo da esquerda para a direita, sem prioridade | $3 + 2 \times 4 = 5 \times 4 = 20$ | Multiplicação primeiro: $3 + 8 = 11$ |
| Achar que a multiplicação sempre vem antes da divisão | $24 \div 4 \times 2 = 24 \div 8 = 3$ | Mesma prioridade, da esquerda para a direita: $6 \times 2 = 12$ |
| Achar que a adição sempre vem antes da subtração | $10 - 3 + 2 = 10 - 5 = 5$ | Da esquerda para a direita: $7 + 2 = 9$ |
| Esquecer o zero no quociente | $618 \div 6 = 13$ | O 6 não cabe no 1 da dezena: escreva 0. $618 \div 6 = 103$ |
| Alinhar a conta armada pela esquerda | $352 + 41$ "dá" 762 | Alinhe pela direita: $352 + 41 = 393$ |
| Tirar parênteses sem resolver | $2 \times (3 + 4) = 2 \times 3 + 4 = 10$ | Resolva o parêntese ou distribua para os dois: $2 \times 7 = 14$ |
| Confundir $0 \div 5$ com $5 \div 0$ | "$0 \div 5$ não existe" | $0 \div 5 = 0$; o que não existe é $5 \div 0$ |
| Ignorar o resto num problema | 250 alunos em vans de 15: "16 vans" | Sobram 10 alunos: são necessárias 17 vans |

# 5. Atalho: calcular de cabeça com a distributiva

**O atalho.** Troque um fator "feio" por um número redondo e corrija a diferença.

- **Vezes 9:** $n \times 9 = n \times 10 - n$. Exemplo: $37 \times 9 = 370 - 37 = 333$.
- **Vezes 99:** $n \times 99 = n \times 100 - n$. Exemplo: $48 \times 99 = 4\,800 - 48 = 4\,752$.
- **Vezes 11:** $n \times 11 = n \times 10 + n$. Exemplo: $26 \times 11 = 260 + 26 = 286$.
- **Vezes 5:** $n \times 5 = n \times 10 \div 2$. Exemplo: $68 \times 5 = 680 \div 2 = 340$.
- **Compensação na soma:** $398 + 245 = 400 + 245 - 2 = 643$.

**Por que funciona.** É a propriedade distributiva: $n \times 9 = n \times (10 - 1) = n \times 10 - n \times 1$. Multiplicar por 10 é fácil (acrescenta um zero), e subtrair $n$ corrige o excesso. No "vezes 5", usamos $5 = 10 \div 2$.

**Quando não usar.**

- Quando o fator não está perto de um número redondo (por exemplo, $\times 7$ ou $\times 6$): a correção dá mais trabalho que a conta direta.
- Dentro de uma expressão, não troque números "de cabeça" sem anotar a correção: é fácil esquecer de devolver os 2 que você arredondou.
- O atalho substitui a conta, não a conferência: faça sempre a estimativa para ver se o tamanho do resultado faz sentido.

# 6. Aplicação no mundo real: a compra do mês

Uma família vai ao mercado com R$ 200 e compra 3 pacotes de arroz a R$ 24 cada, 5 kg de feijão a R$ 8 o quilo e 2 garrafas de óleo a R$ 9 cada. Quanto gasta e quanto sobra de troco?

$$\text{Total} = 3 \times 24 + 5 \times 8 + 2 \times 9 = 72 + 40 + 18 = 130$$

$$\text{Troco} = 200 - 130 = 70$$

A família gasta R$ 130 e recebe R$ 70 de troco. Repare que a expressão foi escrita **sem parênteses**: a regra "multiplicação antes da adição" já garante que cada produto (quantidade vezes preço) seja calculado primeiro. Uma planilha faz o mesmo: a fórmula `=3*24+5*8+2*9` devolve 130. Se o troco fosse calculado numa única fórmula, aí sim seriam necessários parênteses: `=200-(3*24+5*8+2*9)`.

# 7. Exercícios

## Fáceis

1. Qual é o valor relativo do algarismo 7 no número 47 382?
2. Decomponha o número 60 309 em unidades, dezenas, centenas…
3. Calcule $2\,387 + 1\,456$.
4. Calcule $5\,002 - 1\,375$.
5. Calcule $64 \times 7$.
6. Calcule $936 \div 8$.
7. Calcule $18 + 6 \times 3$.
8. Qual é o sucessor de 9 999? E o antecessor de 10 000?

## Médios

9. Calcule $125 \times 48$.
10. Divida 4 573 por 12 e dê o quociente e o resto.
11. Calcule $60 \div 5 \times 3 - 4 \times 2$.
12. Calcule $3 \times [20 - (4 + 2) \times 3]$.
13. Um auditório tem 18 fileiras de 24 cadeiras. Entraram 380 pessoas. Quantas cadeiras ficaram vazias?
14. Uma escola vai levar 250 alunos em vans de 15 lugares. Quantas vans são necessárias?
15. Calcule de cabeça $99 \times 23$, usando o atalho da seção 5.

## Difíceis

16. Calcule $\{100 - [5 \times (12 - 4 \div 2) - 18]\} \div 4$.
17. Coloque um par de parênteses em $8 + 4 \times 6 - 2$ para que o resultado seja 70.
18. Numa divisão, o divisor é 13, o quociente é 27 e o resto é o maior possível. Qual é o dividendo?
19. Uma papelaria vende caneta a R$ 3 e caderno a R$ 14. Pedro comprou 4 cadernos e algumas canetas e gastou R$ 74. Quantas canetas ele comprou?
20. Calcule a soma $1 + 2 + 3 + \dots + 100$ sem somar um por um.

# 8. Questões no estilo de provas

Questões originais, escritas para este pack no estilo de cada tipo de prova.

**Questão 1 (estilo ENEM).** Uma escola vai levar 152 pessoas a uma excursão. A empresa A aluga ônibus de 40 lugares por R$ 1 800 cada; a empresa B aluga micro-ônibus de 28 lugares por R$ 1 350 cada. Todos precisam ir sentados e a escola contrata uma só empresa. A opção mais barata e o seu custo são:

- (A) empresa A, R$ 6 840
- (B) empresa A, R$ 7 200
- (C) empresa B, R$ 7 330
- (D) empresa B, R$ 8 100
- (E) empresa A, R$ 5 400

**Questão 2 (estilo vestibular).** O valor de $2 \times \{30 - [4 + 3 \times (10 - 6)] \div 2\}$ é:

- (A) 14
- (B) 32
- (C) 44
- (D) 52
- (E) 88

**Questão 3 (estilo concurso).** Em uma divisão de números naturais, o divisor é 9, o quociente é igual ao divisor e o resto é o maior possível. O dividendo é:

- (A) 81
- (B) 85
- (C) 88
- (D) 89
- (E) 90

**Questão 4 (estilo concurso).** O resultado de $999 \times 999 + 999$ é:

- (A) 998 001
- (B) 998 999
- (C) 999 000
- (D) 999 999
- (E) 1 000 000

**Questão 5 (estilo faculdade).** Numa planilha, a fórmula `=20-8/4*2+3` segue a mesma ordem de operações da Matemática (`*` é multiplicação e `/` é divisão). Ela devolve:

- (A) 9
- (B) 13
- (C) 19
- (D) 22
- (E) 27

# 9. Gabarito comentado

## Exercícios

1. **7 000.** O 7 está na casa das unidades de milhar: $7 \times 1\,000$.
2. $60\,309 = 6 \times 10\,000 + 3 \times 100 + 9$. Os zeros indicam que não há unidades de milhar nem dezenas.
3. **3 843.** Unidades $7 + 6 = 13$ (vai 1); dezenas $8 + 5 + 1 = 14$ (vai 1); centenas $3 + 4 + 1 = 8$; milhares $2 + 1 = 3$. Conferência: $3\,843 - 1\,456 = 2\,387$.
4. **3 627.** Como há zeros no minuendo, empreste em cadeia: $5\,002 = 4\,000 + 990 + 12$, ou seja, 4 milhares, 9 centenas, 9 dezenas e 12 unidades. Então: $12 - 5 = 7$; $9 - 7 = 2$; $9 - 3 = 6$; $4 - 1 = 3$. Conferência: $3\,627 + 1\,375 = 5\,002$.
5. **448.** $60 \times 7 = 420$ e $4 \times 7 = 28$; $420 + 28 = 448$.
6. **117.** O 8 cabe 1 vez em 9 (sobra 1); 13 dá 1 (sobra 5); 56 dá 7 (sobra 0). Conferência: $8 \times 117 = 936$.
7. **36.** Primeiro a multiplicação: $6 \times 3 = 18$; depois $18 + 18 = 36$. Quem faz da esquerda para a direita chega a 72, errado.
8. **10 000 e 9 999.** Sucessor é $n + 1$: $9\,999 + 1 = 10\,000$. Antecessor é $n - 1$: $10\,000 - 1 = 9\,999$.
9. **6 000.** Separe $48 = 8 \times 6$: $125 \times 8 = 1\,000$ e $1\,000 \times 6 = 6\,000$ (associativa).
10. **Quociente 381, resto 1.** $12 \times 381 = 4\,572$ e $4\,573 - 4\,572 = 1$, com $1 < 12$.
11. **28.** Multiplicações e divisões da esquerda para a direita: $60 \div 5 = 12$; $12 \times 3 = 36$; $4 \times 2 = 8$. Depois: $36 - 8 = 28$.
12. **6.** Parênteses: $4 + 2 = 6$. Colchetes: $6 \times 3 = 18$ e $20 - 18 = 2$. Fora: $3 \times 2 = 6$.
13. **52.** Total de cadeiras: $18 \times 24 = 432$. Vazias: $432 - 380 = 52$.
14. **17 vans.** $250 \div 15$ dá quociente 16 e resto 10 ($15 \times 16 = 240$). Os 10 alunos que sobram precisam de mais uma van.
15. **2 277.** $99 \times 23 = 100 \times 23 - 23 = 2\,300 - 23 = 2\,277$.
16. **17.** Parênteses: primeiro a divisão, $4 \div 2 = 2$, depois $12 - 2 = 10$. Colchetes: $5 \times 10 = 50$ e $50 - 18 = 32$. Chaves: $100 - 32 = 68$. Por fim: $68 \div 4 = 17$.
17. $(8 + 4) \times 6 - 2 = 12 \times 6 - 2 = 72 - 2 = 70$. As outras posições não servem: $8 + 4 \times (6 - 2) = 24$ e $(8 + 4) \times (6 - 2) = 48$ (este usa dois pares).
18. **363.** O resto tem de ser menor que 13, então o maior possível é 12. Dividendo: $13 \times 27 + 12 = 351 + 12 = 363$.
19. **6 canetas.** Cadernos: $4 \times 14 = 56$. Sobra para canetas: $74 - 56 = 18$. Canetas: $18 \div 3 = 6$. Conferência: $56 + 6 \times 3 = 74$.
20. **5 050.** Junte o primeiro com o último, o segundo com o penúltimo e assim por diante: $1 + 100 = 101$, $2 + 99 = 101$, … São 50 pares, cada um somando 101: $50 \times 101 = 5\,050$.

## Questões no estilo de provas

1. **(B).** Empresa A: $152 \div 40$ dá 3 e resto 32, então são 4 ônibus: $4 \times 1\,800 = 7\,200$. Empresa B: $152 \div 28$ dá 5 e resto 12, então são 6 micro-ônibus: $6 \times 1\,350 = 8\,100$. A é mais barata. (A) e (C) usam "pedaços" de ônibus ($3{,}8$ e cerca de $5{,}4$ veículos); (E) ignora o resto e deixa 32 pessoas sem lugar; (D) é o custo da empresa B, que é a mais cara.
2. **(C).** Parênteses: $10 - 6 = 4$. Colchetes: $3 \times 4 = 12$ e $4 + 12 = 16$. Chaves: primeiro a divisão, $16 \div 2 = 8$; depois $30 - 8 = 22$. Fora: $2 \times 22 = 44$. (A) faz $30 - 16$ antes de dividir ($14 \div 2 = 7$, $2 \times 7 = 14$). (B) faz o colchete da esquerda para a direita ($7 \times 4 = 28$).
3. **(D).** O quociente é 9 e o maior resto possível é 8 (menor que o divisor 9). $D = 9 \times 9 + 8 = 89$. (A) esquece o resto; (E) usa resto 9, que não pode ser igual ao divisor.
4. **(C).** Coloque o 999 em evidência (distributiva ao contrário): $999 \times 999 + 999 \times 1 = 999 \times (999 + 1) = 999 \times 1\,000 = 999\,000$. (A) é só $999 \times 999 = 998\,001$, esquecendo de somar 999.
5. **(C).** Divisão e multiplicação da esquerda para a direita: $8 / 4 = 2$ e $2 * 2 = 4$. Depois: $20 - 4 + 3 = 19$. (A) faz tudo da esquerda para a direita; (B) soma $4 + 3$ antes de subtrair; (D) multiplica $4 \times 2$ antes de dividir ($8 / 8 = 1$, $20 - 1 + 3 = 22$); (E) trata o sinal de menos como mais ($20 + 4 + 3$).

# 10. Resumo do módulo

- $\mathbb{N} = \{0, 1, 2, 3, \dots\}$. Sucessor $n + 1$; antecessor $n - 1$ (o zero não tem).
- **Valor relativo** depende da casa: cada casa vale 10 vezes a da direita. $4\,725 = 4 \times 1\,000 + 7 \times 100 + 2 \times 10 + 5$.
- **Conta armada:** alinhe pela direita; "vai um" na soma, "empresta um" na subtração.
- **Propriedades:** comutativa ($a + b = b + a$ e $a \times b = b \times a$), associativa ($(a + b) + c = a + (b + c)$ e $(a \times b) \times c = a \times (b \times c)$), elementos neutros ($a + 0 = a$ e $a \times 1 = a$), $a \times 0 = 0$ e distributiva ($a \times (b + c) = a \times b + a \times c$).
- Subtração e divisão **não** são comutativas nem associativas.
- **Inversas:** $a - b = c \iff c + b = a$. Use a inversa para conferir.
- **Divisão:** $D = d \times q + r$, com $0 \leq r < d$. Não existe divisão por zero; $0 \div d = 0$.
- **Ordem das operações:** ( ) → [ ] → { }, de dentro para fora; potências e raízes; × e ÷ da esquerda para a direita; + e − da esquerda para a direita.
- **Atalhos:** $n \times 9 = n \times 10 - n$; $n \times 11 = n \times 10 + n$; $n \times 5 = n \times 10 \div 2$.
- **Problemas:** quando o resto significa "algo que sobrou sem lugar", o resultado é o quociente mais 1.
- **Sempre confira:** estimativa (o tamanho faz sentido?) e operação inversa.

# 11. Flashcards

| Frente | Verso |
| --- | --- |
| Qual a diferença entre valor absoluto e valor relativo? | Absoluto é o próprio algarismo; relativo é quanto ele vale pela posição. Em 352, o 5 vale 50. |
| Qual é a ordem das operações? | ( ), [ ], { } de dentro para fora; potências e raízes; × e ÷ da esquerda para a direita; + e − da esquerda para a direita. |
| Quanto é $24 \div 4 \times 2$? | 12. × e ÷ têm a mesma prioridade: faça da esquerda para a direita ($6 \times 2$). |
| Como conferir $a - b = c$? | Some: $c + b$ tem de dar $a$. |
| Qual é a relação fundamental da divisão? | $D = d \times q + r$, com $0 \leq r < d$. |
| Por que não existe $5 \div 0$? | Nenhum número vezes zero dá 5. Já $0 \div 5 = 0$. |
| O que diz a propriedade distributiva? | $a \times (b + c) = a \times b + a \times c$. |
| Qual é o elemento neutro da adição? E da multiplicação? | Zero na adição ($a + 0 = a$); um na multiplicação ($a \times 1 = a$). |
| Como calcular $37 \times 9$ de cabeça? | $37 \times 10 - 37 = 370 - 37 = 333$. |
| 250 alunos, vans de 15 lugares: quantas vans? | $250 \div 15$ = 16, resto 10. Os 10 que sobram precisam de mais uma: 17 vans. |

# 12. Miniteste

1. Quanto é $7 + 3 \times 5$?
    - (A) 50
    - (B) 22
    - (C) 25
    - (D) 15
    - (E) 35
2. Quanto é $36 \div 6 \times 2$?
    - (A) 3
    - (B) 12
    - (C) 72
    - (D) 6
    - (E) 18
3. Qual é o valor relativo do algarismo 3 em 83 516?
    - (A) 3
    - (B) 30
    - (C) 300
    - (D) 3 000
    - (E) 30 000
4. Dividindo 503 por 5, o quociente e o resto são:
    - (A) 10 e 3
    - (B) 100 e 3
    - (C) 100 e 0
    - (D) 101 e 0
    - (E) 10 e 0
5. Quanto é $5 \times [12 - (6 - 2) \times 2]$?
    - (A) 20
    - (B) 40
    - (C) 60
    - (D) 0
    - (E) 80

**Respostas.**

1. **(B) 22.** Multiplicação primeiro: $3 \times 5 = 15$; $7 + 15 = 22$. (A) faz $10 \times 5$.
2. **(B) 12.** Da esquerda para a direita: $36 \div 6 = 6$; $6 \times 2 = 12$. (A) faz $6 \times 2$ primeiro e divide $36 \div 12$.
3. **(D) 3 000.** O 3 está na casa das unidades de milhar.
4. **(B) 100 e 3.** $5 \times 100 = 500$ e sobram 3; $3 < 5$. (A) esquece o zero do quociente.
5. **(A) 20.** Parênteses: $6 - 2 = 4$. Colchetes: $4 \times 2 = 8$ e $12 - 8 = 4$. Fora: $5 \times 4 = 20$. (E) faz o colchete da esquerda para a direita ($12 - 4 = 8$, $8 \times 2 = 16$, $5 \times 16 = 80$).

**Se errou:** questão 1, 2 ou 5 → reveja a seção 2.7 e o exemplo 5; questão 3 → seção 2.2; questão 4 → seção 2.6 e o exemplo 4.
