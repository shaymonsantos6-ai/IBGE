/* Questões extras – Matemática. Originais, estilo Cesgranrio. */
window.EXTRA = Object.assign(window.EXTRA || {}, {
mt1:[
{s:'O valor de 2³ + 3² é',o:['12','13','17','25','36'],a:2,e:'2³ = 8 e 3² = 9; 8 + 9 = 17.',n:1},
{s:'Quantos divisores naturais tem o número 12?',o:['4','5','6','7','12'],a:2,e:'Divisores de 12: 1, 2, 3, 4, 6 e 12. São 6.',n:2},
{s:'Assinale o número primo.',o:['21','27','29','33','39'],a:2,e:'29 só é divisível por 1 e por ele mesmo. 21 = 3×7; 27 = 3×9; 33 = 3×11; 39 = 3×13.',n:2},
{s:'O MMC de 4, 6 e 10 é',o:['20','30','40','60','240'],a:3,e:'4 = 2², 6 = 2·3, 10 = 2·5. MMC = 2²·3·5 = 60.',n:2},
{s:'O MDC de 36 e 60 é',o:['6','12','18','24','180'],a:1,e:'36 = 2²·3², 60 = 2²·3·5. MDC = 2²·3 = 12.',n:2},
{s:'Uma granja embala 600 ovos em bandejas de 30 ovos. Quantas bandejas são usadas?',o:['15','18','20','25','30'],a:2,e:'600 ÷ 30 = 20 bandejas.',n:1},
{s:'O valor de (15 − 3) × 2 + 10 ÷ 5 é',o:['6,8','26','30','34','50'],a:1,e:'Parênteses: 12. Depois 12 × 2 = 24 e 10 ÷ 5 = 2. Soma: 26.',n:1},
{s:'Dois ônibus partem juntos às 8h. Um passa a cada 15 minutos e o outro a cada 20 minutos. Eles voltarão a passar juntos às',o:['8h35','8h45','9h','9h20','10h'],a:2,e:'MMC(15, 20) = 60 minutos; logo, às 9h.',n:2}
],
mt2:[
{s:'O produto (−4) × (−5) é',o:['−20','−9','1','9','20'],a:4,e:'Sinais iguais: resultado positivo. 4 × 5 = 20.',n:1},
{s:'O quociente (−18) ÷ 3 é',o:['−6','−15','6','15','−54'],a:0,e:'Sinais diferentes: resultado negativo. 18 ÷ 3 = 6 → −6.',n:1},
{s:'2/5 de 15 é igual a',o:['3','5','6','7,5','10'],a:2,e:'15 ÷ 5 = 3; 3 × 2 = 6.',n:1},
{s:'1/2 + 1/3 é igual a',o:['2/5','2/6','5/6','1/6','1'],a:2,e:'MMC(2, 3) = 6: 3/6 + 2/6 = 5/6.',n:2},
{s:'O resultado de 3/4 ÷ 1/2 é',o:['3/8','2/3','3/2','1/4','6'],a:2,e:'Multiplica pelo inverso: 3/4 × 2/1 = 6/4 = 3/2.',n:2},
{s:'O número decimal 0,75 corresponde à fração',o:['1/4','3/4','7/5','75/10','3/5'],a:1,e:'0,75 = 75/100 = 3/4.',n:1},
{s:'12,5 − 3,75 é igual a',o:['8,25','8,75','9,25','9,75','16,25'],a:1,e:'12,50 − 3,75 = 8,75.',n:2},
{s:'Um recenseador percorreu 1/4 do setor pela manhã e 2/5 à tarde. Que fração do setor falta percorrer?',o:['3/9','7/20','13/20','3/20','1/2'],a:1,e:'1/4 + 2/5 = 5/20 + 8/20 = 13/20. Falta 1 − 13/20 = 7/20.',n:3}
],
mt3:[
{s:'Um candidato acertou 24 de 30 questões. A razão entre acertos e total é',o:['1/5','4/5','5/4','3/4','6/5'],a:1,e:'24/30 = 4/5.',n:1},
{s:'Na proporção 3/x = 9/21, o valor de x é',o:['5','6','7','9','63'],a:2,e:'9x = 3 × 21 = 63 → x = 7.',n:1},
{s:'Dividindo 120 em partes diretamente proporcionais a 1, 2 e 3, a menor parte é',o:['10','20','30','40','60'],a:1,e:'1 + 2 + 3 = 6; 120 ÷ 6 = 20. Menor parte: 1 × 20 = 20.',n:2},
{s:'Um carro percorreu 180 km em 3 horas. Sua velocidade média foi de',o:['50 km/h','54 km/h','60 km/h','90 km/h','540 km/h'],a:2,e:'Velocidade = distância ÷ tempo = 180 ÷ 3 = 60 km/h.',n:1},
{s:'R$ 600,00 serão divididos em partes INVERSAMENTE proporcionais a 2 e 3. A maior parte é',o:['R$ 240,00','R$ 300,00','R$ 360,00','R$ 400,00','R$ 450,00'],a:2,e:'Inversamente a 2 e 3 = diretamente a 1/2 e 1/3, ou 3 e 2. 600 ÷ 5 = 120; maior = 3 × 120 = 360.',n:3},
{s:'Um suco é preparado na razão de 1 parte de concentrado para 4 de água. Com 2 L de concentrado, usa-se quanto de água?',o:['2 L','4 L','6 L','8 L','10 L'],a:3,e:'1 : 4 = 2 : x → x = 8 L.',n:1},
{s:'Numa turma de 40 alunos, a razão entre meninos e meninas é 3:5. O número de meninas é',o:['15','20','24','25','30'],a:3,e:'3 + 5 = 8 partes; 40 ÷ 8 = 5; meninas = 5 × 5 = 25.',n:2},
{s:'Se x/5 = 12/20, então x vale',o:['2','3','4','5','48'],a:1,e:'20x = 60 → x = 3.',n:1}
],
mt4:[
{s:'25% de 360 é',o:['36','72','90','120','250'],a:2,e:'25% = 1/4; 360 ÷ 4 = 90.',n:1},
{s:'18 é que porcentagem de 72?',o:['18%','20%','25%','30%','40%'],a:2,e:'18 ÷ 72 = 0,25 = 25%.',n:1},
{s:'5 máquinas fazem um serviço em 8 dias. Quantos dias 4 máquinas iguais levariam?',o:['6,4','7','9','10','12'],a:3,e:'Inversamente proporcional: 5 × 8 = 4 × x → x = 10 dias.',n:2},
{s:'Se 3 kg de feijão custam R$ 12,00, 7 kg custarão',o:['R$ 21,00','R$ 24,00','R$ 28,00','R$ 32,00','R$ 36,00'],a:2,e:'R$ 4,00 por kg; 7 × 4 = 28.',n:1},
{s:'Um produto de R$ 85,00 teve desconto de 20%. O preço final é',o:['R$ 17,00','R$ 65,00','R$ 68,00','R$ 70,00','R$ 75,00'],a:2,e:'85 × 0,80 = 68.',n:1},
{s:'O preço de um saco de ração subiu de R$ 40,00 para R$ 50,00. O aumento foi de',o:['10%','20%','25%','40%','50%'],a:2,e:'Aumento de 10 sobre 40: 10 ÷ 40 = 0,25 = 25%.',n:2},
{s:'Um recenseador visitou 45 dos 60 estabelecimentos do setor. Ele visitou',o:['45%','60%','70%','75%','80%'],a:3,e:'45 ÷ 60 = 0,75 = 75%.',n:1},
{s:'12% de 2.500 é',o:['30','120','250','300','3.000'],a:3,e:'0,12 × 2.500 = 300.',n:1}
],
mt5:[
{s:'A solução de 5x + 3 = 28 é',o:['3','4','5','6','7'],a:2,e:'5x = 25 → x = 5.',n:1},
{s:'A solução de 4(x − 2) = 2x + 6 é',o:['2','4','5','7','8'],a:3,e:'4x − 8 = 2x + 6 → 2x = 14 → x = 7.',n:2},
{s:'O dobro de um número, mais 7, é igual a 31. O número é',o:['10','12','14','19','24'],a:1,e:'2x + 7 = 31 → 2x = 24 → x = 12.',n:1},
{s:'A idade de um pai é o triplo da idade do filho, e a soma das idades é 48 anos. O filho tem',o:['10 anos','12 anos','14 anos','16 anos','36 anos'],a:1,e:'x + 3x = 48 → 4x = 48 → x = 12.',n:2},
{s:'O valor de x em x/2 + x/3 = 10 é',o:['5','6','10','12','60'],a:3,e:'MMC 6: 3x/6 + 2x/6 = 10 → 5x = 60 → x = 12.',n:3},
{s:'Pedro tem 15 anos a mais que João, e juntos somam 75 anos. João tem',o:['25 anos','30 anos','35 anos','45 anos','60 anos'],a:1,e:'x + (x + 15) = 75 → 2x = 60 → x = 30.',n:2},
{s:'O comprimento de um retângulo tem 4 m a mais que a largura, e o perímetro é 40 m. O comprimento mede',o:['8 m','10 m','12 m','16 m','18 m'],a:2,e:'2(L + L + 4) = 40 → 4L + 8 = 40 → L = 8; comprimento = 12 m.',n:3},
{s:'A solução de 7 − 2x = x − 8 é',o:['−5','1','3','5','15'],a:3,e:'7 + 8 = x + 2x → 15 = 3x → x = 5.',n:2}
],
mt6:[
{s:'350 cm correspondem a',o:['0,35 m','3,5 m','35 m','350 m','3.500 m'],a:1,e:'100 cm = 1 m → 350 ÷ 100 = 3,5 m.',n:1},
{s:'2,5 toneladas correspondem a',o:['25 kg','250 kg','2.500 kg','25.000 kg','250.000 kg'],a:2,e:'1 t = 1.000 kg → 2,5 × 1.000 = 2.500 kg.',n:1},
{s:'1,5 hora corresponde a',o:['15 min','50 min','90 min','105 min','150 min'],a:2,e:'1,5 × 60 = 90 minutos (1 h 30 min).',n:1},
{s:'4.500 m² correspondem a',o:['0,045 ha','0,45 ha','4,5 ha','45 ha','450 ha'],a:1,e:'1 ha = 10.000 m² → 4.500 ÷ 10.000 = 0,45 ha.',n:2},
{s:'750 mL somados a 1,25 L resultam em',o:['1,325 L','1,75 L','2 L','8,75 L','751,25 mL'],a:2,e:'750 mL = 0,75 L; 0,75 + 1,25 = 2 L.',n:2},
{s:'Uma área de 2 km² corresponde a',o:['2 ha','20 ha','200 ha','2.000 ha','20.000 ha'],a:2,e:'1 km² = 1.000.000 m² = 100 ha → 2 km² = 200 ha.',n:3},
{s:'135 minutos correspondem a',o:['1 h 35 min','2 h 05 min','2 h 15 min','2 h 35 min','1 h 55 min'],a:2,e:'135 = 120 + 15 → 2 h 15 min.',n:1},
{s:'0,8 m³ correspondem a',o:['8 L','80 L','800 L','8.000 L','0,8 L'],a:2,e:'1 m³ = 1.000 L → 0,8 × 1.000 = 800 L.',n:2}
],
mt7:[
{s:'A área de um quadrado de lado 12 m é',o:['24 m²','48 m²','120 m²','144 m²','1.440 m²'],a:3,e:'12 × 12 = 144 m².',n:1},
{s:'Um trapézio tem bases de 10 cm e 6 cm e altura de 4 cm. Sua área é',o:['20 cm²','24 cm²','32 cm²','40 cm²','64 cm²'],a:2,e:'(10 + 6) × 4 ÷ 2 = 32 cm².',n:2},
{s:'Usando π = 3,14, a área de um círculo de raio 10 m é',o:['31,4 m²','62,8 m²','314 m²','628 m²','3.140 m²'],a:2,e:'π × r² = 3,14 × 100 = 314 m².',n:2},
{s:'O perímetro de um triângulo equilátero de lado 7 cm é',o:['14 cm','21 cm','28 cm','49 cm','24,5 cm'],a:1,e:'Três lados iguais: 3 × 7 = 21 cm.',n:1},
{s:'Um terreno de 40 m por 25 m tem área, em hectares, de',o:['0,01 ha','0,1 ha','1 ha','10 ha','100 ha'],a:1,e:'40 × 25 = 1.000 m²; 1.000 ÷ 10.000 = 0,1 ha.',n:3},
{s:'Um reservatório tem 2 m de comprimento, 3 m de largura e 1,5 m de altura. Seu volume é',o:['6,5 m³','7,5 m³','9 m³','12 m³','90 m³'],a:2,e:'2 × 3 × 1,5 = 9 m³.',n:2},
{s:'Usando π = 3,14, o comprimento de uma circunferência de raio 5 cm é',o:['15,7 cm','31,4 cm','78,5 cm','10 cm','62,8 cm'],a:1,e:'C = 2 × π × r = 2 × 3,14 × 5 = 31,4 cm.',n:2},
{s:'Quantas lajotas quadradas de 0,5 m de lado são necessárias para cobrir um piso de 5 m por 4 m?',o:['20','40','60','80','100'],a:3,e:'Piso: 20 m². Lajota: 0,25 m². 20 ÷ 0,25 = 80.',n:3}
],
mt8:[
{s:'Produção de milho (sacas):\nSítio A: 120\nSítio B: 80\nSítio C: 200\nSítio D: 100\n\nA produção total dos quatro sítios é',o:['400','450','500','520','600'],a:2,e:'120 + 80 + 200 + 100 = 500 sacas.',n:1},
{s:'Produção de milho (sacas): A 120; B 80; C 200; D 100.\n\nA média de produção por sítio é',o:['100','120','125','150','200'],a:2,e:'500 ÷ 4 = 125 sacas.',n:1},
{s:'Produção de milho (sacas): A 120; B 80; C 200; D 100.\n\nO sítio C produziu que porcentagem do total?',o:['20%','25%','30%','40%','50%'],a:3,e:'200 ÷ 500 = 0,4 = 40%.',n:2},
{s:'Produção de milho (sacas): A 120; B 80; C 200; D 100.\n\nA diferença entre a maior e a menor produção é',o:['80','100','120','140','200'],a:2,e:'200 − 80 = 120 sacas.',n:1},
{s:'A moda do conjunto 2, 3, 3, 5, 7, 3, 8 é',o:['2','3','5','7','8'],a:1,e:'O 3 aparece três vezes: é a moda.',n:1},
{s:'A média de 6, 8 e 10 é',o:['6','7','8','9','24'],a:2,e:'(6 + 8 + 10) ÷ 3 = 24 ÷ 3 = 8.',n:1},
{s:'Num gráfico de setores, uma fatia de 25% corresponde a um ângulo de',o:['25°','45°','60°','90°','120°'],a:3,e:'25% de 360° = 90°.',n:2},
{s:'A mediana do conjunto 1, 3, 5, 7 é',o:['3','4','5','3,5','16'],a:1,e:'Número par de valores: média dos dois centrais, (3 + 5) ÷ 2 = 4.',n:3}
],
mt9:[
{s:'Num mapa na escala 1:100.000, 3,5 cm correspondem a',o:['350 m','3,5 km','35 km','350 km','0,35 km'],a:1,e:'3,5 × 100.000 = 350.000 cm = 3.500 m = 3,5 km.',n:2},
{s:'Num mapa na escala 1:20.000, uma distância real de 1 km aparece com',o:['0,5 cm','2 cm','5 cm','20 cm','50 cm'],a:2,e:'1 km = 100.000 cm; 100.000 ÷ 20.000 = 5 cm.',n:2},
{s:'A direção oposta ao oeste é o',o:['norte','sul','leste','nordeste','sudoeste'],a:2,e:'Oeste e leste são opostos.',n:1},
{s:'Uma pessoa caminha para o leste e vira à esquerda. Passa a seguir para o',o:['norte','sul','oeste','sudeste','sudoeste'],a:0,e:'Voltado para o leste, a esquerda fica ao norte.',n:2},
{s:'Croqui é',o:['um mapa oficial com escala exata','um desenho simplificado de um lugar ou caminho, com pontos de referência, sem precisão de escala','uma fotografia aérea','um tipo de gráfico de setores','uma tabela de coordenadas'],a:1,e:'O croqui é um esboço com referências, sem rigor de escala.',n:1},
{s:'Numa escala gráfica, 1 cm corresponde a 250 m. Um trecho de 6 cm corresponde a',o:['1 km','1,25 km','1,5 km','2,5 km','6 km'],a:2,e:'6 × 250 = 1.500 m = 1,5 km.',n:2},
{s:'Entre um mapa na escala 1:10.000 e outro na escala 1:100.000, o que mostra MAIS detalhes é o de',o:['1:100.000, pois o número é maior','1:10.000, pois cada centímetro representa uma área menor','ambos, igualmente','nenhum, pois escala não influencia','depende da legenda apenas'],a:1,e:'Em 1:10.000, 1 cm = 100 m; em 1:100.000, 1 cm = 1 km. Quanto menor o denominador, mais detalhe.',n:3}
]
});
