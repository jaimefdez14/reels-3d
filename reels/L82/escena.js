// L82 · La paradoja de Abilene (estilo B; reglas 15, 20, 21, 24)
// Idea visual: un grupo marca «sí» en todas las casillas mientras cada uno pone cara de no querer; la familia de Texas
// recorre la barra-carretera hasta ABILENE con el contador de kilómetros rodando bajo el sol, y cada uno cree que los
// demás querían ir. Las tres reglas: la lista de opiniones que se rellena antes de que hable el jefe, la barra de «no
// hacer nada» que gana a «hacer algo» y la urna del voto secreto que se llena de papeles sin nombre.
// Contadores que suman: 85 km y el año 1974. Regla 20: «Por mí, bien.» va en bocadillo de un compañero (gris) en el gancho.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
const AM = '#e6ce46', GRIS = '#9a9c9b', ROJO = '#e4574f';
E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.25 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(2, 6), gap: 70, y: 360 } });

// «La primera: // …» → T en «La», S en la primera palabra del punto
const N = [3, 5, 7].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(9, 0) - 0.1;   // resumen

E.camara([
  [0, [0, -380, 1.04]], [w(0, 5), [10, -385, 1.06]], [w(0, 10), [-15, -390, 1.07]], [w(1, 0), [0, -380, 1.02]], [w(1, 5), [0, -385, 1.03]],
  [w(1, 10), [15, -385, 1.05]], [w(1, 16), [-10, -390, 1.06]], [w(2, 0), [0, -380, 1.02]], [w(2, 6), [10, -385, 1.04]], [N[0].T, [10, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(4, 0), [15, -385, 1.04]], [w(4, 5), [-10, -385, 1.05]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(6, 0), [-15, -385, 1.04]], [w(6, 5), [15, -385, 1.05]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(8, 0), [-10, -385, 1.04]], [w(8, 9), [10, -385, 1.05]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// ---------- gancho ----------
// 0: Un(0) grupo(1) entero(2) puede(3) acabar(4) haciendo(5) algo(6) que(7) no(8) quería(9) ninguno(10)   [bocadillo «Por mí, bien.»]
// un grupo marca «sí» en todas las casillas; en «algo que no quería ninguno» todos se derrumban y las casillas se apagan
E.figura('yo', { t0: 0, t1: w(1, 0), sale: 0.25, x: -370, talla: 340, cara: true,
  poses: [[0, 'de_pie'], [0.3, 'levantar'], [w(0, 6), 'encoger'], [w(0, 10), 'manos_cabeza']],
  sonrisa: [[0, 0.6], [w(0, 5), 0.4], [w(0, 7), -0.6], [w(0, 10), -1.4]] });
const G0 = [{ id: 'g0a', x: -230, d: 1 }, { id: 'g0b', x: 270, d: -1 }, { id: 'g0c', x: 385, d: -1 }];
G0.forEach((g, i) => E.figura(g.id, { t0: 0, t1: w(1, 0), sale: 0.25, x: g.x, talla: 300, color: 'gris', dir: g.d, cara: true,
  poses: [[0, 'de_pie'], [0.5 + i * 0.35, 'levantar'], [w(0, 6) + i * 0.1, 'encoger'], [w(0, 10) + i * 0.08, i === 1 ? 'manos_cabeza' : 'triste']],
  sonrisa: [[0, 0.5], [w(0, 6), 0], [w(0, 10), -1.2]] }));
E.obj('sis0', 'bloques', { t0: 0, t1: w(1, 0), sale: 0.25, x: -10, y: -440, n: 4, w: 290, h: 70,
  hechos: [[0.4, 0], [w(0, 5), 4, 'lin']], luz: [[0, 1], [w(0, 10), 1], [w(0, 10) + 0.35, 0.4]], caja: [-145, -45, 290, 90] });
E.sfx(0.4, 'fill');
E.obj('boca0', 'bocadillo', { t0: 0.2, t1: w(0, 8), sale: 0.2, x: 305, y: -400, w: 250, h: 70, texto: 'Por mí, bien.', size: 30, pop: true,
  on: [[0.2, 0], [0.5, 1]], caja: [-125, -35, 250, 96] });
E.obj('ninguno', 'rotulo', { t0: w(0, 10) - 0.05, t1: w(1, 0), sale: 0.2, x: -10, y: -330, texto: 'NINGUNO', size: 36, col: ROJO, peso: 700, pop: true, caja: [-90, -20, 180, 40] });
E.temblor(w(0, 10), 14, 0.45); E.golpe(w(0, 10), 0.05);

// 1: Se(0) llama(1) paradoja(2) de(3) Abilene(4) Una(5) familia(6) de(7) Texas(8) hizo(9) 85(10) kilómetros(11) con(12) calor(13)
//    hasta(14) Abilene(15) porque(16) cada(17) uno(18) creía(19) que(20) los(21) demás(22) querían(23) ir(24)
E.obj('rotAb', 'rotulo', { t0: w(1, 2) - 0.1, t1: w(1, 6), sale: 0.25, x: 60, y: -460, texto: 'PARADOJA DE ABILENE', size: 36, col: AM, peso: 700, pop: true, caja: [-240, -20, 480, 40] });
E.obj('chAb', 'chispas', { t0: w(1, 4), t1: w(1, 4) + 0.8, x: 60, y: -460, r0: 120, r1: 250, inspeccion: false });
E.golpe(w(1, 4), 0.04);
// la familia: el muñeco y tres grises que caminan juntos hacia la derecha
const F1 = [{ id: 'f1yo', x: -190, am: true }, { id: 'f1a', x: -270 }, { id: 'f1b', x: -350 }, { id: 'f1c', x: -425 }];
const TA = w(1, 9), TB = w(1, 15) + 0.3;
F1.forEach((f, i) => E.figura(f.id, { t0: w(1, 0) - 0.05 + i * 0.1, t1: w(2, 0), sale: 0.25, x: [[0, f.x], [TA, f.x], [TB, f.x + 130, 'inout']],
  talla: f.am ? 300 : 260, color: f.am ? 'am' : 'gris', cara: true,
  poses: [[0, 'de_pie'], [TA, 'andar'], [TB, 'de_pie'], [w(1, 13), 'manos_cabeza'], [TB + 0.1, 'triste'], [w(1, 17) + i * 0.18, 'pensar'], [w(1, 21) + i * 0.1, 'senalar'], [w(1, 24), 'encoger']],
  sonrisa: [[0, 0.5], [w(1, 13), -0.4], [w(1, 17), 0], [w(1, 21), 0.3], [w(1, 24), -1.2]] }));
E.obj('rotTx', 'rotulo', { t0: w(1, 8) - 0.1, t1: w(2, 0), sale: 0.2, x: -200, y: -500, texto: 'TEXAS', size: 28, col: GRIS, pop: true, caja: [-60, -16, 120, 32] });
E.obj('rotAb2', 'rotulo', { t0: w(1, 9), t1: w(2, 0), sale: 0.2, x: 280, y: -500, texto: 'ABILENE', size: 28, col: AM, pop: true, caja: [-80, -16, 160, 32] });
E.obj('carretera', 'relleno', { t0: w(1, 8), t1: w(2, 0), sale: 0.2, x: 40, y: -440, w: 560, h: 40, pop: true,
  f: [[TA, 0], [TB, 1, 'inout']], caja: [-280, -20, 560, 40] });
E.sfx(TA, 'fill');
E.obj('km', 'contador', { t0: w(1, 9) - 0.1, t1: w(2, 0), sale: 0.2, x: 190, y: -330, size: 80, suf: ' km', pop: true,
  v: [[TA, 0], [w(1, 11) + 0.2, 85, 'out']], barrido: [w(1, 11) + 0.25], caja: [-120, -45, 240, 90] });
E.obj('chKm', 'chispas', { t0: w(1, 11) + 0.2, t1: w(1, 11) + 1.0, x: 190, y: -330, r0: 90, r1: 180, inspeccion: false });
// «con calor»: sale el sol
E.obj('rayosSol', 'rayos', { t0: w(1, 12) - 0.1, t1: w(2, 0), sale: 0.2, x: 390, y: -200, r: 120, z: -2, p: [[w(1, 12) - 0.1, 0], [w(1, 13) + 0.3, 1, 'out']], inspeccion: false });
E.obj('sol', 'bola', { t0: w(1, 12) - 0.1, t1: w(2, 0), sale: 0.2, x: 390, y: -200, r: 46, pop: true, caja: [-46, -46, 92, 92] });
E.obj('chLlega', 'chispas', { t0: TB, t1: TB + 0.8, x: 300, y: -440, r0: 40, r1: 120, inspeccion: false });
E.sfx(TB, 'ding');
// «cada uno creía que los demás querían ir»: dos nubes de duda y la carretera se apaga
E.obj('dud1', 'bocadillo', { t0: w(1, 18), t1: w(2, 0), sale: 0.2, x: -335, y: -360, w: 140, h: 70, on: [[w(1, 18), 0], [w(1, 19), 1]], pop: true, caja: [-70, -35, 140, 96] });
E.obj('dud2', 'bocadillo', { t0: w(1, 21), t1: w(2, 0), sale: 0.2, x: -185, y: -360, w: 140, h: 70, on: [[w(1, 21), 0], [w(1, 22), 1]], pop: true, caja: [-70, -35, 140, 96] });
E.temblor(w(1, 24), 10, 0.4);

// 2: La(0) contó(1) un(2) profesor(3) en(4) 1974(5) Tres(6) reglas(7) para(8) evitarla(9) en(10) tu(11) equipo(12)
E.figura('yo2', { t0: w(2, 0) - 0.05, t1: fin(0), x: [[0, -380], [w(2, 6), -380], [w(2, 8), -300, 'inout']], talla: 400, cara: true,
  poses: [[0, 'de_pie'], [w(2, 1), 'senalar'], [w(2, 6), 'andar'], [w(2, 8), 'de_pie'], [w(2, 9), 'ofrecer'], [w(2, 11), 'senalar']],
  sonrisa: [[0, 0.2], [w(2, 1), 0.6], [w(2, 9), 1], [w(2, 12), 1.3]] });
E.figura('prof', { t0: w(2, 2) - 0.2, t1: w(2, 6), sale: 0.25, x: 390, talla: 360, color: 'claro', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(2, 3), 'ofrecer'], [w(2, 5), 'senalar']], sonrisa: 0.8 });
E.obj('rotProf', 'rotulo', { t0: w(2, 3) - 0.1, t1: w(2, 6), sale: 0.2, x: 40, y: -470, texto: 'UN PROFESOR', size: 30, col: GRIS, pop: true, caja: [-120, -18, 240, 36] });
E.obj('anio', 'contador', { t0: w(2, 1), t1: w(2, 6), sale: 0.2, x: 40, y: -340, size: 110, miles: false, pop: true,
  v: [[w(2, 3), 0], [w(2, 5) + 0.45, 1974, 'out']], barrido: [w(2, 5) + 0.5], caja: [-160, -58, 320, 116] });
E.obj('libro', 'papeles', { t0: w(2, 1), t1: w(2, 6) - 0.2, sale: 0.2, x: 60, y: -14, n: 6, k: [[w(2, 1), 0], [w(2, 5), 6, 'lin']], caja: [-95, -110, 190, 125] });
E.obj('chAnio', 'chispas', { t0: w(2, 5) + 0.45, t1: w(2, 5) + 1.25, x: 40, y: -340, r0: 140, r1: 240, inspeccion: false });
E.golpe(w(2, 5) + 0.45, 0.04);
// «Tres reglas para evitarla en tu equipo»: tres monedas y aparece el equipo (gris)
[0, 1, 2].forEach(i => { const a = w(2, 7) + i * 0.13;
  E.obj('r' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: -60 + i * 110, y: -460, r: 34, n: '', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(2, -1), 1], [wf(2, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(2, -1), 1], [wf(2, -1) + 0.3, 0.4]], caja: [-34, -34, 68, 68] }); });
[{ id: 'eq2a', x: 180 }, { id: 'eq2b', x: 290 }, { id: 'eq2c', x: 400 }].forEach((q, i) => E.figura(q.id, { t0: w(2, 11) - 0.1 + i * 0.1, t1: N[0].T, sale: 0.2, x: q.x,
  talla: 260, color: 'gris', dir: -1, cara: true, poses: [[0, 'de_pie'], [wf(2, -1), 'levantar']], sonrisa: 0.6 }));
E.destello(wf(2, -1), 0.12);

// ---------- 1 · pide opiniones antes de dar la tuya ----------
// 3: La(0) primera(1) pide(2) opiniones(3) antes(4) de(5) dar(6) la(7) tuya(8)
// 4: Si(0) el(1) jefe(2) habla(3) primero(4) los(5) demás(6) le(7) dan(8) la(9) razón(10)
E.numero(1, N[0].T, N[0].S, { desde: 'r1', hacia: 'opin' });
E.figura('yoP1', { t0: N[0].S - 0.1, t1: fin(1), x: -355, cara: true,
  poses: [[0, 'de_pie'], [w(3, 2), 'ofrecer'], [w(3, 4), 'pensar'], [w(3, 8), 'senalar'], [w(4, 0), 'de_pie'], [w(4, 2), 'senalar'], [w(4, 5), 'ofrecer'], [w(4, 10), 'encoger']],
  sonrisa: [[0, 0.2], [w(3, 2), 0.8], [w(3, 4), 0.3], [w(3, 8), 0.8], [w(4, 2), 1], [w(4, 8), 0.2], [w(4, 10), -0.8]] });
const G1 = [140, 270, 400];
G1.forEach((x, i) => E.figura('g1_' + i, { t0: N[0].S + i * 0.1, t1: fin(1), x, talla: 260, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(3, 3) + i * 0.25, 'ofrecer'], [w(3, 6), 'de_pie'], [w(4, 3), 'pensar'], [w(4, 8) + i * 0.15, 'levantar']],
  sonrisa: [[0, 0.5], [w(4, 3), 0], [w(4, 8), 0.4]] }));
E.obj('opin', 'lista', { t0: N[0].S - 0.1, t1: w(4, 2), sale: 0.2, x: 160, y: -440, n: 3, w: 300, gap: 56, pop: true,
  p: [[w(3, 3), 0], [w(3, 3) + 0.9, 3, 'lin']], brillo: [[w(3, 4), 0], [wf(3, -1), 3, 'lin']], caja: [-150, -74, 300, 148] });
E.sfx(w(3, 3), 'fill');
E.obj('tuya', 'moneda', { t0: w(3, 6), t1: w(4, 2), sale: 0.2, x: -200, y: -470, r: 30, n: '', pop: true, s: [[w(3, 6), 0.6], [wf(3, -1), 1, 'back']], caja: [-30, -30, 60, 60] });
E.obj('ch1a', 'chispas', { t0: wf(3, -1), t1: wf(3, -1) + 0.8, x: 160, y: -440, r0: 110, r1: 210, inspeccion: false });
// «Si el jefe habla primero»: el muñeco habla (bocadillo) y los tres le dan la razón (casillas en cascada)
E.obj('rotJefe', 'rotulo', { t0: w(4, 2), t1: fin(1), x: -190, y: -470, texto: 'EL JEFE', size: 28, col: AM, pop: true, caja: [-70, -16, 140, 32] });
E.obj('bocaJ', 'bocadillo', { t0: w(4, 3), t1: w(4, 6), sale: 0.2, x: -50, y: -480, w: 120, h: 60, on: 1, pop: true, caja: [-60, -30, 120, 86] });
E.obj('razon', 'bloques', { t0: w(4, 2), t1: fin(1), x: 220, y: -440, n: 3, w: 330, h: 70, pop: true, sobrevive: true, r: 70,
  hechos: [[w(4, 7), 0], [wf(4, -1) + 0.1, 3, 'lin']], caja: [-165, -45, 330, 90] });
E.sfx(w(4, 7), 'fill');
E.temblor(w(4, 10), 10, 0.35);

// ---------- 2 · pregunta qué pasa si no se hace nada ----------
// 5: La(0) segunda(1) pregunta(2) qué(3) pasa(4) si(5) no(6) se(7) hace(8) nada(9)
// 6: A(0) veces(1) la(2) mejor(3) opción(4) es(5) no(6) hacer(7) nada(8)
E.numero(2, N[1].T, N[1].S, { desde: 'razon', hacia: 'barA' });
E.figura('yoP2', { t0: N[1].S - 0.1, t1: fin(2), x: -355, cara: true,
  poses: [[0, 'de_pie'], [w(5, 2), 'pensar'], [w(5, 5), 'senalar'], [w(5, 9), 'encoger'], [w(6, 0), 'pensar'], [w(6, 3), 'senalar'], [w(6, 6), 'de_pie'], [wf(6, -1), 'celebrar']],
  sonrisa: [[0, 0.2], [w(5, 2), 0], [w(5, 5), 0.4], [w(6, 3), 0.9], [wf(6, -1), 1.5]] });
E.obj('barA', 'relleno', { t0: N[1].S - 0.1, t1: fin(2), x: 130, y: -460, w: 340, h: 44, pop: true, rotulo: 'HACER ALGO',
  f: [[w(5, 2), 0], [w(5, 4) + 0.2, 0.7, 'out'], [w(6, 3), 0.7], [w(6, 5) + 0.2, 0.3, 'inout']], caja: [-170, -56, 340, 78] });
E.obj('barB', 'relleno', { t0: w(5, 5) - 0.15, t1: fin(2), x: 130, y: -340, w: 340, h: 44, pop: true, sobrevive: true, r: 50, rotulo: 'NO HACER NADA',
  f: [[w(5, 6), 0], [wf(5, -1) + 0.2, 0.45, 'out'], [w(6, 5), 0.45], [wf(6, -1) + 0.1, 1, 'out']], barrido: [wf(6, -1) + 0.15], caja: [-170, -56, 340, 78] });
E.sfx(w(5, 2), 'fill'); E.sfx(w(5, 6), 'fill'); E.sfx(w(6, 5), 'fill');
E.obj('quePasa', 'rotulo', { t0: w(5, 3) - 0.05, t1: w(6, 2), sale: 0.2, x: 130, y: -230, texto: '¿QUÉ PASA?', size: 30, col: GRIS, pop: true, caja: [-100, -18, 200, 36] });
E.obj('mejor', 'rotulo', { t0: w(6, 3) - 0.05, t1: fin(2), x: 130, y: -230, texto: 'LA MEJOR OPCIÓN', size: 30, col: AM, pop: true, caja: [-150, -18, 300, 36] });
E.obj('ch2', 'chispas', { t0: wf(6, -1) + 0.1, t1: wf(6, -1) + 0.9, x: 130, y: -340, r0: 110, r1: 210, inspeccion: false });
E.golpe(wf(6, -1) + 0.1, 0.04); E.destello(wf(6, -1) + 0.1, 0.1);

// ---------- 3 · vota en secreto ----------
// 7: La(0) tercera(1) vota(2) en(3) secreto(4)
// 8: En(0) un(1) papel(2) sin(3) nombre(4) la(5) gente(6) se(7) atreve(8) a(9) decir(10) lo(11) que(12) no(13) dice(14) en(15) voz(16) alta(17)
E.numero(3, N[2].T, N[2].S, { desde: 'barB', hacia: 'urna' });
const UX = 60;
E.figura('yoP3', { t0: N[2].S - 0.1, t1: TC, x: [[0, -355], [w(7, 2), -355], [w(7, 3) + 0.1, -180, 'inout'], [w(8, 0), -180], [w(8, 1) + 0.2, -355, 'inout']], cara: true, toca: ['urna'],
  poses: [[0, 'de_pie'], [w(7, 2), 'andar'], [w(7, 3) + 0.1, 'meter'], [w(8, 0), 'andar'], [w(8, 1) + 0.2, 'de_pie'], [w(8, 6), 'senalar'], [w(8, 10), 'ofrecer'], [wf(8, -1) + 0.1, 'celebrar']],
  sonrisa: [[0, 0.2], [w(7, 3), 0.6], [w(8, 6), 0.9], [wf(8, -1), 1.5]] });
E.obj('urna', 'tarro', { t0: N[2].S - 0.1, t1: TC, x: UX, w: 190, h: 250, rotulo: 'EN SECRETO', pop: true, refl: true,
  nivel: [[w(7, 3), 0], [w(7, 4) + 0.3, 0.15, 'out'], [w(8, 7), 0.15], [wf(8, -1), 0.85, 'inout']], caja: [-95, -250, 190, 250] });
E.sfx(w(7, 3), 'fill'); E.sfx(w(8, 7), 'fill');
E.obj('rotSin', 'rotulo', { t0: w(8, 2) - 0.1, t1: TC, x: UX, y: -460, texto: 'SIN NOMBRE', size: 30, col: AM, pop: true, caja: [-110, -18, 220, 36] });
E.obj('papel', 'pieza', { t0: w(8, 1), t1: w(8, 7), sale: 0.2, x: UX, y: -360, r: 30, pop: true, caja: [-30, -30, 60, 60] });
// la gente (gris) mete su papel: vuelan a la urna
const G3 = [{ id: 'g3a', x: 300 }, { id: 'g3b', x: 420 }];
G3.forEach((g, i) => E.figura(g.id, { t0: w(8, 5) - 0.1 + i * 0.12, t1: TC, x: g.x, talla: 280, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(8, 8) + i * 0.3, 'meter'], [w(8, 13), 'de_pie'], [wf(8, -1), 'levantar']], sonrisa: [[0, 0.2], [w(8, 8), 0.8]] }));
for (let i = 0; i < 5; i++) { const a = w(8, 8) + i * 0.32, x0 = i % 2 ? 420 : 300;
  E.obj('pv' + i, 'pieza', { t0: a, t1: a + 0.6, entra: 0.06, sale: 0.12, r: 14, libre: true, inspeccion: false,
    x: [[a, x0], [a + 0.55, UX, 'inout']], y: [[a, -240], [a + 0.25, -320], [a + 0.55, -230, 'in']] }); E.sfx(a + 0.55, 'pop'); }
// «lo que no dice en voz alta»: las ondas de la voz se quedan quietas
E.obj('voz', 'ondas', { t0: w(8, 13), t1: TC, sale: 0.2, x: 360, y: -400, n: 7, gap: 24, amp: [[w(8, 13), 1], [wf(8, -1) + 0.3, 0]], inspeccion: false });
E.obj('ch3', 'chispas', { t0: wf(8, -1), t1: wf(8, -1) + 0.8, x: UX, y: -180, r0: 100, r1: 200, inspeccion: false });
E.golpe(wf(8, -1), 0.04); E.destello(wf(8, -1) + 0.1, 0.12);

// ---------- cierre: resumen y envío ----------
// 9: Que(0) nadie(1) se(2) queje(3) no(4) quiere(5) decir(6) que(7) todos(8) estén(9) de(10) acuerdo(11)
// 10: Mándaselo(0) a(1) ese(2) compañero(3) que(4) dice(5) que(6) sí(7) a(8) todo(9) en(10) las(11) reuniones(12)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(10, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(9, 5), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(10, 0), capa: 'pantalla', x: 540, y: 960, items: ['Pide opinión', 'No hacer nada', 'Voto secreto'], gap: 270,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [w(9, 8)], caja: [-400, -60, 800, 200] });
E.obj('confC', 'confeti', { t0: wf(9, -1), t1: wf(9, -1) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(wf(9, -1), 0.22); E.golpe(wf(9, -1), 0.04);
E.figura('yoF', { t0: w(10, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(10, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(10, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(10, 12)], vuelo: [[wf(10, -1), 0], [wf(10, -1) + 0.5, 1, 'in']] });
