// L88 · La ley de Yerkes-Dodson (estilo B; reglas 15, 20, 21, 24)
// Idea visual: dos barras, PRESIÓN y RENDIMIENTO; mientras la presión sube un poco, el rendimiento sube; cuando la
// presión se pasa, el rendimiento se hunde y el muñeco se bloquea. En el concepto se dibuja la curva en U invertida y
// una bola la recorre: sube, llega al punto justo (moneda amarilla) y se hunde.
// Contador que suma: el año 1908 rueda. Algo que se rellena por punto: el plazo con margen hasta la ENTREGA, las casillas
// de lo rutinario frente a la barra de lo difícil, y la tarea enorme que se parte en diez piezas que se marcan.
// Regla 20: «Lo necesito ya.» va en bocadillo del jefe (gris) durante el gancho; la voz solo narra.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.25 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(2, 17), gap: 70, y: 360 } });

// «La primera: // …» → T en «La», S en la primera palabra del punto
const N = [3, 5, 7].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(9, 0) - 0.1;   // resumen
const ROJO = '#e4574f';
const GRIS = '#9a9c9b';
const AM = '#e6ce46';

E.camara([
  [0, [0, -380, 1.04]], [w(0, 6), [10, -385, 1.06]], [w(0, 10), [-15, -390, 1.07]], [w(1, 0), [0, -380, 1.02]], [w(1, 8), [10, -385, 1.04]],
  [w(1, 17), [-10, -390, 1.06]], [w(2, 0), [0, -380, 1.02]], [w(2, 12), [15, -388, 1.05]], [w(2, 17), [0, -385, 1.04]], [N[0].T, [10, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(4, 0), [15, -385, 1.04]], [w(4, 5), [-10, -385, 1.05]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(6, 0), [-15, -385, 1.04]], [w(6, 7), [15, -385, 1.05]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(8, 0), [-10, -385, 1.04]], [w(8, 4), [10, -385, 1.05]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// ---------- gancho ----------
// 0: Un(0) poco(1) de(2) presión(3) te(4) hace(5) rendir(6) más(7) Demasiada(8) te(9) bloquea(10)   [bocadillo del jefe «Lo necesito ya.»]
// fotograma 0: el muñeco trabaja, el jefe le señala y las dos barras ya se mueven; «demasiada»: le caen papeles y se bloquea
E.figura('yo', { t0: 0, t1: w(1, 0), sale: 0.25, x: -330, talla: 360, cara: true,
  poses: [[0, 'coger'], [w(0, 3), 'levantar'], [w(0, 6), 'celebrar'], [w(0, 8), 'encoger'], [w(0, 10), 'manos_cabeza']],
  sonrisa: [[0, 0.4], [w(0, 3), 1], [w(0, 6), 1.5], [w(0, 8), -0.4], [w(0, 10), -1.5]] });
E.figura('jefe0', { t0: 0, t1: w(1, 0), sale: 0.25, x: 390, talla: 340, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'senalar'], [w(0, 3), 'de_pie'], [w(0, 8), 'senalar']], sonrisa: [[0, -0.3], [w(0, 8), -0.8]] });
E.obj('bocaH', 'bocadillo', { t0: 0, t1: w(0, 10), sale: 0.2, x: 310, y: -450, w: 290, h: 76, texto: 'Lo necesito ya.', size: 30,
  on: [[0, 0.3], [0.5, 1]], caja: [-145, -38, 290, 102] });
E.obj('presH', 'relleno', { t0: 0, t1: w(1, 0), sale: 0.2, x: -10, y: -470, w: 250, h: 26, rotulo: 'PRESIÓN',
  f: [[0, 0.12], [w(0, 3) + 0.2, 0.42, 'out'], [w(0, 8), 0.42], [w(0, 8) + 0.5, 1, 'out']], caja: [-125, -47, 250, 60] });
E.obj('rendH', 'relleno', { t0: 0, t1: w(1, 0), sale: 0.2, x: -10, y: -340, w: 250, h: 26, rotulo: 'RENDIMIENTO',
  f: [[0, 0.15], [w(0, 7) + 0.2, 0.85, 'out'], [w(0, 9), 0.85], [w(0, 10) + 0.3, 0.08, 'inout']], caja: [-125, -47, 250, 60] });
E.sfx(0.1, 'fill'); E.sfx(w(0, 3), 'fill');
E.obj('chRend', 'chispas', { t0: w(0, 7) + 0.2, t1: w(0, 7) + 0.9, x: 80, y: -340, r0: 40, r1: 110, inspeccion: false });
E.golpe(w(0, 7) + 0.2, 0.03);
E.obj('papeles0', 'papeles', { t0: w(0, 8) - 0.1, t1: w(1, 0), sale: 0.25, x: 40, y: -14, n: 7, k: [[w(0, 8), 0], [w(0, 10) + 0.2, 7, 'lin']], caja: [-95, -125, 190, 135] });
E.obj('maraña0', 'maraña', { t0: w(0, 10) - 0.1, t1: w(1, 0), sale: 0.25, x: -330, y: -430, r: 42, p: [[w(0, 10) - 0.1, 0], [wf(0, -1) + 0.2, 1, 'out']],
  rot: [[w(0, 10), 0], [w(1, 0), 0.8, 'lin']], caja: [-58, -34, 116, 68] });
E.temblor(w(0, 10), 14, 0.45); E.golpe(w(0, 10), 0.05); E.sfx(w(0, 10), 'thud');

// 1: Se(0) llama(1) ley(2) de(3) Yerkes-Dodson(4) Dos(5) psicólogos(6) lo(7) vieron(8) en(9) 1908(10) con(11) ratones(12)
//    con(13) algo(14) de(15) presión(16) aprendían(17) mejor(18) con(19) demasiada(20) peor(21)
E.figura('yo1', { t0: w(1, 0) - 0.05, t1: w(2, 0), sale: 0.25, x: -360, talla: 400, cara: true,
  poses: [[0, 'de_pie'], [w(1, 2), 'senalar'], [w(1, 5), 'ofrecer'], [w(1, 10), 'senalar'], [w(1, 13), 'pensar'], [w(1, 17), 'celebrar'], [w(1, 20), 'encoger'], [w(1, 21), 'triste']],
  sonrisa: [[0, 0.4], [w(1, 2), 0.8], [w(1, 17), 1.4], [w(1, 20), -0.4], [w(1, 21), -1.2]] });
E.obj('rotYD', 'rotulo', { t0: w(1, 2) - 0.1, t1: w(1, 5), sale: 0.25, x: 140, y: -440, texto: 'LEY DE YERKES-DODSON', size: 34, col: AM, peso: 700, pop: true, caja: [-260, -20, 520, 40] });
E.obj('chYD', 'chispas', { t0: w(1, 4) + 0.3, t1: w(1, 4) + 1.1, x: 140, y: -440, r0: 120, r1: 240, inspeccion: false });
E.golpe(w(1, 4) + 0.3, 0.04);
E.obj('pulsoYD', 'pulso', { t0: w(1, 4) + 0.3, t1: w(1, 4) + 0.9, x: 140, y: -440, r0: 60, r1: 200, inspeccion: false });
// «Dos psicólogos lo vieron en 1908 con ratones»: llegan dos psicólogos (gris) y el año rueda
[{ id: 'psi1', x: 300 }, { id: 'psi2', x: 420 }].forEach((q, i) => E.figura(q.id, { t0: w(1, 5) - 0.1 + i * 0.15, t1: w(2, 0), sale: 0.25, x: q.x, talla: 290, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(1, 8), i ? 'pensar' : 'senalar'], [w(1, 17), 'celebrar'], [w(1, 20), 'encoger']], sonrisa: [[0, 0.6], [w(1, 20), -0.6]] }));
E.obj('anio', 'contador', { t0: w(1, 5), t1: w(1, 13), sale: 0.2, x: 30, y: -420, size: 110, miles: false, pop: true,
  v: [[w(1, 7), 0], [w(1, 10) + 0.45, 1908, 'out']], barrido: [w(1, 10) + 0.5], caja: [-150, -55, 300, 110] });
E.obj('chAnio', 'chispas', { t0: w(1, 10) + 0.45, t1: w(1, 10) + 1.2, x: 30, y: -420, r0: 140, r1: 230, inspeccion: false });
E.golpe(w(1, 10) + 0.45, 0.04);
E.obj('rotRat', 'rotulo', { t0: w(1, 12) - 0.1, t1: w(1, 13) - 0.15, sale: 0.15, x: 30, y: -310, texto: 'CON RATONES', size: 28, col: GRIS, pop: true, caja: [-110, -16, 220, 32] });
// «con algo de presión aprendían mejor; con demasiada, peor»: la presión sube y lo aprendido sube y luego cae
E.obj('presR', 'relleno', { t0: w(1, 13) + 0.05, t1: w(2, 0) - 0.2, sale: 0.2, x: 20, y: -300, w: 300, h: 34, pop: true, rotulo: 'PRESIÓN',
  f: [[w(1, 14), 0], [w(1, 16) + 0.2, 0.45, 'out'], [w(1, 19), 0.45], [w(1, 20) + 0.4, 1, 'out']], caja: [-150, -51, 300, 68] });
E.obj('aprR', 'relleno', { t0: w(1, 13) + 0.1, t1: w(2, 0) - 0.2, sale: 0.2, x: 20, y: -440, w: 300, h: 34, pop: true, rotulo: 'APRENDÍAN',
  f: [[w(1, 16), 0.1], [w(1, 18) + 0.3, 0.9, 'out'], [w(1, 20), 0.9], [w(1, 21) + 0.3, 0.15, 'inout']], caja: [-150, -51, 300, 68] });
E.sfx(w(1, 14), 'fill'); E.sfx(w(1, 16), 'fill');
E.obj('chApr', 'chispas', { t0: w(1, 18) + 0.3, t1: w(1, 18) + 1.0, x: 120, y: -440, r0: 50, r1: 120, inspeccion: false });
E.temblor(w(1, 21), 12, 0.4); E.sfx(w(1, 21), 'thud');

// 2: El(0) rendimiento(1) sube(2) con(3) la(4) presión(5) hasta(6) que(7) esta(8) pasa(9) de(10) cierto(11) punto(12) y(13) entonces(14)
//    se(15) hunde(16) Tres(17) reglas(18) para(19) quedarte(20) en(21) el(22) punto(23) justo(24)
// la curva en U invertida se dibuja a la vez que una bola la recorre; en el punto justo aparece la moneda amarilla
const X1 = -130, X2 = 430, YB = -90, YP = -420, MY = 2 * YP - YB;
const curva = u => [X1 + (X2 - X1) * u, (1 - u) * (1 - u) * YB + 2 * (1 - u) * u * MY + u * u * YB];
const BEND = (MY - YB) / (X2 - X1);
const U1 = [w(2, 1), w(2, 12) + 0.2], U2 = [w(2, 15), w(2, 16) + 0.5];
const uk = [[0, 0], [U1[0], 0], [U1[1], 0.5, 'inout'], [U2[0], 0.5], [U2[1], 0.97, 'in']];
const bx = [], by = [];
for (let i = 0; i <= 10; i++) { const u = i / 10 * 0.5; const a = U1[0] + (U1[1] - U1[0]) * (i / 10); const [x, y] = curva(u); bx.push([a, x]); by.push([a, y]); }
for (let i = 1; i <= 10; i++) { const u = 0.5 + i / 10 * 0.47; const a = U2[0] + (U2[1] - U2[0]) * (i / 10); const [x, y] = curva(u); bx.push([a, x]); by.push([a, y]); }
E.figura('yo2', { t0: w(2, 0) - 0.05, t1: fin(0), x: -370, talla: 420, cara: true,
  poses: [[0, 'de_pie'], [w(2, 1), 'senalar'], [w(2, 2), 'levantar'], [w(2, 11), 'celebrar'], [w(2, 15), 'manos_cabeza'], [w(2, 17), 'pensar'], [w(2, 20), 'senalar']],
  sonrisa: [[0, 0.4], [w(2, 2), 1], [w(2, 11), 1.5], [w(2, 15), -1.3], [w(2, 17), 0.2], [w(2, 20), 1]] });
E.obj('eje', 'flecha', { t0: w(2, 0) - 0.05, t1: fin(0), de: [X1 - 30, YB + 30], hasta: [X2 + 50, YB + 30], curva: 0, col: '#56605a', w: 3, p: [[w(2, 0), 0], [w(2, 1) + 0.2, 1, 'out']], inspeccion: false });
E.obj('rotEjeP', 'rotulo', { t0: w(2, 4), t1: fin(0), x: 360, y: -30, texto: 'PRESIÓN', size: 24, col: GRIS, pop: true, caja: [-70, -14, 140, 28] });
E.obj('rotEjeR', 'rotulo', { t0: w(2, 1) - 0.1, t1: fin(0), x: 150, y: -490, texto: 'RENDIMIENTO', size: 24, col: GRIS, pop: true, caja: [-100, -14, 200, 28] });
E.obj('curvaYD', 'flecha', { t0: w(2, 1) - 0.1, t1: fin(0), de: [X1, YB], hasta: [X2, YB], curva: BEND, col: AM, w: 6, punta: false, p: uk, inspeccion: false });
E.obj('bolaYD', 'bola', { t0: w(2, 1) - 0.1, t1: w(2, 23), sale: 0.2, x: bx, y: by, r: 16, inspeccion: false,
  luz: [[0, 1], [U2[0], 1], [U2[1], 0.45]] });
E.sfx(w(2, 2), 'fill');
// «cierto punto»: línea discontinua bajo la cima y onda; «se hunde»: temblor
E.obj('guia', 'flecha', { t0: w(2, 11), t1: fin(0), de: [150, YP + 30], hasta: [150, YB + 30], curva: 0, col: '#56605a', w: 3, discontinua: true, punta: false,
  p: [[w(2, 11), 0], [w(2, 12) + 0.3, 1, 'out']], inspeccion: false });
E.obj('pulsoP', 'pulso', { t0: w(2, 12), t1: w(2, 12) + 0.7, x: 150, y: YP, r0: 20, r1: 110, inspeccion: false });
E.sfx(w(2, 12), 'pop');
E.temblor(w(2, 16), 14, 0.45); E.golpe(w(2, 16), 0.04); E.sfx(w(2, 16), 'thud');
// «el punto justo»: la moneda amarilla se posa en la cima (es la que se convierte en el 1)
E.obj('pj', 'moneda', { t0: w(2, 23) - 0.1, t1: fin(0), sobrevive: true, x: 150, y: YP, r: 34, n: '', pop: true,
  s: [[0, 1], [wf(2, -1), 1], [wf(2, -1) + 0.3, 1.3, 'back']], caja: [-34, -34, 68, 68] });
E.obj('chPJ', 'chispas', { t0: w(2, 23), t1: w(2, 23) + 0.8, x: 150, y: YP, r0: 50, r1: 140, inspeccion: false });
E.destello(wf(2, -1), 0.12);

// ---------- 1 · plazos con un poco de margen ----------
// 3: La(0) primera(1) plazos(2) con(3) un(4) poco(5) de(6) margen(7)
// 4: Ni(0) sin(1) fecha(2) ni(3) para(4) ayer(5)
E.numero(1, N[0].T, N[0].S, { desde: 'pj', hacia: 'plazo' });
E.figura('yoP1', { t0: N[0].S - 0.1, t1: fin(1), x: -355, cara: true,
  poses: [[0, 'de_pie'], [w(3, 2), 'senalar'], [w(3, 5), 'coger'], [wf(3, -1), 'celebrar'], [w(4, 0), 'encoger'], [w(4, 3), 'manos_cabeza'], [wf(4, -1), 'celebrar']],
  sonrisa: [[0, 0.3], [w(3, 2), 0.8], [wf(3, -1), 1.4], [w(4, 0), -0.2], [w(4, 3), -1.4], [wf(4, -1), 1.5]] });
E.obj('semana', 'dias', { t0: N[0].S - 0.05, t1: fin(1), x: 130, y: -470, letras: ['L', 'M', 'X', 'J', 'V'], gap: 84, pop: true,
  luz: [[w(3, 2), -1], [wf(3, -1) + 0.3, 3, 'lin'], [w(4, 0), 3], [w(4, 1), -1], [w(4, 3), -1], [w(4, 4), 4], [wf(4, -1), 4], [wf(4, -1) + 0.2, 3]], caja: [-200, -32, 400, 64] });
E.obj('plazo', 'barra', { t0: N[0].S - 0.1, t1: fin(1), x: 130, y: -300, w: 440, h: 44, pop: true, sobrevive: true, rotMarca: 'ENTREGA',
  marca: [[0, 0.85], [w(4, 1), 0.85], [w(4, 1) + 0.01, -1], [w(4, 3), -1], [w(4, 3) + 0.01, 0.12], [wf(4, -1), 0.12], [wf(4, -1) + 0.01, 0.85]],
  f: [[w(3, 2), 0], [wf(3, -1) + 0.2, 0.7, 'out'], [w(4, 0), 0.7], [w(4, 1) + 0.2, 0.3, 'inout'], [wf(4, -1), 0.3], [wf(4, -1) + 0.25, 0.7, 'out']],
  caja: [-220, -100, 440, 128] });
E.sfx(w(3, 2), 'fill'); E.sfx(wf(4, -1), 'fill');
E.obj('rotMargen', 'rotulo', { t0: w(3, 7) - 0.05, t1: fin(1), x: 130 - 212 + 424 * 0.775, y: -232, texto: 'MARGEN', size: 22, col: AM, pop: true,
  luz: [[0, 1], [w(4, 0), 1], [w(4, 0) + 0.1, 0], [wf(4, -1) + 0.1, 0], [wf(4, -1) + 0.3, 1]], caja: [-50, -13, 100, 26] });
E.obj('ch1', 'chispas', { t0: wf(3, -1) + 0.2, t1: wf(3, -1) + 0.9, x: 130 - 212 + 424 * 0.7, y: -300, r0: 40, r1: 110, inspeccion: false });
E.golpe(wf(3, -1) + 0.2, 0.03);
E.obj('rotSinF', 'rotulo', { t0: w(4, 1) - 0.05, t1: w(4, 3), sale: 0.1, x: 60, y: -232, texto: 'SIN FECHA', size: 24, col: GRIS, pop: true, caja: [-75, -14, 150, 28] });
E.obj('rotAyer', 'rotulo', { t0: w(4, 3), t1: wf(4, -1) + 0.1, sale: 0.15, x: 60, y: -232, texto: 'PARA AYER', size: 24, col: ROJO, pop: true, caja: [-75, -14, 150, 28] });
E.temblor(w(4, 5), 10, 0.3); E.sfx(w(4, 5), 'thud');
E.obj('ch1b', 'chispas', { t0: wf(4, -1) + 0.25, t1: wf(4, -1) + 0.95, x: 130 - 212 + 424 * 0.7, y: -300, r0: 40, r1: 120, inspeccion: false });
E.destello(wf(4, -1) + 0.2, 0.1);

// ---------- 2 · lo difícil, con calma ----------
// 5: La(0) segunda(1) lo(2) difícil(3) con(4) calma(5)
// 6: La(0) prisa(1) ayuda(2) en(3) lo(4) rutinario(5) En(6) lo(7) difícil(8) estorba(9)
E.numero(2, N[1].T, N[1].S, { desde: 'plazo', hacia: 'dificil' });
E.figura('yoP2', { t0: N[1].S - 0.1, t1: fin(2), x: -355, cara: true,
  poses: [[0, 'de_pie'], [w(5, 2), 'senalar'], [w(5, 4), 'pensar'], [w(6, 0), 'de_pie'], [w(6, 1), 'coger'], [w(6, 5), 'celebrar'], [w(6, 6), 'senalar'], [w(6, 9), 'manos_cabeza']],
  sonrisa: [[0, 0.3], [w(5, 4), 0.9], [w(6, 1), 0.6], [w(6, 5), 1.5], [w(6, 6), 0.2], [w(6, 9), -1.4]] });
E.obj('dificil', 'relleno', { t0: N[1].S - 0.1, t1: fin(2), x: 130, y: -460, w: 340, h: 44, pop: true, rotulo: 'LO DIFÍCIL',
  f: [[w(5, 3), 0], [wf(5, -1) + 0.4, 0.75, 'inout'], [w(6, 8), 0.75], [w(6, 9) + 0.3, 0.2, 'inout']], caja: [-170, -56, 340, 78] });
E.sfx(w(5, 3), 'fill');
E.obj('rotCalma', 'rotulo', { t0: w(5, 4), t1: w(6, 0), sale: 0.2, x: 130, y: -380, texto: 'CON CALMA', size: 26, col: AM, pop: true, caja: [-80, -15, 160, 30] });
E.obj('rotRut', 'rotulo', { t0: w(6, 4) - 0.1, t1: fin(2), x: 130, y: -370, texto: 'LO RUTINARIO', size: 24, col: GRIS, pop: true, caja: [-95, -14, 190, 28] });
E.obj('rotPrisa', 'rotulo', { t0: w(6, 1) - 0.05, t1: fin(2), x: 410, y: -250, texto: 'PRISA', size: 26, col: AM, pop: true, caja: [-50, -15, 100, 30] });
E.obj('rutina', 'lista', { t0: w(6, 1) - 0.1, t1: fin(2), x: 110, y: -250, n: 3, w: 280, gap: 62, pop: true, sobrevive: true, r: 60,
  p: [[w(6, 2), 0], [w(6, 5) + 0.3, 3, 'lin']], brillo: [[w(6, 2), 0], [w(6, 5) + 0.3, 3, 'lin']], caja: [-140, -80, 280, 160] });
E.sfx(w(6, 2), 'fill');
E.obj('ch2', 'chispas', { t0: w(6, 5) + 0.3, t1: w(6, 5) + 1.0, x: 110, y: -250, r0: 100, r1: 190, inspeccion: false });
E.golpe(w(6, 5) + 0.3, 0.03);
E.obj('maraña2', 'maraña', { t0: w(6, 8), t1: fin(2), x: 390, y: -460, r: 36, p: [[w(6, 8), 0], [wf(6, -1), 1, 'out']], rot: [[w(6, 8), 0], [fin(2), 0.6, 'lin']], caja: [-50, -30, 100, 60] });
E.temblor(w(6, 9), 12, 0.4); E.sfx(w(6, 9), 'thud');

// ---------- 3 · si te bloqueas, divide ----------
// 7: La(0) tercera(1) si(2) te(3) bloqueas(4) divide(5)
// 8: Una(0) tarea(1) enorme(2) agobia(3) Diez(4) pequeñas(5) no(6)
E.numero(3, N[2].T, N[2].S, { desde: 'rutina', hacia: 'tarea' });
E.figura('yoP3', { t0: N[2].S - 0.1, t1: TC, x: -355, talla: 420, cara: true,
  poses: [[0, 'de_pie'], [w(7, 3), 'manos_cabeza'], [w(7, 5), 'senalar'], [w(8, 0), 'encoger'], [w(8, 3), 'triste'], [w(8, 4), 'senalar'], [w(8, 6), 'celebrar']],
  sonrisa: [[0, 0], [w(7, 3), -1.3], [w(7, 5), 0.6], [w(8, 0), -0.4], [w(8, 3), -1.3], [w(8, 4), 0.5], [w(8, 6), 1.6]] });
E.obj('maraña3', 'maraña', { t0: w(7, 3), t1: w(7, 5) + 0.3, sale: 0.25, x: -355, y: -490, r: 40, p: [[w(7, 3), 0], [w(7, 4) + 0.3, 1, 'out']], rot: [[w(7, 3), 0], [w(7, 5) + 0.3, 0.6, 'lin']], caja: [-56, -32, 112, 64] });
E.obj('tarea', 'bloques', { t0: N[2].S - 0.1, t1: TC, x: 130, y: -300, n: 10, w: 500, h: 110, texto: 'TAREA ENORME', pop: true,
  s: [[0, 1], [w(8, 1), 1], [w(8, 2) + 0.3, 1.08, 'out'], [w(8, 4), 1.08], [w(8, 4) + 0.3, 1, 'inout']],
  parte: [[w(8, 4), 0], [w(8, 5) + 0.1, 1, 'out']], hechos: [[w(8, 5), 0], [wf(8, -1) + 0.1, 10, 'lin']], caja: [-250, -70, 500, 140] });
E.obj('rotDiv', 'rotulo', { t0: w(7, 5) - 0.05, t1: w(8, 4) - 0.1, sale: 0.15, x: 130, y: -460, texto: 'DIVIDE', size: 32, col: AM, peso: 700, pop: true, caja: [-70, -18, 140, 36] });
E.obj('pulsoDiv', 'pulso', { t0: w(7, 5), t1: w(7, 5) + 0.6, x: 130, y: -300, r0: 60, r1: 220, inspeccion: false });
E.obj('papeles3', 'papeles', { t0: w(8, 1), t1: w(8, 4) + 0.2, sale: 0.2, x: 130, y: -120, n: 5, k: [[w(8, 1), 0], [w(8, 3) + 0.2, 5, 'lin']], caja: [-95, -95, 190, 105] });
E.temblor(w(8, 3), 12, 0.4); E.sfx(w(8, 3), 'thud');
E.obj('diez', 'contador', { t0: w(8, 4) - 0.05, t1: TC, x: 130, y: -460, size: 72, miles: false, pop: true,
  v: [[w(8, 4), 0], [wf(8, -1), 10, 'lin']], caja: [-70, -36, 140, 72] });
E.sfx(w(8, 5), 'fill');
E.obj('ch3', 'chispas', { t0: wf(8, -1) + 0.1, t1: wf(8, -1) + 0.8, x: 130, y: -300, r0: 150, r1: 280, inspeccion: false });
E.golpe(wf(8, -1), 0.04); E.destello(wf(8, -1), 0.1);

// ---------- cierre: resumen y envío ----------
// 9: Más(0) presión(1) no(2) siempre(3) es(4) más(5) rendimiento(6)
// 10: Mándaselo(0) a(1) ese(2) jefe(3) que(4) todo(5) lo(6) quiere(7) para(8) ayer(9)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(10, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(9, 4), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(10, 0), capa: 'pantalla', x: 540, y: 960, items: ['Con margen', 'Con calma', 'Divide'], gap: 270,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [w(9, 6)], caja: [-400, -60, 800, 200] });
E.obj('confC', 'confeti', { t0: wf(9, -1), t1: wf(9, -1) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(wf(9, -1), 0.22); E.golpe(wf(9, -1), 0.04);
E.figura('yoF', { t0: w(10, 0), t1: D + 1, x: -150, cara: true, poses: [[0, 'de_pie'], [w(10, 1), 'senalar']], sonrisa: 1 });
E.figura('jefeF', { t0: w(10, 2), t1: D + 1, x: 400, talla: 340, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(10, 7), 'senalar']], sonrisa: [[0, 0], [w(10, 7), -0.6]] });
E.obj('enviar', 'enviar', { t0: w(10, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(10, 9)], vuelo: [[wf(10, -1), 0], [wf(10, -1) + 0.5, 1, 'in']] });
