// Pack de Matemática · Módulo 7 · Medidas, conversões e estimativas
export default {
  number: 7, id: 'math.m05', title: 'Medidas, conversões e estimativas', level: 'Nível 1 · Base',
  lessons: {si: 'math.m05.t01', conv: 'math.m05.t02', litro: 'math.m05.t03', ang: 'math.m05.t04', est: 'math.m05.t05', sig: 'math.m05.t06', arred: 'math.m05.t07', dim: 'math.m24.t07'},

  objectives: `
**Ao terminar este módulo, você vai conseguir:**

- usar as unidades do Sistema Internacional (SI) e seus prefixos (quilo, mili, micro…);
- converter medidas de comprimento, massa, área, volume, capacidade e tempo, sem errar a potência de 10;
- relacionar litro, decímetro cúbico e metro cúbico;
- trabalhar com graus, minutos e segundos de ângulo;
- fazer estimativas de ordem de grandeza, arredondar corretamente e respeitar os algarismos significativos;
- conferir uma fórmula ou um resultado pela análise das unidades (análise dimensional).

**Pré-requisitos.** Módulo 3 (decimais) e módulo 5 (potências de 10 e notação científica).

**Por que importa.**

- **Escola:** conversões aparecem em geometria, física, química e biologia.
- **ENEM:** caixas-d'água em litros e m³, áreas em hectares, consumo em kWh, tempo em horas e minutos e escalas estão em quase todas as provas.
- **Vestibular:** conversões de área e volume (onde a potência de 10 se eleva ao quadrado ou ao cubo) derrubam muitos candidatos.
- **Concurso:** medidas agrárias, tempo e capacidade são clássicos.
- **Faculdade:** algarismos significativos, erro de medida e análise dimensional são a base de toda disciplina experimental.
`,

  theory: `
## 2.1 O Sistema Internacional e os prefixos

**Medir** é comparar uma grandeza com uma **unidade** padrão. O **Sistema Internacional (SI)** fixa as unidades básicas: metro (m) para comprimento, quilograma (kg) para massa, segundo (s) para tempo, além de ampere, kelvin, mol e candela.

Os **prefixos** multiplicam a unidade por potências de 10:

| Prefixo | Símbolo | Fator |
| --- | --- | --- |
| giga | G | 10⁹ |
| mega | M | 10⁶ |
| quilo | k | 10³ |
| hecto | h | 10² |
| deca | da | 10 |
| deci | d | 10⁻¹ |
| centi | c | 10⁻² |
| mili | m | 10⁻³ |
| micro | μ | 10⁻⁶ |
| nano | n | 10⁻⁹ |

Assim, 1 km = 10³ m, 1 mg = 10⁻³ g e 1 μm = 10⁻⁶ m.

## 2.2 Converter comprimento e massa

Na "escada" km, hm, dam, m, dm, cm, mm, cada degrau é um fator 10. Descer um degrau (para uma unidade menor) multiplica por 10; subir divide por 10.

- 3,2 km = 3 200 m (três degraus: × 1 000).
- 450 mm = 0,45 m (três degraus para cima: ÷ 1 000).

**Por que funciona.** Trocar 1 km por 1 000 m é trocar "uma coisa grande" por "mil coisas pequenas"; o número fica 1 000 vezes maior, porque a unidade ficou 1 000 vezes menor. A medida real não muda.

A massa segue a mesma escada (kg, hg, dag, g, dg, cg, mg). Além disso, 1 tonelada (t) = 1 000 kg.

## 2.3 Área e volume: a potência de 10 se eleva

**Área** é comprimento × comprimento. Se 1 m = 100 cm, então

$$
1\\text{ m}^2 = (100\\text{ cm})^2 = 10\\,000\\text{ cm}^2
$$

Na escada de áreas, cada degrau vale **100**. No volume (comprimento ao cubo), cada degrau vale **1 000**:

$$
1\\text{ m}^3 = (100\\text{ cm})^3 = 1\\,000\\,000\\text{ cm}^3
$$

**Medidas agrárias:** 1 hectare (ha) = 10 000 m² (um quadrado de 100 m de lado); 1 km² = 100 ha.

## 2.4 Capacidade: litro e metro cúbico

**Capacidade** é quanto cabe num recipiente. O litro é definido como o volume de um cubo de 1 dm de lado:

$$
1\\text{ L} = 1\\text{ dm}^3 \\qquad 1\\text{ mL} = 1\\text{ cm}^3 \\qquad 1\\text{ m}^3 = 1\\,000\\text{ L}
$$

**Por que 1 m³ = 1 000 L.** Um cubo de 1 m de lado tem 10 dm de lado, logo 10 × 10 × 10 = 1 000 cubinhos de 1 dm³, ou seja, 1 000 litros.

## 2.5 Tempo e ângulos: base 60

Tempo e ângulos não usam a base 10: 1 h = 60 min, 1 min = 60 s; 1° = 60′ (minutos de arco), 1′ = 60″ (segundos de arco).

- 2,5 h = 2 h 30 min (0,5 h = 30 min), e **não** 2 h 50 min.
- 1 h 45 min = 1,75 h (45/60 = 0,75).
- Somar 35°40′ + 20°35′ = 55°75′ = 56°15′.

## 2.6 Estimativa e ordem de grandeza

**Estimar** é obter um valor aproximado com contas simples, para prever ou conferir um resultado. A **ordem de grandeza** é a potência de 10 mais próxima do valor.

Exemplo: quantos batimentos o coração dá num dia? Cerca de 70 por minuto × 60 × 24 ≈ 70 × 1 440 ≈ 100 000 = 10⁵.

Para decidir a ordem de grandeza, escreva o número em notação científica, N × 10ⁿ: se N < 3,16 (≈ √10), a ordem é 10ⁿ; se N ≥ 3,16, a ordem é 10ⁿ⁺¹.

## 2.7 Algarismos significativos, arredondamento e erro

Os **algarismos significativos** são os dígitos confiáveis de uma medida mais o primeiro duvidoso. Zeros à esquerda **não** contam: 0,0045 tem 2 significativos. Zeros entre dígitos e à direita depois da vírgula contam: 2,050 tem 4.

- **Multiplicação e divisão:** o resultado fica com o menor número de significativos dos dados. 2,5 × 3,14 = 7,85 → 7,9 (2 significativos).
- **Soma e subtração:** o resultado fica com o menor número de **casas decimais**. 12,1 + 0,25 = 12,35 → 12,4.

**Arredondamento:** olhe o primeiro dígito a ser descartado; se for 5 ou mais, aumente o anterior em 1. 3,846 com 2 casas → 3,85.

**Erro de medida:** uma régua graduada em milímetros mede com incerteza de cerca de meio milímetro. **Erro relativo** = erro absoluto ÷ valor medido. Errar 1 cm em 2 m (0,5%) é muito melhor que errar 1 cm em 10 cm (10%).

## 2.8 Análise dimensional

Toda equação física precisa ter as **mesmas unidades** dos dois lados. Isso permite conferir fórmulas e conversões.

Exemplo: converter 72 km/h em m/s, multiplicando por "uns" escritos como frações de unidades equivalentes:

$$
72\\,\\frac{\\text{km}}{\\text{h}} \\cdot \\frac{1\\,000\\text{ m}}{1\\text{ km}} \\cdot \\frac{1\\text{ h}}{3\\,600\\text{ s}} = 20\\,\\frac{\\text{m}}{\\text{s}}
$$

As unidades km e h "se cancelam" como números. Por isso, de km/h para m/s basta dividir por 3,6.
`,

  examples: `
**Exemplo 1 (área).** Um terreno retangular mede 250 m por 80 m. Qual é a área em hectares?

1. Área: 250 × 80 = 20 000 m².
2. 1 ha = 10 000 m².
3. 20 000 ÷ 10 000 = 2 ha.

**Resposta:** 2 hectares.

**Exemplo 2 (capacidade).** Uma caixa-d'água tem forma de bloco com 1,2 m × 1 m × 0,8 m (medidas internas). Quantos litros ela comporta?

1. Volume: 1,2 × 1 × 0,8 = 0,96 m³.
2. 1 m³ = 1 000 L.
3. 0,96 × 1 000 = 960 L.

**Resposta:** 960 litros.

**Exemplo 3 (tempo).** Um filme começa às 19 h 45 min e dura 2,4 h. A que horas termina?

1. 0,4 h = 0,4 × 60 = 24 min, então 2,4 h = 2 h 24 min.
2. 19 h 45 min + 2 h 24 min = 21 h 69 min.
3. 69 min = 1 h 9 min, logo 22 h 9 min.

**Resposta:** 22 h 09 min.

**Exemplo 4 (estimativa).** Estime a ordem de grandeza do número de segundos em um ano.

1. 1 ano ≈ 365 × 24 × 3 600 s.
2. 365 × 24 = 8 760; 8 760 × 3 600 = 31 536 000 ≈ 3,15 × 10⁷.
3. Como 3,15 < 3,16, a ordem de grandeza é 10⁷.

**Resposta:** 10⁷ segundos.

**Exemplo 5 (dimensional).** Um carro a 90 km/h freia. Quantos metros ele percorre em 2 s, antes que o freio comece a agir?

1. 90 km/h ÷ 3,6 = 25 m/s.
2. Distância = velocidade × tempo = 25 × 2 = 50 m.
3. Conferência de unidades: (m/s) × s = m.

**Resposta:** 50 metros.
`,

  mistakes: `
| Erro | Exemplo errado | Correção |
| --- | --- | --- |
| Usar fator 10 em área | 1 m² = 100 cm² | 1 m² = 100 × 100 = 10 000 cm² |
| Usar fator 10 ou 100 em volume | 1 m³ = 100 dm³ | 1 m³ = 10 × 10 × 10 = 1 000 dm³ = 1 000 L |
| Ler horas decimais como minutos | 2,5 h = 2 h 50 min | 0,5 h = 30 min: 2 h 30 min |
| Multiplicar quando deveria dividir | 450 mm = 450 000 m | Unidade maior → número menor: 0,45 m |
| Contar zeros à esquerda como significativos | 0,0045 tem 4 significativos | Tem 2 (o 4 e o 5) |
| Dar resultado com precisão falsa | 2,5 × 3,14 = 7,85 | O dado menos preciso tem 2 significativos: 7,9 |
| Converter km/h para m/s multiplicando por 3,6 | 72 km/h = 259,2 m/s | Divida: 72 ÷ 3,6 = 20 m/s |
| Esquecer que 1 h = 3 600 s | 2 h = 120 s | 2 h = 120 min = 7 200 s |
`,

  shortcut: `
**O atalho ("multiplicar por um").** Para qualquer conversão, multiplique por frações que valem 1, como (1 000 m)/(1 km) ou (1 h)/(60 min), arrumadas de modo que a unidade indesejada se cancele.

Exemplo: 5 L/min em m³/h:

5 L/min × (60 min / 1 h) × (1 m³ / 1 000 L) = 0,3 m³/h.

**Por que funciona.** Cada fração tem numerador e denominador iguais (1 000 m e 1 km são a mesma coisa), então vale 1, e multiplicar por 1 não muda a quantidade, só a forma de escrevê-la. As unidades se cancelam como fatores comuns.

**Quando não usar.**

- Em escalas de **temperatura** (°C, °F, K), a conversão tem soma: K = °C + 273. Não é só multiplicar.
- Em conversões simples e diretas (3 km em metros), a escada de prefixos é mais rápida.
- Em unidades logarítmicas (decibéis, escala Richter), a relação não é proporcional.
`,

  application: `
**Conta de água.** Uma torneira pingando perde 1 gota por segundo. Cada gota tem cerca de 0,05 mL. Quanto se perde em um mês de 30 dias?

$$
30 \\cdot 24 \\cdot 3\\,600 = 2\\,592\\,000\\text{ gotas} \\qquad 2\\,592\\,000 \\cdot 0{,}05\\text{ mL} = 129\\,600\\text{ mL} \\approx 130\\text{ L}
$$

Cerca de 130 litros, ou 0,13 m³. Se a companhia cobra R$ 6,00 por m³, o desperdício custa uns 78 centavos por mês na conta, mas 130 litros encheriam quase 9 baldes de 15 L. A conta usa três ideias deste módulo: conversão de tempo (dias → segundos), de capacidade (mL → L → m³) e estimativa (o volume de uma gota é aproximado, por isso a resposta é arredondada).
`,

  exercises: [
    {level: 'easy', lesson: 'conv', skill: 'converter-comprimento', kind: 'direct',
      q: 'Quantos metros há em 3,2 km?', a: '3 200 m',
      wrong: [['320 m', '1 km = 1 000 m, não 100 m.'], ['0,0032 m', 'Ao passar para uma unidade menor, o número aumenta.'], ['32 m', 'Faltam dois zeros: 3,2 × 1 000.']],
      steps: ['1 km = 1 000 m.', '3,2 × 1 000 = 3 200 m.']},
    {level: 'easy', lesson: 'conv', skill: 'converter-massa', kind: 'direct',
      q: 'Um remédio tem 500 mg de princípio ativo. Quanto é isso em gramas?', a: '0,5 g',
      wrong: [['5 g', '1 g = 1 000 mg: 500 ÷ 1 000 = 0,5.'], ['50 g', 'Mili é 10⁻³, não 10⁻¹.'], ['500 000 g', 'Ao passar para uma unidade maior, o número diminui.']],
      steps: ['1 g = 1 000 mg.', '500 ÷ 1 000 = 0,5 g.']},
    {level: 'easy', lesson: 'si', skill: 'prefixos-si', kind: 'concept',
      q: 'O prefixo "micro" (μ) corresponde a qual fator?', a: '10⁻⁶',
      wrong: [['10⁻³', '10⁻³ é mili.'], ['10⁻⁹', '10⁻⁹ é nano.'], ['10⁶', '10⁶ é mega.']],
      steps: ['Micro = um milionésimo.', '1 μm = 10⁻⁶ m.']},
    {level: 'easy', lesson: 'litro', skill: 'litro-m3', kind: 'direct',
      q: 'Quantos litros cabem em 2,5 m³?', a: '2 500 L',
      wrong: [['250 L', '1 m³ = 1 000 L, não 100 L.'], ['25 L', 'Faltam dois zeros: 2,5 × 1 000.'], ['2 500 000 L', '1 m³ = 1 000 000 cm³ = 1 000 000 mL, mas são 1 000 L.']],
      steps: ['1 m³ = 1 000 L.', '2,5 × 1 000 = 2 500 L.']},
    {level: 'easy', lesson: 'conv', skill: 'converter-tempo', kind: 'direct',
      q: 'Quanto é 2,5 h em horas e minutos?', a: '2 h 30 min',
      wrong: [['2 h 50 min', 'A hora tem 60 minutos: 0,5 h = 30 min.'], ['2 h 05 min', '0,5 h é meia hora, não 5 minutos.'], ['2 h 25 min', '0,5 × 60 = 30.']],
      steps: ['0,5 h = 0,5 × 60 = 30 min.', '2,5 h = 2 h 30 min.']},
    {level: 'easy', lesson: 'arred', skill: 'arredondamento', kind: 'direct',
      q: 'Arredonde 3,846 para duas casas decimais.', a: '3,85',
      wrong: [['3,84', 'O dígito descartado é 6 (≥ 5): aumente o anterior.'], ['3,8', 'Pede-se duas casas, não uma.'], ['3,9', 'Isso é o arredondamento para uma casa.']],
      steps: ['O primeiro dígito descartado é 6.', '6 ≥ 5: 3,84 vira 3,85.']},
    {level: 'easy', lesson: 'ang', skill: 'graus-minutos', kind: 'direct',
      q: 'Quanto é 35°40′ + 20°35′?', a: '56°15′',
      wrong: [['55°75′', '75′ passa de 60′: 75′ = 1°15′.'], ['55°15′', 'Os 60′ que sobraram viram 1° a mais.'], ['56°75′', '75′ deve ser convertido em 1°15′.']],
      steps: ['35° + 20° = 55°; 40′ + 35′ = 75′.', '75′ = 1°15′, então 56°15′.']},
    {level: 'easy', lesson: 'sig', skill: 'algarismos-significativos', kind: 'concept',
      q: 'Quantos algarismos significativos tem a medida 0,0045 m?', a: '2',
      wrong: [['4', 'Os zeros à esquerda só marcam a posição da vírgula.'], ['5', 'Zeros à esquerda não são significativos.'], ['3', 'Só o 4 e o 5 são significativos.']],
      steps: ['Zeros à esquerda não contam.', 'Sobram 4 e 5: 2 significativos.']},
    {level: 'medium', lesson: 'conv', skill: 'converter-area', kind: 'context',
      q: 'Um terreno retangular mede 250 m por 80 m. Qual é a área em hectares?', a: '2 ha',
      wrong: [['20 ha', '1 ha = 10 000 m², não 1 000 m².'], ['200 ha', '20 000 m² ÷ 10 000 = 2.'], ['0,2 ha', 'Confira: 20 000 ÷ 10 000 = 2.']],
      steps: ['Área: 250 × 80 = 20 000 m².', '20 000 ÷ 10 000 = 2 ha.']},
    {level: 'medium', lesson: 'conv', skill: 'converter-area', kind: 'direct',
      q: 'Quantos cm² há em 1,5 m²?', a: '15 000 cm²',
      wrong: [['150 cm²', 'Em área cada degrau vale 100: 1 m² = 10 000 cm².'], ['1 500 cm²', 'De m² para cm² são dois degraus de 100.'], ['1 500 000 cm²', 'Esse fator (10⁶) é de volume, não de área.']],
      steps: ['1 m² = 100 cm × 100 cm = 10 000 cm².', '1,5 × 10 000 = 15 000 cm².']},
    {level: 'medium', lesson: 'litro', skill: 'volume-capacidade', kind: 'context',
      q: 'Uma caixa-d\'água tem medidas internas 1,2 m × 1 m × 0,8 m. Quantos litros comporta?', a: '960 L',
      wrong: [['96 L', '1 m³ = 1 000 L: 0,96 × 1 000.'], ['9 600 L', 'O volume é 0,96 m³, não 9,6 m³.'], ['3 L', 'Somar as medidas não dá o volume.']],
      steps: ['Volume: 1,2 × 1 × 0,8 = 0,96 m³.', '0,96 × 1 000 = 960 L.']},
    {level: 'medium', lesson: 'conv', skill: 'converter-tempo', kind: 'context',
      q: 'Um filme começa às 19 h 45 min e dura 2,4 h. A que horas termina?', a: '22 h 09 min',
      wrong: [['22 h 25 min', '0,4 h = 24 min, não 40 min.'], ['21 h 69 min', '69 min = 1 h 9 min.'], ['22 h 49 min', '0,4 h = 24 min: 19 h 45 + 2 h 24 = 22 h 09.']],
      steps: ['2,4 h = 2 h 24 min.', '19 h 45 min + 2 h 24 min = 21 h 69 min = 22 h 09 min.']},
    {level: 'medium', lesson: 'dim', skill: 'kmh-ms', kind: 'direct',
      q: 'Quanto é 72 km/h em m/s?', a: '20 m/s',
      wrong: [['259,2 m/s', 'De km/h para m/s divide-se por 3,6.'], ['7,2 m/s', 'Dividir por 10 não converte a unidade.'], ['1,2 m/s', 'Isso é 72 ÷ 60; 1 h tem 3 600 s.']],
      steps: ['72 × 1 000 m ÷ 3 600 s.', '72 ÷ 3,6 = 20 m/s.']},
    {level: 'medium', lesson: 'est', skill: 'ordem-grandeza', kind: 'interpretation',
      q: 'Qual é a ordem de grandeza do número de segundos em um ano?', a: '10⁷',
      wrong: [['10⁶', '365 × 24 × 3 600 ≈ 3,15 × 10⁷.'], ['10⁸', '3,15 < 3,16, então a ordem é 10⁷.'], ['10⁵', 'Isso é a ordem de grandeza dos segundos em um dia.']],
      steps: ['365 × 24 × 3 600 = 31 536 000 ≈ 3,15 × 10⁷.', '3,15 < 3,16: ordem 10⁷.']},
    {level: 'medium', lesson: 'sig', skill: 'operacao-significativos', kind: 'concept',
      q: 'Uma medida de 2,5 cm é multiplicada por 3,14. Como escrever o resultado respeitando os algarismos significativos?', a: '7,9',
      wrong: [['7,85', '2,5 tem só 2 significativos; o resultado também deve ter 2.'], ['8', 'Com 2 significativos, fica 7,9.'], ['7,8', 'Com 2 significativos, 7,85 se arredonda para cima: 7,9.']],
      steps: ['2,5 × 3,14 = 7,85.', 'Menor número de significativos dos dados: 2. Resultado: 7,9.']},
    {level: 'hard', lesson: 'conv', skill: 'converter-volume', kind: 'multi-step',
      q: 'Um aquário cúbico tem 40 cm de aresta interna. Com ele cheio até 3/4 da altura, quantos litros há?', a: '48 L',
      wrong: [['64 L', '64 L é o aquário cheio; ele está só com 3/4.'], ['4,8 L', '48 000 cm³ = 48 dm³ = 48 L.'], ['480 L', '1 L = 1 000 cm³: 48 000 ÷ 1 000 = 48.']],
      steps: ['Volume total: 40³ = 64 000 cm³.', '3/4 de 64 000 = 48 000 cm³.', '48 000 cm³ = 48 dm³ = 48 L.']},
    {level: 'hard', lesson: 'dim', skill: 'analise-dimensional', kind: 'multi-step',
      q: 'Uma torneira tem vazão de 5 L/min. Quanto é essa vazão em m³/h?', a: '0,3 m³/h',
      wrong: [['300 m³/h', 'Em 1 h saem 300 L, que são 0,3 m³.'], ['0,083 m³/h', 'Dividir por 60 em vez de multiplicar: em 1 hora sai mais água que em 1 minuto.'], ['3 m³/h', '300 L ÷ 1 000 = 0,3 m³.']],
      steps: ['5 L/min × 60 min/h = 300 L/h.', '300 L = 0,3 m³: 0,3 m³/h.']},
    {level: 'hard', lesson: 'est', skill: 'estimativa', kind: 'context',
      q: 'Uma torneira pinga 1 gota por segundo, e cada gota tem cerca de 0,05 mL. Aproximadamente quanto se perde em 30 dias?', a: 'cerca de 130 L',
      wrong: [['cerca de 13 L', '2 592 000 gotas × 0,05 mL = 129 600 mL ≈ 130 L.'], ['cerca de 1 300 L', 'Confira: 129 600 mL ÷ 1 000 = 129,6 L.'], ['cerca de 2 L', 'Faltou multiplicar pelos segundos de 30 dias.']],
      steps: ['Segundos em 30 dias: 30 × 24 × 3 600 = 2 592 000.', '2 592 000 × 0,05 = 129 600 mL ≈ 130 L.']},
    {level: 'hard', lesson: 'arred', skill: 'erro-relativo', kind: 'interpretation',
      q: 'Uma régua erra até 1 mm. Medem-se uma mesa de 2,000 m e um lápis de 0,100 m. Qual afirmação é correta?', a: 'O erro relativo na mesa é 20 vezes menor',
      wrong: [['Os erros relativos são iguais, pois a régua é a mesma', 'O erro absoluto é o mesmo (1 mm), mas o relativo depende do tamanho medido.'], ['O erro relativo no lápis é 20 vezes menor', 'É o contrário: 1/100 no lápis contra 1/2 000 na mesa.'], ['O erro relativo na mesa é 2 vezes menor', '0,001/0,100 = 1% e 0,001/2,000 = 0,05%: razão de 20.']],
      steps: ['Lápis: 0,001 ÷ 0,100 = 1%.', 'Mesa: 0,001 ÷ 2,000 = 0,05%.', '1% ÷ 0,05% = 20.']},
    {level: 'hard', lesson: 'dim', skill: 'analise-dimensional', kind: 'multi-step',
      q: 'Um carro a 90 km/h leva 2 s para começar a frear depois de ver um obstáculo. Quantos metros percorre nesses 2 s?', a: '50 m',
      wrong: [['180 m', '90 × 2 mistura km/h com segundos.'], ['0,05 m', '90 km/h = 25 m/s; 25 × 2 = 50 m.'], ['324 m', 'Multiplicar por 3,6 transforma m/s em km/h, não o contrário.']],
      steps: ['90 ÷ 3,6 = 25 m/s.', '25 × 2 = 50 m.']},
  ],

  exam: [
    {style: 'ENEM', lesson: 'litro', skill: 'volume-capacidade', kind: 'context',
      q: 'Uma piscina mede 8 m de comprimento, 4 m de largura e 1,5 m de profundidade. Um caminhão-pipa leva 12 000 L por viagem. Quantas viagens, no mínimo, enchem a piscina?', a: '4',
      wrong: [['3', '3 × 12 000 = 36 000 L, menos que os 48 000 L necessários.'], ['48', '48 é o volume em m³, não o número de viagens.'], ['40', '48 000 ÷ 12 000 = 4.'], ['5', '4 viagens já levam exatamente 48 000 L.']],
      steps: ['Volume: 8 × 4 × 1,5 = 48 m³ = 48 000 L.', '48 000 ÷ 12 000 = 4 viagens.']},
    {style: 'vestibular', lesson: 'conv', skill: 'converter-area', kind: 'multi-step',
      q: 'Uma fazenda tem 3,6 km². Quantos lotes de 2 400 m² cabem nela, sem sobra?', a: '1 500',
      wrong: [['15', '3,6 km² = 3 600 000 m², não 36 000 m².'], ['150', 'Em área, 1 km² = 1 000 000 m².'], ['15 000', 'Confira: 3 600 000 ÷ 2 400 = 1 500.'], ['1,5', 'Faltou converter km² em m².']],
      steps: ['1 km² = 1 000 000 m²; 3,6 km² = 3 600 000 m².', '3 600 000 ÷ 2 400 = 1 500 lotes.']},
    {style: 'concurso', lesson: 'conv', skill: 'converter-tempo', kind: 'multi-step',
      q: 'Um servidor trabalhou 7 h 48 min por dia durante 5 dias. Quanto trabalhou ao todo?', a: '39 h',
      wrong: [['37 h 40 min', '5 × 48 min = 240 min = 4 h, não 2 h 40 min.'], ['39 h 40 min', '35 h + 240 min = 35 h + 4 h = 39 h.'], ['38 h 40 min', '7 h 48 min = 7,8 h; 7,8 × 5 = 39.'], ['36 h', 'Faltou somar os minutos.']],
      steps: ['5 × 7 h = 35 h; 5 × 48 min = 240 min = 4 h.', 'Total: 39 h.']},
    {style: 'concurso', lesson: 'sig', skill: 'soma-significativos', kind: 'concept',
      q: 'Somam-se as medidas 12,1 m e 0,25 m. Respeitando a precisão, o resultado é:', a: '12,4 m',
      wrong: [['12,35 m', 'Na soma, o resultado fica com as casas decimais da medida menos precisa (uma casa).'], ['12 m', 'A medida 12,1 tem uma casa decimal; não se descarta ela.'], ['12,3 m', '12,35 arredondado para uma casa é 12,4.'], ['13 m', 'Mesmo arredondando para inteiro, 12,35 daria 12, e a precisão certa é de uma casa.']],
      steps: ['12,1 + 0,25 = 12,35.', 'Menor número de casas decimais: 1. Resultado: 12,4 m.']},
    {style: 'faculdade', lesson: 'dim', skill: 'analise-dimensional', kind: 'interpretation',
      q: 'A energia cinética é E = m·v²/2. Com m em kg e v em m/s, qual é a unidade de E no SI?', a: 'kg·m²/s² (joule)',
      wrong: [['kg·m/s', 'kg·m/s é a unidade de quantidade de movimento (m·v), sem o quadrado.'], ['kg·m/s²', 'kg·m/s² é newton, unidade de força.'], ['kg·m²/s', 'A velocidade ao quadrado dá s² no denominador.'], ['kg·m²/(2s²)', 'O 2 é um número puro, não tem unidade.']],
      steps: ['v² tem unidade (m/s)² = m²/s².', 'm·v² tem kg·m²/s², o joule (J).']},
  ],

  summary: `
- **Prefixos:** G 10⁹, M 10⁶, k 10³, h 10², da 10, d 10⁻¹, c 10⁻², m 10⁻³, μ 10⁻⁶, n 10⁻⁹.
- **Comprimento e massa:** cada degrau da escada vale 10. Unidade menor → número maior.
- **Área:** cada degrau vale 100 (1 m² = 10 000 cm²). **Volume:** cada degrau vale 1 000.
- **Capacidade:** 1 L = 1 dm³; 1 mL = 1 cm³; 1 m³ = 1 000 L. **Hectare:** 10 000 m².
- **Tempo e ângulo:** base 60. 0,5 h = 30 min; 75′ = 1°15′.
- **km/h → m/s:** divida por 3,6.
- **Ordem de grandeza:** N × 10ⁿ; se N ≥ 3,16, a ordem é 10ⁿ⁺¹.
- **Significativos:** zeros à esquerda não contam. Produto: menor número de significativos; soma: menor número de casas.
- **Erro relativo** = erro absoluto ÷ medida.
- **Análise dimensional:** os dois lados de uma equação têm a mesma unidade.
`,

  cards: [
    ['Quantos cm² há em 1 m²?', '10 000 (100 × 100).'],
    ['Quantos litros há em 1 m³?', '1 000 L (1 L = 1 dm³).'],
    ['1 mL equivale a quanto?', '1 cm³.'],
    ['Quanto vale 1 hectare?', '10 000 m² (quadrado de 100 m de lado).'],
    ['2,5 h em horas e minutos', '2 h 30 min.'],
    ['De km/h para m/s', 'Divida por 3,6 (72 km/h = 20 m/s).'],
    ['Prefixo micro (μ)', '10⁻⁶.'],
    ['Significativos de 0,0045', '2 (zeros à esquerda não contam).'],
    ['Ordem de grandeza de 3,15 × 10⁷', '10⁷ (porque 3,15 < 3,16).'],
    ['O que é erro relativo?', 'Erro absoluto dividido pela medida.'],
  ],

  minitest: [
    {lesson: 'conv', skill: 'converter-comprimento', kind: 'direct', q: 'Quanto é 450 mm em metros?', a: '0,45 m',
      wrong: [['4,5 m', '1 m = 1 000 mm: 450 ÷ 1 000.'], ['45 m', 'Ao passar para uma unidade maior, o número diminui muito.'], ['450 000 m', 'Multiplicou em vez de dividir.'], ['0,045 m', 'Um zero a mais: 450 ÷ 1 000 = 0,45.']],
      steps: ['1 m = 1 000 mm.', '450 ÷ 1 000 = 0,45 m.']},
    {lesson: 'litro', skill: 'litro-m3', kind: 'direct', q: 'Quantos mL cabem em um recipiente de 250 cm³?', a: '250 mL',
      wrong: [['2,5 mL', '1 cm³ = 1 mL.'], ['25 mL', '1 cm³ = 1 mL: o número não muda.'], ['2 500 mL', '1 cm³ = 1 mL.'], ['0,25 mL', '0,25 é a medida em litros, não em mL.']],
      steps: ['1 cm³ = 1 mL.', '250 cm³ = 250 mL.']},
    {lesson: 'conv', skill: 'converter-area', kind: 'direct', q: 'Quantos m² há em 3 hectares?', a: '30 000 m²',
      wrong: [['3 000 m²', '1 ha = 10 000 m².'], ['300 m²', '1 ha = 10 000 m².'], ['300 000 m²', '3 × 10 000 = 30 000.'], ['30 m²', '1 ha é um quadrado de 100 m de lado.']],
      steps: ['1 ha = 10 000 m².', '3 × 10 000 = 30 000 m².']},
    {lesson: 'dim', skill: 'kmh-ms', kind: 'direct', q: 'Quanto é 108 km/h em m/s?', a: '30 m/s',
      wrong: [['388,8 m/s', 'Divida por 3,6, não multiplique.'], ['10,8 m/s', 'Dividir por 10 não converte a unidade.'], ['1,8 m/s', '108 ÷ 60 ignora que 1 h = 3 600 s.'], ['300 m/s', '108 ÷ 3,6 = 30.']],
      steps: ['108 ÷ 3,6 = 30 m/s.', 'Conferência: 30 m/s × 3 600 s = 108 000 m = 108 km por hora.']},
    {lesson: 'conv', skill: 'converter-tempo', kind: 'direct', q: 'Quanto é 1,75 h em horas e minutos?', a: '1 h 45 min',
      wrong: [['1 h 75 min', 'A hora tem 60 minutos: 0,75 h = 45 min.'], ['1 h 07 min', '0,75 × 60 = 45.'], ['1 h 25 min', '0,75 h são três quartos de hora: 45 min.'], ['2 h 15 min', '1 h 75 min não existe; 0,75 h = 45 min.']],
      steps: ['0,75 h = 0,75 × 60 = 45 min.', '1,75 h = 1 h 45 min.']},
  ],
  review: 'questões 1 e 3 → seções 2.2 e 2.3; questão 2 → seção 2.4; questão 4 → seção 2.8; questão 5 → seção 2.5.',
};
