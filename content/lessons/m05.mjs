// Módulo 05 · Medidas e estimativas
import {lesson, mc, num, byId} from './authoring.mjs';

const t01 = lesson(5, 1, {
  title: 'SI e prefixos',
  objective: 'Reconhecer as unidades básicas do Sistema Internacional e usar os prefixos (quilo, mili, micro, mega…) como potências de dez.',
  diagnostic: ['Quantos metros há em 3 km?', '3 000 m', 'Quilo = 10³ = 1 000.'],
  intro: 'Para que todos meçam do mesmo jeito, usamos o Sistema Internacional (SI): metro para comprimento, quilograma para massa, segundo para tempo. Os prefixos multiplicam a unidade por potências de 10, como em quilômetro (mil metros) e miligrama (milésimo de grama).',
  concepts: [['Unidades de base', 'São as medidas “oficiais” usadas no mundo todo (o SI): metro (m) para comprimento, quilograma (kg) para massa, segundo (s) para tempo, kelvin (K) para temperatura e ampere (A) para corrente elétrica.'], ['Prefixos que aumentam', 'O prefixo é a palavrinha antes da unidade, e cada um vale uma potência de 10. quilo (k) = 1 000; mega (M) = 1 milhão; giga (G) = 1 bilhão; tera (T) = 1 trilhão. Ex.: 3 km = 3 000 m.'], ['Prefixos que diminuem', 'centi (c) = 1/100; mili (m) = 1/1 000; micro (μ) = 1/1 000 000; nano (n) = 1/1 000 000 000. Ex.: 5 mg = 0,005 g.']],
  steps: [['Troque o prefixo pela potência de 10 que ele representa.', 'A conversão vira uma conta com potências de 10.'], ['Multiplique o número por essa potência.', 'Ex.: 5 mg = 5 × 10⁻³ g.'], ['Se precisar de outro prefixo, divida pela potência dele.', 'Ex.: 5 × 10⁻³ g ÷ 10⁻⁶ = 5 000 μg.']],
  examples: [
    ['Prefixo para potência', 'direct', 'Escreva 4,7 MW em watts.', ['mega = 10⁶.', '4,7 × 10⁶ W = 4 700 000 W.'], '4 700 000 W'],
    ['Remédio', 'context', 'Um comprimido tem 500 mg de princípio ativo. Quantos gramas são?', ['mili = 10⁻³.', '500 × 10⁻³ g = 0,5 g.'], '0,5 g'],
  ],
  mistakes: [['Confundir M (mega) com m (mili).', 'Maiúscula e minúscula mudam tudo: 1 MW é um bilhão de vezes 1 mW.'], ['Achar que o quilograma não é unidade de base por ter o prefixo “quilo”.', 'É uma exceção: a unidade de base de massa do SI é o kg.']],
  summary: ['O SI usa metro, quilograma, segundo e outras unidades de base.', 'Cada prefixo vale uma potência de 10.', 'k = mil, M = milhão, m = milésimo, μ = milionésimo.'],
  checks: [['2,5 GB em MB?', '2 500 MB'], ['30 μm em mm?', '0,03 mm']],
  links: [['m04.t02', 'Os prefixos são potências de dez.'], [2, 'Conversões entre unidades usam os prefixos.']],
  exercises: [
    mc('EASY', 'concept', 'prefixos', 'O prefixo “mili” corresponde a:', '10⁻³', [['10³', '10³ é o prefixo quilo.'], ['10⁻²', '10⁻² é o prefixo centi.'], ['10⁻⁶', '10⁻⁶ é o prefixo micro.']], ['mili = um milésimo = 10⁻³.']),
    mc('EASY', 'direct', 'prefixos', 'Quantos gramas há em 2,4 kg?', num(2400), [['24', '1 kg = 1 000 g; desloque a vírgula 3 casas.'], ['240', 'São 3 casas, não 2.'], ['0,0024', 'Para unidade menor, multiplica-se.']], ['2,4 × 1 000 = 2 400 g.']),
    mc('MEDIUM', 'direct', 'prefixos', 'Escreva 0,00035 m em micrômetros (μm).', num(350), [['35', '1 μm = 10⁻⁶ m; 0,00035 × 10⁶ = 350.'], ['3 500', 'Confira os zeros: 3,5 × 10⁻⁴ × 10⁶ = 3,5 × 10².'], ['0,35', '0,35 seria em milímetros.']], ['0,00035 m = 3,5 × 10⁻⁴ m.', '÷ 10⁻⁶ → 3,5 × 10² = 350 μm.']),
    mc('MEDIUM', 'context', 'prefixos', 'Um celular tem 128 GB de memória. Quantos megabytes são (1 GB = 10³ MB)?', num(128000), [['1 280', '1 GB = 1 000 MB; multiplique por 1 000.'], ['0,128', 'MB é menor que GB: o número aumenta.'], ['128 000 000', 'Isso seria em kilobytes.']], ['128 × 10³ = 128 000 MB.']),
    mc('HARD', 'context', 'prefixos', 'Um vírus mede 100 nm. Quantos vírus, lado a lado, cabem em 1 mm?', num(1e4), [['100', '1 mm = 10⁶ nm; 10⁶ ÷ 100 = 10⁴.'], ['1 000', 'Confira: 1 mm = 1 000 000 nm.'], ['100 000', '10⁶ ÷ 10² = 10⁴ = 10 000.']], ['1 mm = 10⁻³ m e 100 nm = 10⁻⁷ m.', '10⁻³ ÷ 10⁻⁷ = 10⁴ = 10 000 vírus.']),
    mc('HARD', 'multi-step', 'prefixos', 'Uma usina gera 2,5 GW. Quantas lâmpadas de 50 W ela poderia acender ao mesmo tempo?', num(2.5e9 / 50), [['5 000 000', '2,5 × 10⁹ ÷ 50 = 5 × 10⁷.'], ['50 000', 'GW é 10⁹ W, não 10⁶ W.'], ['500 000 000', 'Divida por 50: 2,5 × 10⁹ ÷ 5 × 10¹ = 5 × 10⁷.']], ['2,5 GW = 2,5 × 10⁹ W.', '÷ 50 = 5 × 10⁷ = 50 000 000 lâmpadas.']),
  ],
});

const t02 = lesson(5, 2, {
  title: 'Conversões de comprimento, massa, volume, área e tempo',
  objective: 'Converter unidades de comprimento, massa, área, volume e tempo, lembrando que área e volume mudam com o quadrado e o cubo.',
  diagnostic: ['Quantos cm² há em 1 m²?', '10 000 cm²', '1 m² = 100 cm × 100 cm.'],
  intro: 'Converter é trocar a “régua” sem mudar a quantidade. Em comprimento, cada degrau (km, hm, dam, m, dm, cm, mm) vale 10; em área, 100; em volume, 1 000. O tempo é diferente: usa 60 e 24.',
  concepts: [['Comprimento e massa', 'Imagine uma escada de unidades (km, hm, dam, m, dm, cm, mm). Cada degrau multiplica ou divide por 10: 1 m = 100 cm; 1 kg = 1 000 g; 1 t = 1 000 kg.'], ['Área', 'Na área, cada degrau vale 100 (10 × 10), porque a área tem duas medidas: 1 m² = 100 dm² = 10 000 cm². 1 hectare = 10 000 m².'], ['Volume', 'No volume, cada degrau vale 1 000 (10 × 10 × 10), porque são três medidas: 1 m³ = 1 000 dm³ = 1 000 000 cm³.'], ['Tempo', 'O tempo conta de 60 em 60: 1 h = 60 min = 3 600 s. Por isso 1,5 h é 1 h 30 min, e não 1 h 50 min.']],
  steps: [['Conte quantos degraus separam as duas unidades.', 'Cada degrau é um fator 10 (comprimento), 100 (área) ou 1 000 (volume).'], ['Indo para uma unidade menor, multiplique; para uma maior, divida.', 'Unidade menor precisa de mais pedaços para medir a mesma coisa.'], ['Confira se o resultado faz sentido.', 'Um metro tem que dar mais centímetros, e não menos.']],
  examples: [
    ['Área', 'direct', 'Converta 3,5 m² em cm².', ['1 m² = 10 000 cm².', '3,5 × 10 000 = 35 000 cm².'], '35 000 cm²'],
    ['Tempo', 'context', 'Uma maratona foi feita em 2,75 h. Quanto é isso em horas e minutos?', ['0,75 h × 60 = 45 min.', '2 h 45 min.'], '2 h 45 min'],
  ],
  mistakes: [['Converter m² em cm² multiplicando só por 100.', '1 m² é um quadrado de 100 cm por 100 cm: 1 m² = 10 000 cm².'], ['Ler 1,5 h como 1 h 50 min.', '0,5 h é meia hora: 30 min.']],
  summary: ['Comprimento e massa: × 10 por degrau.', 'Área: × 100 por degrau.', 'Volume: × 1 000 por degrau.', 'Tempo: conta de 60 em 60.'],
  checks: [['2 ha em m²?', '20 000 m²'], ['150 min em horas?', '2,5 h']],
  links: [[1, 'Os prefixos definem os degraus.'], [3, 'O litro conecta volume e capacidade.'], ['m14.t03', 'Áreas exigem unidades consistentes.']],
  exercises: [
    mc('EASY', 'direct', 'conversao-comprimento', 'Quantos centímetros há em 2,35 m?', num(235), [['23,5', '1 m = 100 cm; desloque 2 casas.'], ['2 350', '2 350 seria em milímetros.'], ['0,0235', 'Para unidade menor, multiplique.']], ['2,35 × 100 = 235 cm.']),
    mc('EASY', 'direct', 'conversao-tempo', 'Quantos minutos há em 3,2 horas?', num(192), [['320', '1 h = 60 min, não 100.'], ['3 h 20 min', '0,2 h = 12 min, não 20.'], ['53', '53 seria 3,2 dividido por 0,06.']], ['3,2 × 60 = 192 min.']),
    mc('MEDIUM', 'direct', 'conversao-area', 'Converta 0,8 km² em m².', num(800000), [['800', 'Em área, 1 km = 1 000 m vira 1 km² = 10⁶ m².'], ['80 000', 'São 10⁶ m² por km².'], ['8 000', 'Eleve o fator 1 000 ao quadrado.']], ['1 km² = 1 000 000 m².', '0,8 × 1 000 000 = 800 000 m².']),
    mc('MEDIUM', 'context', 'conversao-area', 'Uma fazenda tem 45 hectares. Quantos metros quadrados são (1 ha = 10 000 m²)?', num(450000), [['4 500', 'Multiplique por 10 000.'], ['45 000', 'Faltou um zero: 45 × 10 000 = 450 000.'], ['0,0045', 'Hectare é maior que m²: o número aumenta.']], ['45 × 10 000 = 450 000 m².']),
    mc('HARD', 'context', 'conversao-volume', 'Um aquário tem 60 cm × 30 cm × 40 cm. Qual o volume em m³?', num(0.072), [['72', '72 000 cm³ = 0,072 m³, pois 1 m³ = 1 000 000 cm³.'], ['0,72', 'Confira: 72 000 ÷ 1 000 000 = 0,072.'], ['7,2', 'O fator entre cm³ e m³ é 10⁶.']], ['Volume: 60 × 30 × 40 = 72 000 cm³.', '÷ 1 000 000 = 0,072 m³.']),
    mc('HARD', 'multi-step', 'conversao-velocidade-tempo', 'Um caracol anda 3 mm por segundo. Quantos metros percorre em 1 hora?', num(0.003 * 3600), [['180', '3 mm/s × 3 600 s = 10 800 mm = 10,8 m.'], ['1,08', 'Confira a conversão: 10 800 mm = 10,8 m.'], ['108', '1 m = 1 000 mm.']], ['Em 1 h: 3 × 3 600 = 10 800 mm.', '10 800 mm = 10,8 m.']),
  ],
});

const t03 = lesson(5, 3, {
  title: 'Relação litro e metro cúbico',
  objective: 'Usar as equivalências 1 L = 1 dm³ e 1 m³ = 1 000 L para converter capacidade e volume.',
  diagnostic: ['Quantos litros cabem em 1 m³?', '1 000 L', '1 m³ = 1 000 dm³ e 1 dm³ = 1 L.'],
  intro: 'A capacidade (litros) e o volume (metros cúbicos) são duas formas de medir o mesmo espaço. Um cubo de 10 cm de aresta (1 dm³) comporta exatamente 1 litro, e uma caixa de 1 m de aresta comporta 1 000 litros.',
  concepts: [['As equivalências', 'Um cubo de 10 cm de lado cabe exatamente 1 litro: 1 L = 1 dm³ = 1 000 cm³. Também: 1 mL = 1 cm³ e 1 m³ = 1 000 L.'], ['Água', 'Para a água, 1 L pesa cerca de 1 kg.'], ['Conta de água', 'A conta de água vem em m³: gastar 15 m³ é gastar 15 000 litros.']],
  steps: [['Calcule o volume multiplicando comprimento × largura × altura, tudo na mesma unidade.', 'Misturar unidades dá volume errado.'], ['Use a equivalência certa: dm³ com L, cm³ com mL, m³ com 1 000 L.', 'Essas trocas são diretas.'], ['Converta para a unidade pedida.', 'Ex.: m³ × 1 000 = litros.']],
  examples: [
    ['Caixa d’água', 'direct', 'Uma caixa de 1,2 m × 1 m × 0,5 m comporta quantos litros?', ['V = 1,2 × 1 × 0,5 = 0,6 m³.', '0,6 × 1 000 = 600 L.'], '600 L'],
    ['Conta de água', 'context', 'Uma família gastou 12 m³ de água em um mês. Quantos litros por dia, em média, num mês de 30 dias?', ['12 m³ = 12 000 L.', '12 000 ÷ 30 = 400 L/dia.'], '400 L por dia'],
  ],
  mistakes: [['Achar que 1 m³ = 100 L.', '1 m³ = 1 000 L (uma caixa d’água de mil litros).'], ['Dividir cm³ por 100 para achar litros.', '1 L = 1 000 cm³: divida por 1 000.']],
  summary: ['1 L = 1 dm³.', '1 mL = 1 cm³.', '1 m³ = 1 000 L.'],
  checks: [['350 mL em cm³?', '350 cm³'], ['2,5 m³ em L?', '2 500 L']],
  links: [[2, 'Usa as conversões de volume.'], ['m02.t08', 'Vazão é volume por tempo.'], ['m16.t06', 'Volumes de sólidos convertidos em litros.']],
  exercises: [
    mc('EASY', 'direct', 'litro-m3', 'Quantos litros há em 3,5 m³?', num(3500), [['35', '1 m³ = 1 000 L.'], ['350', 'Multiplique por 1 000, não por 100.'], ['0,0035', 'Litro é menor que m³: o número aumenta.']], ['3,5 × 1 000 = 3 500 L.']),
    mc('EASY', 'concept', 'litro-m3', 'Um cubo de aresta 10 cm tem capacidade de:', '1 L', [['10 L', '10 × 10 × 10 = 1 000 cm³ = 1 L.'], ['100 mL', '1 000 cm³ = 1 000 mL.'], ['1 m³', '1 m³ é um cubo de 1 m de aresta.']], ['V = 10³ = 1 000 cm³ = 1 dm³ = 1 L.']),
    mc('MEDIUM', 'direct', 'litro-m3', 'Uma garrafa tem 750 cm³. Quantos litros são?', num(0.75), [['7,5', '1 L = 1 000 cm³.'], ['75', 'Divida por 1 000, não por 10.'], ['0,075', '750 ÷ 1 000 = 0,75.']], ['750 cm³ = 750 mL = 0,75 L.']),
    mc('MEDIUM', 'context', 'litro-m3', 'Uma piscina de 8 m × 4 m × 1,5 m será enchida. Quantos litros são necessários?', num(48000), [['48', '48 é o volume em m³; converta para litros.'], ['4 800', '1 m³ = 1 000 L, então 48 m³ = 48 000 L.'], ['480 000', 'Confira: 8 × 4 × 1,5 = 48 m³.']], ['V = 8 × 4 × 1,5 = 48 m³.', '48 × 1 000 = 48 000 L.']),
    mc('HARD', 'context', 'litro-m3', 'Uma conta de água cobra R$ 6,50 por m³. Quanto custa encher uma caixa de 2 000 L?', 'R$ 13,00', [['R$ 13 000,00', '2 000 L = 2 m³, não 2 000 m³.'], ['R$ 130,00', 'São só 2 m³.'], ['R$ 6,50', 'Esse é o preço de 1 m³.']], ['2 000 L = 2 m³.', '2 × 6,50 = R$ 13,00.']),
    mc('HARD', 'multi-step', 'litro-m3', 'Um tanque cilíndrico tem volume de 1,57 m³. Uma bomba retira 25 L por minuto. Em quanto tempo esvazia?', '62,8 min', [['0,0628 min', 'Converta 1,57 m³ em 1 570 L antes de dividir.'], ['6,28 min', '1 570 ÷ 25 = 62,8.'], ['39 250 min', 'Divida o volume pela vazão; não multiplique.']], ['1,57 m³ = 1 570 L.', '1 570 ÷ 25 = 62,8 min.']),
  ],
});

const t04 = lesson(5, 4, {
  title: 'Medidas angulares',
  objective: 'Medir ângulos em graus, minutos e segundos, classificá-los e fazer operações simples com eles.',
  diagnostic: ['Quantos graus tem um ângulo reto?', '90°', 'Um quarto de volta completa (360°).'],
  intro: 'Um ângulo mede o “quanto se girou”. Uma volta completa tem 360°, meia volta 180° e um quarto de volta 90°. Para medidas mais finas, cada grau se divide em 60 minutos e cada minuto em 60 segundos, como no relógio.',
  concepts: [['Grau', 'Uma volta inteira tem 360°. Ângulo reto: 90° (canto de folha). Raso: 180° (meia volta, linha reta). Agudo: menor que 90°. Obtuso: entre 90° e 180°.'], ['Minutos e segundos de grau', 'Como nas horas: 1° = 60′ (minutos) e 1′ = 60″ (segundos). Então meio grau é 30′.'], ['Complementar e suplementar', 'Dois ângulos são complementares quando somam 90° e suplementares quando somam 180°.']],
  steps: [['Escreva as medidas em graus e minutos.', 'É a forma usada em transferidores e mapas.'], ['Some (ou subtraia) minutos com minutos e graus com graus.', 'Do mesmo jeito que se faz com horas e minutos.'], ['Se passar de 60 minutos, troque 60′ por 1°.', 'Aqui a conta é de 60 em 60, não de 100 em 100.']],
  examples: [
    ['Complemento', 'direct', 'Qual o complemento de 37° 25′?', ['90° = 89° 60′.', '89° 60′ − 37° 25′ = 52° 35′.'], '52° 35′'],
    ['Relógio', 'context', 'Qual o ângulo entre os ponteiros de um relógio às 3 h em ponto?', ['Cada hora corresponde a 360° ÷ 12 = 30°.', '3 × 30° = 90°.'], '90°'],
  ],
  mistakes: [['Tratar os minutos como decimais: 30° 30′ = 30,3°.', '30′ é meio grau: 30° 30′ = 30,5°.'], ['Confundir complementar (90°) com suplementar (180°).', 'Complementar completa um ângulo reto; suplementar, uma meia volta.']],
  summary: ['Volta = 360°.', '1° = 60′; 1′ = 60″.', 'Complementares somam 90°; suplementares, 180°.'],
  checks: [['Suplemento de 125°?', '55°'], ['0,25° em minutos?', '15′']],
  links: [['m13.t01', 'Ângulos são a base da geometria plana.'], ['m15.t07', 'Graus serão convertidos em radianos.']],
  exercises: [
    mc('EASY', 'concept', 'classificar-angulo', 'Um ângulo de 135° é:', 'obtuso', [['agudo', 'Agudo é menor que 90°.'], ['reto', 'Reto mede exatamente 90°.'], ['raso', 'Raso mede 180°.']], ['90° < 135° < 180°: obtuso.']),
    mc('EASY', 'direct', 'suplemento', 'Qual o suplemento de 48°?', '132°', [['42°', '42° é o complemento (soma 90°).'], ['312°', '312° completaria uma volta (360°).'], ['228°', 'Suplementares somam 180°.']], ['180° − 48° = 132°.']),
    mc('MEDIUM', 'direct', 'graus-minutos', 'Quanto é 25,75° em graus e minutos?', '25° 45′', [['25° 75′', 'Minutos vão até 59; 0,75° × 60 = 45′.'], ['25° 7′ 30″', '0,75° = 45′.'], ['26° 15′', 'A parte inteira continua 25°.']], ['0,75 × 60 = 45′.', '25,75° = 25° 45′.']),
    mc('MEDIUM', 'context', 'angulo-relogio', 'Qual o menor ângulo entre os ponteiros de um relógio às 4 h em ponto?', '120°', [['240°', '240° é o ângulo maior; pede-se o menor.'], ['40°', 'Cada hora corresponde a 30°, não 10°.'], ['100°', '4 × 30° = 120°.']], ['360° ÷ 12 = 30° por hora.', '4 × 30° = 120°.']),
    mc('HARD', 'direct', 'operacoes-angulos', 'Calcule 52° 48′ + 27° 35′.', '80° 23′', [['79° 83′', '83′ = 1° 23′; ajuste para 80° 23′.'], ['80° 83′', 'Não basta somar 1 ao grau; os minutos precisam baixar 60.'], ['79° 23′', 'Ao transformar 60′ em 1°, o grau aumenta.']], ['Graus: 79°; minutos: 83′.', '83′ = 1° 23′.', 'Total: 80° 23′.']),
    mc('HARD', 'multi-step', 'complemento-suplemento', 'O suplemento de um ângulo é o triplo do seu complemento. Quanto mede o ângulo?', '45°', [['30°', 'Teste: suplemento 150° e complemento 60°; 150 ≠ 180.'], ['60°', 'Teste: 120° e 30°; 120 ≠ 90.'], ['22,5°', 'Monte 180 − x = 3(90 − x).']], ['180 − x = 3(90 − x).', '180 − x = 270 − 3x → 2x = 90.', 'x = 45°.']),
  ],
});

const t05 = lesson(5, 5, {
  title: 'Estimativas',
  objective: 'Estimar resultados arredondando valores e usar a estimativa para conferir contas e decidir.',
  diagnostic: ['Quanto dá, aproximadamente, 398 × 21?', 'Cerca de 8 000', '400 × 20 = 8 000.'],
  intro: 'Antes de fazer a conta exata, um bom estudante faz uma estimativa. Ela mostra se a resposta faz sentido e, muitas vezes, já basta para decidir: dá para pagar? cabe no porta-malas?',
  concepts: [['Arredondar para estimar', 'Troque os números por outros “redondos” e próximos, fáceis de calcular de cabeça: 398 vira 400 e 21 vira 20.'], ['Para cima ou para baixo', 'Arredondando tudo para cima, a estimativa fica maior que o valor real; para baixo, menor. Isso ajuda a decidir, por exemplo, se o dinheiro vai dar.'], ['Conferir resultados', 'Se a conta exata ficar muito longe da estimativa, provavelmente há um erro.']],
  steps: [['Arredonde cada número para um valor fácil.', 'Contas com números redondos se fazem de cabeça.'], ['Faça a conta aproximada.', 'O objetivo é ter uma ideia do tamanho da resposta.'], ['Use a estimativa para decidir ou para conferir a conta exata.', 'Uma diferença grande indica erro.']],
  examples: [
    ['Conferindo uma conta', 'direct', 'Alguém calculou 49,8 × 3,1 = 1 543,8. Está certo?', ['Estimativa: 50 × 3 = 150.', '1 543,8 é dez vezes maior: a vírgula está errada.', 'O certo é 154,38.'], 'Não; o valor correto é 154,38'],
    ['Mercado', 'context', 'Com R$ 50, dá para comprar 3 itens de R$ 12,90 e 2 de R$ 4,80?', ['Arredonde para cima: 3 × 13 + 2 × 5 = 49.', 'Por excesso já dá 49 < 50.'], 'Sim, sobra troco'],
  ],
  mistakes: [['Arredondar demais e perder a utilidade.', '398 × 21 ≈ 400 × 20 é ótimo; arredondar 21 para 0 não faz sentido.'], ['Usar a estimativa como resposta exata.', 'A estimativa orienta; a resposta exata precisa da conta.']],
  summary: ['Arredonde para números fáceis.', 'Estime antes de calcular.', 'Arredondar para cima garante uma margem de segurança.'],
  checks: [['Estime 19 × 51.', '≈ 1 000'], ['Estime 7 980 ÷ 41.', '≈ 200']],
  links: [['m04.t04', 'A ordem de grandeza é uma estimativa.'], [7, 'Arredondamento e erro formalizam a aproximação.'], ['m24.t07', 'Problemas integrados exigem estimar resultados.']],
  exercises: [
    mc('EASY', 'direct', 'estimativa', 'Qual a melhor estimativa para 312 + 489?', '800', [['700', '300 + 500 = 800.'], ['900', 'Arredondando 312 para 300 e 489 para 500, dá 800.'], ['8 000', 'A soma de dois números de três algarismos tem três algarismos.']], ['312 ≈ 300 e 489 ≈ 500.', '300 + 500 = 800.']),
    mc('EASY', 'concept', 'estimativa', 'Uma estimativa serve para:', 'verificar se um resultado é razoável', [['substituir sempre a conta exata', 'Ela orienta, mas não substitui a conta quando o valor exato importa.'], ['deixar a conta mais precisa', 'Arredondar diminui a precisão.'], ['evitar usar unidades', 'Estimativas também precisam de unidades.']], ['Estimar ajuda a conferir e a decidir rapidamente.']),
    mc('MEDIUM', 'interpretation', 'estimativa', 'Qual destes resultados para 0,49 × 812 é razoável?', '397,88', [['39,788', '0,49 ≈ 0,5; metade de 812 é cerca de 400.'], ['3 978,8', 'Multiplicar por menos que 1 diminui o número.'], ['812,49', 'Isso seria uma soma.']], ['0,49 × 812 ≈ 0,5 × 800 = 400.', 'O único próximo de 400 é 397,88.']),
    mc('MEDIUM', 'context', 'estimativa', 'Uma viagem de 618 km será feita a cerca de 78 km/h. Qual a melhor estimativa do tempo?', 'cerca de 8 horas', [['cerca de 80 horas', '600 ÷ 80 ≈ 7,5; não 75.'], ['cerca de 4 horas', 'A 80 km/h, 4 h cobrem só 320 km.'], ['cerca de 48 horas', 'Divida a distância pela velocidade.']], ['618 ≈ 640 e 78 ≈ 80.', '640 ÷ 80 = 8 h.']),
    mc('HARD', 'context', 'estimativa-decisao', 'Uma parede de 4,9 m × 2,8 m será pintada. Cada lata cobre cerca de 12 m² com duas demãos. Quantas latas comprar?', '2 latas', [['1 lata', '4,9 × 2,8 ≈ 13,7 m², mais que 12 m².'], ['3 latas', 'Duas latas cobrem 24 m², o suficiente.'], ['14 latas', '14 é a área, não o número de latas.']], ['Área ≈ 5 × 2,8 = 14 m² (exato: 13,72 m²).', 'Uma lata não basta; duas cobrem 24 m².']),
    mc('HARD', 'multi-step', 'estimativa', 'Um coração bate cerca de 72 vezes por minuto. Qual a melhor estimativa de batimentos em um dia?', 'cerca de 100 000', [['cerca de 10 000', '72 × 60 ≈ 4 300 por hora; × 24 ≈ 100 000.'], ['cerca de 1 000 000', 'Isso seria em cerca de 10 dias.'], ['cerca de 1 700', '1 700 ≈ 72 × 24 esquece os minutos de cada hora.']], ['72 × 60 ≈ 70 × 60 = 4 200 por hora.', '4 200 × 24 ≈ 100 000 por dia.']),
  ],
});

const t06 = lesson(5, 6, {
  title: 'Algarismos significativos',
  objective: 'Contar algarismos significativos e expressar resultados de medições com a precisão adequada.',
  diagnostic: ['Quantos algarismos significativos tem 0,0450?', '3', 'Zeros à esquerda não contam; o zero final, depois da vírgula, conta.'],
  intro: 'Uma régua comum mede até o milímetro. Dizer que um lápis tem 15,326 cm é inventar precisão que a régua não tem. Os algarismos significativos mostram quanto da medida é confiável.',
  concepts: [['O que são', 'São os algarismos de uma medida que realmente carregam informação. Contam: todos de 1 a 9, os zeros entre eles e os zeros no final depois da vírgula. Zeros à esquerda não contam: 0,0023 tem 2 algarismos significativos.'], ['Notação científica ajuda', 'Ela deixa a precisão clara: 1,20 × 10³ tem 3 algarismos significativos; 1,2 × 10³ tem 2.'], ['Nas contas', 'Ao multiplicar ou dividir medidas, o resultado fica com tantos algarismos significativos quanto a medida menos precisa.']],
  steps: [['Ignore os zeros à esquerda.', 'Eles só mostram onde fica a vírgula.'], ['Conte do primeiro algarismo diferente de zero até o último escrito.', 'Inclua os zeros do meio e os zeros finais depois da vírgula.'], ['Numa conta, arredonde o resultado para a precisão da medida menos precisa.', 'O resultado não pode ser mais preciso do que as medidas usadas.']],
  examples: [
    ['Contando', 'direct', 'Quantos algarismos significativos têm 2,050 e 0,0071?', ['2,050: 2, 0, 5, 0 → 4.', '0,0071: só 7 e 1 → 2.'], '4 e 2'],
    ['Área medida', 'context', 'Uma mesa mede 1,25 m por 0,8 m. Como escrever a área com a precisão adequada?', ['1,25 × 0,8 = 1,0 (exato: 1).', '0,8 tem 1 algarismo significativo.', 'Área ≈ 1 m².'], '≈ 1 m²'],
  ],
  mistakes: [['Contar os zeros à esquerda.', '0,005 tem só 1 algarismo significativo.'], ['Copiar todos os dígitos da calculadora.', 'Arredonde para a precisão dos dados.']],
  summary: ['Zeros à esquerda não são significativos.', 'Zeros entre algarismos e no fim de decimais são.', 'O resultado segue o dado menos preciso.'],
  checks: [['Algarismos significativos de 3 004?', '4'], ['E de 6,02 × 10²³?', '3']],
  links: [['m04.t03', 'A notação científica deixa a precisão explícita.'], [7, 'Arredondar é o passo seguinte.']],
  exercises: [
    mc('EASY', 'concept', 'algarismos-significativos', 'Quantos algarismos significativos tem 0,0308?', '3', [['5', 'Zeros à esquerda não são significativos.'], ['2', 'O zero entre 3 e 8 é significativo.'], ['4', 'Conte a partir do 3: 3, 0, 8.']], ['Ignorando 0,0: restam 3, 0, 8.', 'São 3 algarismos significativos.']),
    mc('EASY', 'concept', 'algarismos-significativos', 'Qual medida tem 4 algarismos significativos?', '12,00 cm', [['0,0120 cm', '0,0120 tem 3 algarismos significativos: 1, 2 e o zero final.'], ['0,12 cm', '0,12 tem 2 algarismos significativos (1 e 2).'], ['1 200 cm', 'Sem notação científica, não se sabe se os zeros finais são significativos.']], ['12,00: os zeros após a vírgula contam → 4.']),
    mc('MEDIUM', 'direct', 'notacao-precisao', 'Como escrever 45 000 com 3 algarismos significativos?', '4,50 × 10⁴', [['4,5 × 10⁴', '4,5 × 10⁴ tem só 2 algarismos significativos.'], ['4,50 × 10³', '4,50 × 10³ = 4 500; o expoente certo é 4.'], ['4,500 × 10⁴', '4,500 tem 4 algarismos significativos.']], ['Notação científica: 4,5 × 10⁴.', 'Com 3 algarismos: 4,50 × 10⁴.']),
    mc('MEDIUM', 'context', 'precisao-medida', 'Uma régua tem marcações de milímetro. Qual registro de medida é adequado?', '12,4 cm', [['12 cm', 'A régua permite medir até o milímetro (0,1 cm).'], ['12,437 cm', 'A régua não mede milésimos de centímetro.'], ['124,00 mm', 'Os centésimos de milímetro não podem ser lidos numa régua comum.']], ['Precisão de 1 mm = 0,1 cm.', '12,4 cm tem a precisão da régua.']),
    mc('HARD', 'context', 'operacao-significativos', 'Um retângulo mede 4,52 m por 2,1 m. Qual a área com a precisão adequada?', '9,5 m²', [['9,492 m²', '2,1 tem 2 algarismos significativos; o resultado também deve ter 2.'], ['9 m²', 'São 2 algarismos significativos, não 1.'], ['9,49 m²', '9,49 tem 3 algarismos significativos.']], ['4,52 × 2,1 = 9,492.', 'O fator menos preciso tem 2 algarismos.', 'Área ≈ 9,5 m².']),
    mc('HARD', 'interpretation', 'algarismos-significativos', 'Dois alunos mediram a mesma mesa: 1,5 m e 1,50 m. O que a segunda medida informa a mais?', 'que a medida é precisa até o centímetro', [['que a mesa é maior', '1,50 = 1,5 em valor; muda só a precisão.'], ['nada; são idênticas', 'O zero final informa a precisão do centímetro.'], ['que houve erro de medida', 'O zero final é uma informação, não um erro.']], ['1,50 m tem 3 algarismos significativos.', 'Indica precisão de 0,01 m = 1 cm.']),
  ],
});

const t07 = lesson(5, 7, {
  title: 'Arredondamento e erro de medida',
  objective: 'Arredondar números a uma casa dada e calcular erro absoluto e erro relativo de medidas.',
  diagnostic: ['Arredonde 3,847 para uma casa decimal.', '3,8', 'O algarismo seguinte (4) é menor que 5.'],
  intro: 'Toda medida tem uma pequena incerteza, e muitos resultados precisam ser arredondados. Saber arredondar corretamente e medir o tamanho do erro ajuda a decidir se uma medida é boa o bastante.',
  concepts: [['Como arredondar', 'Olhe o algarismo logo depois da casa que você quer manter. Se for 5 ou mais, aumente 1; se for menor que 5, deixe como está. 2,346 com uma casa vira 2,3.'], ['Erro absoluto', 'É a distância entre o valor medido e o valor certo (de referência), na mesma unidade. Mediu 98 cm e o certo era 100 cm: erro de 2 cm.'], ['Erro relativo', 'É o erro absoluto dividido pelo valor certo, em geral em %. Errar 2 cm em 100 cm é 2%. Ele serve para comparar medidas de tamanhos bem diferentes.']],
  steps: [['Ache a casa onde vai arredondar e olhe só o algarismo seguinte.', 'É ele que decide se sobe ou não.'], ['Para o erro absoluto, subtraia e ignore o sinal.', 'O erro mede uma distância, que é sempre positiva.'], ['Para o erro relativo, divida pelo valor de referência.', 'Assim dá para comparar a qualidade de medidas diferentes.']],
  examples: [
    ['Arredondando', 'direct', 'Arredonde 7,2649 para centésimos.', ['Casa dos centésimos: 6; seguinte: 4.', '4 < 5: mantém.'], '7,26'],
    ['Balança', 'context', 'Um pacote de 500 g pesou 492 g numa balança. Qual o erro absoluto e o relativo?', ['Erro absoluto: |492 − 500| = 8 g.', 'Erro relativo: 8 ÷ 500 = 1,6%.'], '8 g e 1,6%'],
  ],
  mistakes: [['Arredondar em etapas: 2,346 → 2,35 → 2,4.', 'Arredonde direto do número original: 2,346 → 2,3.'], ['Comparar só os erros absolutos de medidas muito diferentes.', 'Use o erro relativo: errar 1 cm em 1 m é bem pior do que errar 1 cm em 1 km.']],
  summary: ['Algarismo seguinte ≥ 5: sobe.', 'Erro absoluto = |medido − referência|.', 'Erro relativo = erro absoluto ÷ referência.'],
  checks: [['Arredonde 12,95 para décimos.', '13,0'], ['Medido 98, real 100: erro relativo?', '2%']],
  links: [[6, 'Arredondamento respeita os algarismos significativos.'], [5, 'Estimativas usam arredondamentos.'], ['m23.t08', 'A variabilidade estatística retoma a ideia de erro.']],
  exercises: [
    mc('EASY', 'direct', 'arredondamento', 'Arredonde 5,678 para uma casa decimal.', '5,7', [['5,6', 'O algarismo seguinte (7) é ≥ 5: arredonde para cima.'], ['5,68', '5,68 tem duas casas decimais.'], ['6', 'Pede-se uma casa decimal, não o inteiro.']], ['Décimos: 6; seguinte: 7 ≥ 5.', 'Resultado: 5,7.']),
    mc('EASY', 'direct', 'erro-absoluto', 'O comprimento real de uma peça é 25,0 cm e foi medido 24,6 cm. Qual o erro absoluto?', '0,4 cm', [['−0,4 cm', 'O erro absoluto é sempre positivo.'], ['49,6 cm', 'Erro é a diferença, não a soma.'], ['1,6 cm', '25,0 − 24,6 = 0,4.']], ['|24,6 − 25,0| = 0,4 cm.']),
    mc('MEDIUM', 'direct', 'arredondamento', 'Arredonde 3,4951 para centésimos.', '3,50', [['3,49', 'O algarismo seguinte é 5: arredonde para cima.'], ['3,4', 'Pede-se arredondar para centésimos (duas casas), e o 5 seguinte faz o valor subir.'], ['3,59', 'Ao somar 0,01 a 3,49, obtemos 3,50, não 3,59.']], ['3,49|51: o seguinte é 5.', '3,49 + 0,01 = 3,50.']),
    mc('MEDIUM', 'context', 'erro-relativo', 'Um recipiente de exatamente 20 L foi medido com 19,6 L. Qual o erro relativo da medida?', '2%', [['0,4%', '0,4 L é o erro absoluto; divida pelo valor real, 20 L.'], ['4%', '0,4 ÷ 20 = 0,02 = 2%.'], ['0,02%', '0,02 = 2%.']], ['Erro absoluto: 0,4 L.', '0,4 ÷ 20 = 0,02 = 2%.']),
    mc('HARD', 'interpretation', 'erro-relativo', 'A medida A tem erro de 2 mm em 50 cm; a medida B, erro de 1 mm em 5 cm. Qual é mais precisa?', 'A, com erro relativo de 0,4%', [['B, porque o erro absoluto é menor', 'Compare erros relativos: B tem 2%.'], ['As duas são igualmente precisas', 'A tem 0,4% e B tem 2%.'], ['A, com erro relativo de 4%', '2 mm ÷ 500 mm = 0,004 = 0,4%.']], ['A: 2 ÷ 500 = 0,4%.', 'B: 1 ÷ 50 = 2%.', 'A é mais precisa.']),
    mc('HARD', 'context', 'tolerancia', 'Uma peça deve medir 80 mm, com tolerância de 1,5% para mais ou para menos. Qual é o intervalo aceitável?', '78,8 mm a 81,2 mm', [['78,5 mm a 81,5 mm', 'A tolerância é 1,5% de 80 mm (1,2 mm), não 1,5 mm.'], ['79,2 mm a 80,8 mm', '0,8 mm corresponde a 1% de 80 mm.'], ['68 mm a 92 mm', '12 mm seria 15% de 80 mm.']], ['1,5% de 80 = 0,015 × 80 = 1,2 mm.', 'Intervalo: 80 − 1,2 = 78,8 mm até 80 + 1,2 = 81,2 mm.']),
  ],
});

export const M05_LESSONS = byId([t01, t02, t03, t04, t05, t06, t07]);
