/* Matemática — Anexo III do Edital 03/2026 (itens I a VIII). Questões originais, estilo Cesgranrio. */
window.MODS = (window.MODS || []).concat([
{id:'mt1', d:'mt', t:'Números naturais, múltiplos e divisores', src:'Edital 03/2026, Anexo III – Matemática, item I',
lesson:[
['Ordem das operações',`<p>Resolva nesta ordem: <b>1)</b> parênteses, colchetes, chaves; <b>2)</b> potências; <b>3)</b> multiplicação e divisão (da esquerda para a direita); <b>4)</b> soma e subtração.</p>
<p>Ex.: 18 + 6 × 3 − 12 ÷ 4 = 18 + 18 − 3 = <b>33</b>.</p>`],
['Critérios de divisibilidade',`<ul><li><b>por 2:</b> termina em número par.</li><li><b>por 3:</b> soma dos algarismos divisível por 3 (2.451 → 2+4+5+1 = 12 ✔).</li><li><b>por 5:</b> termina em 0 ou 5.</li><li><b>por 9:</b> soma dos algarismos divisível por 9.</li><li><b>por 10:</b> termina em 0.</li></ul>`],
['MMC e MDC',`<p><b>MMC</b> (mínimo múltiplo comum): quando coisas <b>se repetem</b> e você quer saber quando <b>coincidem de novo</b>. MMC(12, 18) = 36.</p>
<p><b>MDC</b> (máximo divisor comum): quando quer <b>dividir em partes iguais, do maior tamanho possível</b>. MDC(48, 72) = 24.</p>
<div class="tip"><b>Como calcular:</b> fatore. 12 = 2²·3 e 18 = 2·3². MMC: todos os fatores com o maior expoente → 2²·3² = 36. MDC: só os comuns com o menor expoente → 2·3 = 6.</div>`]
],
resumo:['Parênteses → potência → × ÷ → + −.','Divisível por 3: soma dos algarismos.','MMC: quando volta a coincidir.','MDC: maior parte igual possível.'],
q:[
{s:'O valor de 18 + 6 × 3 − 12 ÷ 4 é',o:['21','30','33','45','69'],a:2,e:'Primeiro × e ÷: 6×3 = 18 e 12÷4 = 3. Depois: 18 + 18 − 3 = 33.',n:1},
{s:'Dois recenseadores voltam ao posto, um a cada 12 dias e o outro a cada 18 dias. Se hoje os dois estiveram no posto, voltarão a se encontrar lá daqui a',o:['6 dias','24 dias','30 dias','36 dias','216 dias'],a:3,e:'Eventos que se repetem e coincidem: MMC(12, 18) = 36 dias.',n:2},
{s:'Duas cordas de 48 m e 72 m serão cortadas em pedaços iguais, do maior tamanho possível, sem sobras. Cada pedaço medirá',o:['6 m','8 m','12 m','24 m','36 m'],a:3,e:'Maior parte igual possível: MDC(48, 72) = 24 m.',n:2},
{s:'Qual dos números abaixo é divisível por 3?',o:['1.234','2.452','2.451','5.002','7.111'],a:2,e:'2+4+5+1 = 12, que é divisível por 3. As outras somas: 10, 13, 7 e 10.',n:1},
{s:'Um recenseador visita 14 estabelecimentos por dia, 5 dias por semana. Em 3 semanas, visitará',o:['70','140','150','210','420'],a:3,e:'14 × 5 = 70 por semana; 70 × 3 = 210.',n:1}
]},

{id:'mt2', d:'mt', t:'Inteiros, frações e decimais', src:'Edital 03/2026, Anexo III – Matemática, item II',
lesson:[
['Números inteiros',`<p>Incluem os negativos (…, −2, −1, 0, 1, 2, …). Regras de sinal na multiplicação e divisão: sinais <b>iguais</b> dão <b>+</b>; sinais <b>diferentes</b> dão <b>−</b>. Menos com menos: −(−3) = +3.</p>`],
['Frações',`<ul><li><b>Somar/subtrair:</b> iguale os denominadores (use o MMC). 3/4 + 1/6 = 9/12 + 2/12 = 11/12.</li>
<li><b>Multiplicar:</b> numerador × numerador, denominador × denominador.</li>
<li><b>Dividir:</b> mantenha a primeira e multiplique pelo inverso da segunda.</li>
<li><b>Fração de um número:</b> 2/3 de 180 = 180 ÷ 3 × 2 = 120.</li></ul>`],
['Decimais',`<p>Na multiplicação, conte as casas decimais: 0,25 × 1,2 → 25 × 12 = 300, com 3 casas → 0,300 = <b>0,3</b>.</p>
<p>Para comparar frações, transforme em decimal: 2/3 ≈ 0,667; 5/8 = 0,625.</p>`]
],
resumo:['Sinais iguais: +. Diferentes: −.','Frações: iguale denominadores para somar.','Fração de número: divide pelo de baixo, multiplica pelo de cima.','Compare convertendo para decimal.'],
q:[
{s:'O resultado de −8 + 5 − (−3) é',o:['−6','−3','0','6','16'],a:2,e:'−8 + 5 = −3; −3 − (−3) = −3 + 3 = 0.',n:1},
{s:'3/4 + 1/6 é igual a',o:['4/10','4/24','11/12','5/6','1'],a:2,e:'MMC(4, 6) = 12: 9/12 + 2/12 = 11/12.',n:2},
{s:'Um produtor vendeu 2/3 de uma colheita de 180 sacas. Ele vendeu',o:['60 sacas','90 sacas','100 sacas','120 sacas','150 sacas'],a:3,e:'180 ÷ 3 = 60; 60 × 2 = 120 sacas.',n:1},
{s:'O produto 0,25 × 1,2 é igual a',o:['0,03','0,3','3','0,0300','30'],a:1,e:'25 × 12 = 300; com 3 casas decimais: 0,300 = 0,3.',n:2},
{s:'Às 6 h a temperatura era de −3 °C e, ao meio-dia, havia subido 9 °C. A temperatura ao meio-dia era',o:['−12 °C','−6 °C','3 °C','6 °C','12 °C'],a:3,e:'−3 + 9 = 6 °C.',n:1},
{s:'O maior dos números a seguir é',o:['3/5','5/8','0,65','2/3','0,7'],a:4,e:'Em decimal: 0,6; 0,625; 0,65; ≈0,667; 0,7. O maior é 0,7.',n:2}
]},

{id:'mt3', d:'mt', t:'Razão, proporção e divisão proporcional', src:'Edital 03/2026, Anexo III – Matemática, item III',
lesson:[
['Razão',`<p>Razão é uma <b>divisão</b> que compara duas quantidades: "16 homens para 24 mulheres" → 16/24 = <b>2/3</b>.</p>`],
['Proporção',`<p>Igualdade entre duas razões: a/b = c/d. Propriedade fundamental: <b>a × d = b × c</b> (multiplicar cruzado).</p>
<p>x/12 = 5/4 → 4x = 60 → x = 15.</p>`],
['Divisão proporcional',`<p>Dividir R$ 900 em partes proporcionais a 2 e 3:</p>
<ol><li>Some as partes: 2 + 3 = 5.</li><li>Valor de cada parte: 900 ÷ 5 = 180.</li><li>Multiplique: 2 × 180 = 360 e 3 × 180 = 540.</li></ol>
<div class="tip">Ângulos de um triângulo somam 180°. Se são proporcionais a 2, 3 e 4: 180 ÷ 9 = 20 → 40°, 60° e 80°.</div>`]
],
resumo:['Razão = divisão que compara.','Proporção: multiplique cruzado.','Divisão proporcional: soma as partes, divide, multiplica.'],
q:[
{s:'Numa turma de 40 alunos, 16 são homens. A razão entre o número de homens e o de mulheres é',o:['2/5','2/3','3/2','16/40','5/2'],a:1,e:'Mulheres = 40 − 16 = 24. Razão: 16/24 = 2/3.',n:2},
{s:'Na proporção x/12 = 5/4, o valor de x é',o:['9','10','12','15','48'],a:3,e:'4x = 12 × 5 = 60 → x = 15.',n:1},
{s:'Dois sócios dividirão R$ 900,00 em partes proporcionais a 2 e 3. A maior parte é',o:['R$ 360,00','R$ 450,00','R$ 500,00','R$ 540,00','R$ 600,00'],a:3,e:'2 + 3 = 5 partes; 900 ÷ 5 = 180; maior: 3 × 180 = 540.',n:2},
{s:'Os ângulos internos de um triângulo são proporcionais a 2, 3 e 4. O maior ângulo mede',o:['40°','60°','80°','90°','100°'],a:2,e:'Soma dos ângulos = 180°. 180 ÷ (2+3+4) = 20; maior = 4 × 20 = 80°.',n:3},
{s:'Com 3 kg de ração, um produtor alimenta 12 galinhas por dia. A quantidade de ração por galinha, por dia, é',o:['0,25 kg','0,3 kg','0,4 kg','2,5 kg','4 kg'],a:0,e:'3 ÷ 12 = 0,25 kg (250 g) por galinha.',n:1}
]},

{id:'mt4', d:'mt', t:'Regra de três e porcentagem', src:'Edital 03/2026, Anexo III – Matemática, item III',
lesson:[
['Regra de três simples',`<p><b>Diretamente proporcional:</b> uma grandeza aumenta, a outra também. Multiplique cruzado.</p>
<p>4 recenseadores → 60 visitas; 7 recenseadores → x. 4x = 7 × 60 → x = 105.</p>
<p><b>Inversamente proporcional:</b> uma aumenta, a outra diminui (mais trabalhadores, menos dias). Multiplique <b>na linha</b>: 6 × 10 = 15 × x → x = 4.</p>`],
['Porcentagem',`<ul><li>x% = x/100. 30% de 200 = 0,30 × 200 = 60.</li>
<li><b>Aumento</b> de 15%: multiplique por 1,15. <b>Desconto</b> de 20%: multiplique por 0,80.</li>
<li><b>Que % é?</b> parte ÷ total × 100. Desconto de 40 em 250 → 40/250 = 0,16 = 16%.</li>
<li><b>Valor total a partir da %:</b> 30% de x = 96 → x = 96 ÷ 0,30 = 320.</li></ul>
<div class="tip">Aumentar 10% e depois descontar 10% <b>não</b> volta ao valor inicial: 1,10 × 0,90 = 0,99 → fica 1% menor.</div>`]
],
resumo:['Direta: cruzado. Inversa: na linha.','Aumento: × (1 + taxa). Desconto: × (1 − taxa).','% = parte ÷ total × 100.'],
q:[
{s:'4 recenseadores visitam 60 estabelecimentos por dia. Mantido o ritmo, 7 recenseadores visitarão',o:['84','95','100','105','120'],a:3,e:'Diretamente proporcional: 4x = 7 × 60 = 420 → x = 105.',n:1},
{s:'6 trabalhadores colhem uma lavoura em 10 dias. Com 15 trabalhadores, no mesmo ritmo, a colheita levará',o:['3 dias','4 dias','5 dias','25 dias','6 dias'],a:1,e:'Inversamente proporcional: 6 × 10 = 15 × x → x = 60 ÷ 15 = 4 dias.',n:2},
{s:'Um produto que custava R$ 250,00 foi vendido por R$ 210,00. O desconto foi de',o:['12%','14%','16%','18%','40%'],a:2,e:'Desconto = 40. 40 ÷ 250 = 0,16 = 16%.',n:2},
{s:'Um salário de R$ 1.200,00 teve aumento de 15%. O novo salário é',o:['R$ 1.215,00','R$ 1.320,00','R$ 1.350,00','R$ 1.380,00','R$ 1.800,00'],a:3,e:'1.200 × 1,15 = 1.380.',n:1},
{s:'Pedro tem R$ 96,00, o que corresponde a 30% da quantia de Ana. Ana tem',o:['R$ 28,80','R$ 126,00','R$ 288,00','R$ 320,00','R$ 960,00'],a:3,e:'0,30 × x = 96 → x = 96 ÷ 0,3 = 320.',n:2},
{s:'Um preço sofreu aumento de 10% e, em seguida, desconto de 10%. Em relação ao preço inicial, o preço final é',o:['igual','1% maior','1% menor','10% menor','20% menor'],a:2,e:'1,10 × 0,90 = 0,99: o preço final é 99% do inicial, ou seja, 1% menor.',n:3}
]},

{id:'mt5', d:'mt', t:'Equações do 1º grau', src:'Edital 03/2026, Anexo III – Matemática, item IV',
lesson:[
['Resolver é isolar o x',`<p>O que está somando passa subtraindo; o que multiplica passa dividindo (e vice-versa).</p>
<p>3x − 7 = 2x + 5 → 3x − 2x = 5 + 7 → <b>x = 12</b>.</p>
<p>2(x + 4) = 3x − 1 → 2x + 8 = 3x − 1 → 8 + 1 = 3x − 2x → <b>x = 9</b>.</p>`],
['Montando o problema',`<ol><li>Chame o que não sabe de <b>x</b>.</li><li>Traduza o texto: "o dobro" = 2x; "a terça parte" = x/3; "consecutivos" = x e x + 1.</li><li>Resolva e <b>confira</b> no enunciado.</li></ol>
<div class="tip"><b>Galinhas e porcos:</b> 30 cabeças e 80 pés. Se p = porcos, galinhas = 30 − p. Pés: 2(30 − p) + 4p = 80 → 60 + 2p = 80 → p = 10.</div>`]
],
resumo:['Passe termos trocando a operação.','Dobro = 2x; terça parte = x/3.','Confira a resposta no problema.'],
q:[
{s:'A solução da equação 3x − 7 = 2x + 5 é',o:['−2','2','5','12','−12'],a:3,e:'3x − 2x = 5 + 7 → x = 12.',n:1},
{s:'A solução de 2(x + 4) = 3x − 1 é',o:['3','5','7','9','11'],a:3,e:'2x + 8 = 3x − 1 → 9 = x.',n:2},
{s:'A soma de dois números naturais consecutivos é 85. O maior deles é',o:['41','42','43','44','45'],a:2,e:'x + (x + 1) = 85 → 2x = 84 → x = 42. O maior é 43.',n:2},
{s:'O número x tal que x/3 + 4 = 10 é',o:['2','6','14','18','42'],a:3,e:'x/3 = 6 → x = 18.',n:1},
{s:'Num sítio há galinhas e porcos, num total de 30 cabeças e 80 pés. O número de porcos é',o:['5','10','15','20','25'],a:1,e:'Galinhas = 30 − p. 2(30 − p) + 4p = 80 → 60 + 2p = 80 → p = 10.',n:3}
]},

{id:'mt6', d:'mt', t:'Medidas e conversões', src:'Edital 03/2026, Anexo III – Matemática, item V',
lesson:[
['Comprimento e massa',`<p>km → hm → dam → <b>m</b> → dm → cm → mm: cada degrau à direita, <b>× 10</b>.</p>
<p>2,5 km = 2.500 m. 1 kg = 1.000 g: 1.750 g = 1,75 kg.</p>`],
['Superfície (área)',`<p>Cada degrau vale <b>× 100</b>: 1 m² = 10.000 cm².</p>
<p><b>Hectare (ha)</b>, muito usado no campo: <b>1 ha = 10.000 m²</b> (um quadrado de 100 m × 100 m).</p>`],
['Volume e capacidade',`<p>Cada degrau vale <b>× 1.000</b>. Relações-chave: <b>1 dm³ = 1 L</b> e <b>1 m³ = 1.000 L</b>. 1.000 cm³ = 1 L.</p>`],
['Tempo',`<p>1 h = 60 min; 1 min = 60 s; 1 dia = 24 h. 3 h 45 min = 180 + 45 = 225 min. Atenção: 1,5 h = 1 h 30 min (não 1 h 50 min!).</p>`]
],
resumo:['Comprimento ×10; área ×100; volume ×1.000.','1 ha = 10.000 m².','1 m³ = 1.000 L; 1 dm³ = 1 L.','1,5 h = 1 h 30 min.'],
q:[
{s:'2,5 km correspondem a',o:['25 m','250 m','2.500 m','25.000 m','0,25 m'],a:2,e:'1 km = 1.000 m → 2,5 × 1.000 = 2.500 m.',n:1},
{s:'Uma propriedade tem 3,2 hectares. Em metros quadrados, sua área é',o:['320 m²','3.200 m²','32.000 m²','320.000 m²','3.200.000 m²'],a:2,e:'1 ha = 10.000 m² → 3,2 × 10.000 = 32.000 m².',n:2},
{s:'Uma caixa-d\'água tem 2,4 m³. Sua capacidade, em litros, é',o:['24','240','2.400','24.000','240.000'],a:2,e:'1 m³ = 1.000 L → 2,4 × 1.000 = 2.400 L.',n:1},
{s:'3 horas e 45 minutos equivalem a',o:['185 min','195 min','215 min','225 min','345 min'],a:3,e:'3 × 60 = 180; 180 + 45 = 225 min.',n:1},
{s:'Somando 1.750 g e 2,3 kg, obtém-se',o:['1,773 kg','4,05 kg','4,5 kg','19,8 kg','40,5 kg'],a:1,e:'1.750 g = 1,75 kg; 1,75 + 2,3 = 4,05 kg.',n:2},
{s:'Uma caixa em forma de paralelepípedo mede 30 cm × 40 cm × 50 cm. Sua capacidade é de',o:['6 L','60 L','600 L','6.000 L','120 L'],a:1,e:'30 × 40 × 50 = 60.000 cm³. Como 1.000 cm³ = 1 L → 60 L.',n:3}
]},

{id:'mt7', d:'mt', t:'Áreas, perímetros e volumes', src:'Edital 03/2026, Anexo III – Matemática, item VI',
lesson:[
['Perímetro',`<p>É o <b>contorno</b>: soma de todos os lados. Retângulo 50 m × 30 m → 2 × (50 + 30) = 160 m. (É quanto de cerca você precisa.)</p>`],
['Áreas',`<ul><li><b>Retângulo:</b> base × altura.</li><li><b>Quadrado:</b> lado × lado.</li><li><b>Triângulo:</b> (base × altura) ÷ 2.</li><li><b>Trapézio:</b> (base maior + base menor) × altura ÷ 2.</li><li><b>Círculo:</b> π × r² (use π ≈ 3,14).</li></ul>`],
['Volumes',`<ul><li><b>Paralelepípedo:</b> comprimento × largura × altura.</li><li><b>Cubo:</b> aresta³.</li></ul>
<div class="tip">Se "a altura é o dobro da base" e o perímetro é 60: 2(b + 2b) = 60 → 6b = 60 → b = 10, altura 20, área 200.</div>`]
],
resumo:['Perímetro = contorno (cerca).','Área retângulo = b × h; triângulo = b × h ÷ 2.','Círculo = π r².','Volume = c × l × h.'],
q:[
{s:'Um terreno retangular mede 50 m por 30 m. Para cercá-lo com uma volta de arame, são necessários',o:['80 m','110 m','160 m','1.500 m','3.000 m'],a:2,e:'Perímetro = 2 × (50 + 30) = 160 m.',n:1},
{s:'A área do terreno de 50 m por 30 m é',o:['80 m²','160 m²','800 m²','1.500 m²','15.000 m²'],a:3,e:'50 × 30 = 1.500 m².',n:1},
{s:'Um quadrado tem perímetro de 36 cm. Sua área é',o:['36 cm²','72 cm²','81 cm²','144 cm²','1.296 cm²'],a:2,e:'Lado = 36 ÷ 4 = 9 cm; área = 9 × 9 = 81 cm².',n:2},
{s:'Um retângulo tem altura igual ao dobro da base e perímetro de 60 cm. Sua área é',o:['100 cm²','150 cm²','200 cm²','400 cm²','600 cm²'],a:2,e:'2(b + 2b) = 60 → b = 10, altura = 20; área = 200 cm².',n:3},
{s:'Um triângulo tem base de 10 m e altura de 6 m. Sua área é',o:['16 m²','30 m²','60 m²','32 m²','120 m²'],a:1,e:'(10 × 6) ÷ 2 = 30 m².',n:1},
{s:'Um tanque cúbico tem aresta de 2 m. Cheio, ele comporta',o:['8 L','800 L','2.000 L','6.000 L','8.000 L'],a:4,e:'Volume = 2³ = 8 m³ = 8 × 1.000 = 8.000 L.',n:2}
]},

{id:'mt8', d:'mt', t:'Tabelas, gráficos e quadros', src:'Edital 03/2026, Anexo III – Matemática, item VII',
lesson:[
['Leia o que o gráfico mostra',`<p>Antes de calcular, olhe: <b>título</b>, <b>unidade</b> (litros? mil toneladas? %?), <b>eixos</b> e <b>legenda</b>. Muita questão erra só por trocar a unidade.</p>`],
['Tipos de gráfico',`<ul><li><b>Linhas:</b> evolução ao longo do tempo.</li><li><b>Barras/colunas:</b> comparar categorias.</li><li><b>Setores (pizza):</b> partes de um todo; 100% = 360°, então 1% = 3,6°.</li></ul>`],
['Medidas de resumo',`<ul><li><b>Média:</b> soma ÷ quantidade.</li><li><b>Mediana:</b> o valor do meio, com os dados <b>em ordem</b>.</li><li><b>Moda:</b> o valor que mais aparece.</li></ul>
<div class="tip">Exemplo: 3, 5, 5, 7, 10 → média 6, mediana 5, moda 5.</div>`]
],
resumo:['Confira título e unidade.','Linhas: tempo. Barras: comparação. Setores: partes do todo.','1% do círculo = 3,6°.','Mediana exige dados em ordem.'],
q:[
{s:'Produção de leite de um sítio (litros):\nJaneiro: 1.200\nFevereiro: 1.500\nMarço: 900\nAbril: 1.400\n\nA média mensal de produção foi de',o:['1.150 L','1.200 L','1.250 L','1.300 L','5.000 L'],a:2,e:'Total = 5.000 L; 5.000 ÷ 4 = 1.250 L.',n:1},
{s:'Com os dados de leite (Jan 1.200; Fev 1.500; Mar 900; Abr 1.400 litros), a produção de fevereiro corresponde a que percentual do total dos 4 meses?',o:['15%','25%','30%','35%','50%'],a:2,e:'1.500 ÷ 5.000 = 0,30 = 30%.',n:2},
{s:'Num gráfico de setores, a soja representa 40% da área plantada. O ângulo do setor da soja é',o:['40°','90°','120°','144°','160°'],a:3,e:'40% de 360° = 0,4 × 360 = 144°.',n:2},
{s:'A mediana dos valores 4, 8, 6, 10 e 2 é',o:['2','4','6','8','10'],a:2,e:'Em ordem: 2, 4, 6, 8, 10. O valor do meio é 6.',n:2},
{s:'Para mostrar a evolução da população de um município de 1970 a 2020, o gráfico mais adequado é o de',o:['setores','linhas','pictograma de partes','dispersão sem tempo','tabela de dupla entrada'],a:1,e:'O gráfico de linhas é o mais indicado para variação ao longo do tempo.',n:1}
]},

{id:'mt9', d:'mt', t:'Mapas, croquis e escalas', src:'Edital 03/2026, Anexo III – Matemática, item VIII',
lesson:[
['Escala numérica',`<p><b>1 : 25.000</b> → 1 cm no mapa = 25.000 cm no real = 250 m.</p>
<p><b>Distância real</b> = mapa × denominador. <b>Escala</b> = real (em cm) ÷ mapa (em cm).</p>
<p>3 km reais = 300.000 cm, desenhados em 6 cm → 300.000 ÷ 6 = 50.000 → escala 1:50.000.</p>`],
['Escala gráfica',`<p>Uma barrinha mostra quanto vale um trecho: se 2 cm = 1 km, então 7 cm = 3,5 km.</p>`],
['Direções e croquis',`<p>Rosa dos ventos: N, S, L (leste), O (oeste) e os colaterais NE, NO, SE, SO. O oposto de NE é <b>SO</b>.</p>
<p>Andando para o <b>norte</b>, sua direita é o <b>leste</b> e sua esquerda é o <b>oeste</b>.</p>
<p><b>Croqui</b> é um desenho simplificado do caminho ou do lugar, com pontos de referência, sem precisão de escala.</p>`]
],
resumo:['Real = mapa × denominador.','Escala = real ÷ mapa (mesma unidade!).','Indo para o norte, direita = leste.','Oposto de NE = SO.'],
q:[
{s:'Num mapa na escala 1:25.000, dois pontos estão a 8 cm. A distância real é',o:['200 m','800 m','2 km','20 km','25 km'],a:2,e:'8 × 25.000 = 200.000 cm = 2.000 m = 2 km.',n:2},
{s:'Uma estrada de 3 km aparece com 6 cm num mapa. A escala do mapa é',o:['1:500','1:5.000','1:50.000','1:500.000','1:18.000'],a:2,e:'3 km = 300.000 cm; 300.000 ÷ 6 = 50.000 → 1:50.000.',n:3},
{s:'Na rosa dos ventos, a direção oposta ao nordeste (NE) é',o:['noroeste','sudeste','sudoeste','sul','oeste'],a:2,e:'NE fica entre norte e leste; o oposto fica entre sul e oeste: sudoeste (SO).',n:1},
{s:'Um recenseador caminha para o norte e vira à direita. Ele passa a seguir para o',o:['sul','leste','oeste','noroeste','sudoeste'],a:1,e:'Quem está voltado para o norte tem o leste à direita.',n:2},
{s:'Na escala gráfica de um croqui, 2 cm representam 1 km. Um trecho de 7 cm representa',o:['2 km','3 km','3,5 km','7 km','14 km'],a:2,e:'1 cm = 0,5 km → 7 cm = 3,5 km.',n:2}
]}
]);
