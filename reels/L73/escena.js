// L73 · La contabilidad mental (estilo B; reglas 15, 20, 21, 24)
// Idea visual: los mismos 300 € en dos etiquetas (la de Hacienda y la del sueldo) que valen lo mismo pero acaban en tarros
// distintos de la cabeza. Tres reglas: cuatro barras (devolución, paga extra, regalo, sueldo) se llenan hasta el mismo
// nivel; tres tarros (ahorrar, deudas, gusto) se reparten el dinero antes de que llegue; el extra va primero a la deuda de
// la tarjeta, que se tacha por bloques, y el 2 % frente al 20 % ruedan en dos contadores.
// Contadores que suman: 300 €, 2017, 2 % y 20 %. Regla 20: «Es dinero extra.» va en bocadillo del muñeco; la voz solo narra.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.25 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(3, 1), gap: 70, y: 360 } });

// «La primera: // …» → T en «La», S en la primera palabra del punto (frases 4, 6 y 8)
const N = [4, 6, 8].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(10, 0) - 0.1;   // resumen
const ROJO = '#e4574f';
const GRIS = '#9a9c9b';
const AM = '#e6ce46';

E.camara([
  [0, [0, -380, 1.04]], [w(0, 5), [10, -385, 1.06]], [w(0, 11), [-15, -390, 1.07]], [w(1, 0), [0, -380, 1.02]], [w(1, 8), [15, -385, 1.05]],
  [wf(1, -1), [0, -390, 1.06]], [w(2, 0), [0, -380, 1.02]], [w(2, 6), [-10, -385, 1.04]], [w(3, 0), [10, -390, 1.05]], [N[0].T, [0, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(5, 0), [15, -385, 1.04]], [w(5, 8), [-10, -385, 1.05]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(7, 0), [-15, -385, 1.04]], [w(7, 8), [15, -385, 1.05]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(9, 0), [-10, -385, 1.04]], [w(9, 9), [10, -385, 1.05]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// moneda que vuela (sin caja: no se inspecciona)
const vuela = (id, a, x0, y0, x1, y1, n = '€', alza = 80) => E.obj(id, 'moneda', { t0: a, t1: a + 0.6, entra: 0.06, sale: 0.12, r: 24, n, libre: true, estela: 5, sfx: false, inspeccion: false,
  x: [[a, x0], [a + 0.5, x1, 'inout']], y: [[a, y0], [a + 0.25, Math.min(y0, y1) - alza], [a + 0.5, y1, 'in']] });

// ---------- gancho ----------
// 0: Hacienda(0) te(1) devuelve(2) 300(3) euros(4) y(5) te(6) los(7) gastas(8) en(9) un(10) capricho(11)   [bocadillo «Es dinero extra.»]
// la etiqueta de Hacienda rueda hasta 300 €; el muñeco lo celebra («Es dinero extra.») y el dinero vuela al botón de compra
E.figura('yo', { t0: 0, t1: w(1, 0), sale: 0.25, x: -300, talla: 400, cara: true,
  poses: [[0, 'coger'], [w(0, 2), 'celebrar'], [w(0, 8), 'ofrecer'], [w(0, 11) + 0.2, 'celebrar']],
  sonrisa: [[0, 0.6], [w(0, 2), 1.5], [w(0, 8), 1.2], [w(0, 11), 1.6]] });
E.obj('rotHac0', 'rotulo', { t0: 0, t1: w(1, 0), sale: 0.2, x: 170, y: -480, texto: 'HACIENDA', size: 30, col: GRIS, caja: [-90, -18, 180, 36] });
E.obj('tag0', 'etiqueta', { t0: 0, t1: w(1, 0), sale: 0.25, x: 170, y: -400, w: 280, h: 110,
  v: [[0.15, 0], [w(0, 3) + 0.35, 300, 'out']], on: [[0, 1], [w(0, 8) + 0.4, 1], [w(0, 8) + 0.7, 0.25]], barrido: [w(0, 4)], caja: [-140, -55, 280, 110] });
E.obj('chTag0', 'chispas', { t0: w(0, 3) + 0.35, t1: w(0, 3) + 1.1, x: 170, y: -400, r0: 110, r1: 210, inspeccion: false });
E.golpe(w(0, 3) + 0.35, 0.04);
E.obj('boca0', 'bocadillo', { t0: w(0, 2) + 0.1, t1: wf(0, -1) + 0.25, sale: 0.2, x: -230, y: -480, w: 300, h: 72, texto: 'Es dinero extra.', size: 28, pop: true,
  on: [[w(0, 2), 0], [w(0, 2) + 0.4, 1]], caja: [-150, -36, 300, 98] });
E.obj('compra0', 'compra', { t0: 0, t1: w(1, 0), sale: 0.25, x: 170, y: -180, w: 230, h: 280,
  pulsa: [[w(0, 10), 0], [w(0, 10) + 0.1, 1], [w(0, 11) + 0.1, 0]], ok: [[w(0, 11), 0], [w(0, 11) + 0.05, 1]], caja: [-115, -140, 230, 280] });
[0, 1, 2].forEach(i => vuela('mv0_' + i, w(0, 8) + i * 0.12, 300, -380, 170, -110, '€', 0));
E.obj('pulso0', 'pulso', { t0: w(0, 11), t1: w(0, 11) + 0.6, x: 170, y: -180, r0: 60, r1: 200, inspeccion: false });
E.temblor(w(0, 11), 14, 0.45); E.golpe(w(0, 11), 0.05); E.destello(w(0, 11), 0.15);

// 1: Con(0) 300(1) euros(2) de(3) tu(4) sueldo(5) no(6) lo(7) habrías(8) hecho(9) y(10) son(11) los(12) mismos(13) euros(14)
// arriba la etiqueta del sueldo rueda a 300 €; el muñeco se aparta del capricho; abajo vuelve la de Hacienda y salta el «=»
E.figura('yo1', { t0: w(1, 0) - 0.05, t1: w(2, 0), sale: 0.25, x: -360, cara: true, talla: 440,
  poses: [[0, 'de_pie'], [w(1, 3), 'senalar'], [w(1, 6), 'apartarse'], [w(1, 9), 'encoger'], [w(1, 11), 'senalar'], [w(1, 14), 'pensar']],
  sonrisa: [[0, 0.4], [w(1, 3), 0.8], [w(1, 6), -0.6], [w(1, 11), 0.3], [w(1, 14), 0.6]] });
E.obj('tagS', 'etiqueta', { t0: w(1, 0), t1: w(2, 0), sale: 0.25, x: 210, y: -440, w: 260, h: 100, pop: true,
  v: [[w(1, 0) + 0.1, 0], [w(1, 2), 300, 'out']], barrido: [w(1, 13)], caja: [-130, -50, 260, 100] });
E.obj('rotSue', 'rotulo', { t0: w(1, 4), t1: w(2, 0), sale: 0.2, x: -40, y: -440, texto: 'SUELDO', size: 30, col: AM, pop: true, caja: [-75, -18, 150, 36] });
E.obj('compra1', 'compra', { t0: w(1, 6) - 0.1, t1: w(1, 10), sale: 0.2, x: 210, y: -230, w: 170, h: 210, espera: 1, pop: true, caja: [-85, -105, 170, 210] });
E.obj('rotNo', 'rotulo', { t0: w(1, 6), t1: w(1, 10), sale: 0.2, x: -40, y: -230, texto: 'NO', size: 34, col: ROJO, pop: true, caja: [-40, -20, 80, 40] });
E.sfx(w(1, 6), 'thud');
E.obj('tagH', 'etiqueta', { t0: w(1, 10), t1: w(2, 0), sale: 0.25, x: 210, y: -230, w: 260, h: 100, pop: true,
  v: [[w(1, 10), 0], [w(1, 12) + 0.1, 300, 'out']], barrido: [w(1, 13)], caja: [-130, -50, 260, 100] });
E.obj('rotHac1', 'rotulo', { t0: w(1, 10), t1: w(2, 0), sale: 0.2, x: -40, y: -230, texto: 'HACIENDA', size: 30, col: GRIS, pop: true, caja: [-90, -18, 180, 36] });
E.obj('igual', 'rotulo', { t0: w(1, 13) - 0.05, t1: w(2, 0), sale: 0.2, x: 210, y: -335, texto: '=', size: 64, col: AM, peso: 700, pop: true, caja: [-24, -26, 48, 52] });
E.obj('chIg', 'chispas', { t0: w(1, 13), t1: w(1, 13) + 0.8, x: 210, y: -335, r0: 50, r1: 140, inspeccion: false });
E.golpe(w(1, 13), 0.04);

// 2: Se(0) llama(1) contabilidad(2) mental(3) A(4) Richard(5) Thaler(6) le(7) valió(8) el(9) Nobel(10) de(11) Economía(12) en(13) 2017(14)
// los mismos euros caen en dos tarros distintos (la «contabilidad mental»); luego el nombre, el Nobel y el año que rueda
E.figura('yo2', { t0: w(2, 0) - 0.05, t1: w(3, 0), sale: 0.25, x: -360, cara: true, talla: 440,
  poses: [[0, 'de_pie'], [w(2, 1), 'pensar'], [w(2, 4), 'senalar'], [w(2, 10), 'celebrar'], [w(2, 14), 'senalar']],
  sonrisa: [[0, 0.3], [w(2, 1), 0.2], [w(2, 4), 0.8], [w(2, 10), 1.4]] });
E.obj('rotCM', 'rotulo', { t0: w(2, 2) - 0.1, t1: w(2, 4) + 0.05, sale: 0.2, x: 160, y: -470, texto: 'CONTABILIDAD MENTAL', size: 32, col: AM, peso: 700, pop: true, caja: [-230, -20, 460, 40] });
E.obj('chCM', 'chispas', { t0: w(2, 3), t1: w(2, 3) + 0.8, x: 160, y: -470, r0: 120, r1: 240, inspeccion: false });
E.golpe(w(2, 3), 0.04);
[{ id: 'jarS', x: 40, rot: 'SUELDO', ny: 0.55 }, { id: 'jarH', x: 290, rot: 'HACIENDA', ny: 0.55 }].forEach((j, i) => {
  E.obj(j.id, 'tarro', { t0: w(2, 0) + i * 0.12, t1: w(2, 5), sale: 0.25, x: j.x, w: 170, h: 220, pop: true, rotulo: j.rot,
    nivel: [[w(2, 1), 0], [w(2, 3) + 0.2, j.ny, 'out']], tapa: [[w(2, 3), 0], [w(2, 3) + 0.35, 1, 'out']], caja: [-85, -220, 170, 220] });
  [0, 1].forEach(k => vuela('mv2_' + i + k, w(2, 1) + i * 0.25 + k * 0.12, -280, -300, j.x, -150));
});
E.sfx(w(2, 1), 'fill');
E.obj('rotRT', 'rotulo', { t0: w(2, 5), t1: w(3, 0), sale: 0.2, x: 140, y: -470, texto: 'RICHARD THALER', size: 32, col: GRIS, pop: true, caja: [-170, -20, 340, 40] });
E.obj('rotNob', 'rotulo', { t0: w(2, 10) - 0.05, t1: w(3, 0), sale: 0.2, x: 140, y: -395, texto: 'NOBEL DE ECONOMÍA', size: 30, col: AM, peso: 700, pop: true, caja: [-200, -18, 400, 36] });
E.obj('anio', 'contador', { t0: w(2, 9), t1: w(3, 0), sale: 0.2, x: 140, y: -250, size: 120, miles: false, pop: true,
  v: [[w(2, 10), 0], [w(2, 14) + 0.45, 2017, 'out']], barrido: [w(2, 14) + 0.5], caja: [-170, -60, 340, 120] });
E.obj('chAnio', 'chispas', { t0: w(2, 14) + 0.45, t1: w(2, 14) + 1.25, x: 140, y: -250, r0: 150, r1: 250, inspeccion: false });
E.golpe(w(2, 14) + 0.45, 0.04); E.destello(w(2, 14) + 0.45, 0.1);

// 3: Tres(0) reglas(1) para(2) que(3) no(4) te(5) cueste(6) dinero(7)
// tres monedas; «no te cueste dinero»: un montón de monedas que se queda entero
E.figura('yo3', { t0: w(3, 0) - 0.05, t1: fin(0), x: -360, cara: true, talla: 440,
  poses: [[0, 'de_pie'], [w(3, 0), 'senalar'], [w(3, 4), 'coger'], [wf(3, -1), 'celebrar']], sonrisa: [[0, 0.4], [w(3, 0), 0.9], [wf(3, -1), 1.4]] });
[0, 1, 2].forEach(i => { const a = w(3, 0) + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 40 + i * 120, y: -440, r: 40, n: String(i + 1), pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 0.4]], caja: [-40, -40, 80, 80] }); });
E.obj('pila3', 'pila', { t0: w(3, 2), t1: N[0].T - 0.05, sale: 0.2, x: 160, n: 6, w: 160, hh: 24, refl: true, oy: -70,
  k: [[w(3, 2), 0], [w(3, 7), 6, 'out']], barrido: [w(3, 7) + 0.1], caja: [-80, -140, 160, 140] });
E.sfx(w(3, 2), 'fill');
E.destello(wf(3, -1), 0.12);

// ---------- 1 · todos los euros valen lo mismo ----------
// 4: La(0) primera(1) todos(2) los(3) euros(4) valen(5) lo(6) mismo(7)
// 5: Una(0) devolución(1) una(2) paga(3) extra(4) o(5) un(6) regalo(7) valen(8) igual(9) que(10) tu(11) sueldo(12)
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'e1_0' });
E.figura('yoP1', { t0: N[0].S - 0.1, t1: fin(1), x: -370, cara: true,
  poses: [[0, 'de_pie'], [w(4, 2), 'senalar'], [w(4, 5), 'ofrecer'], [w(5, 0), 'senalar'], [w(5, 8), 'pensar'], [w(5, 9), 'celebrar']],
  sonrisa: [[0, 0.3], [w(4, 2), 0.8], [w(4, 5), 1.2], [w(5, 0), 0.6], [w(5, 9), 1.5]] });
// «todos los euros»: cuatro monedas iguales; «valen lo mismo»: crecen juntas a la vez
[0, 1, 2, 3].forEach(i => { const a = w(4, 2) + i * 0.15;
  E.obj('e1_' + i, 'moneda', { t0: a, t1: w(5, 0) + 0.1, sale: 0.25, x: 0 + i * 120, y: -380, r: 44, n: '€', pop: true, sfx: true, inspeccion: true,
    s: [[0, 1], [w(4, 5), 1], [w(4, 5) + 0.3, 1.18, 'back'], [w(4, 7) + 0.3, 1.18], [w(4, 7) + 0.6, 1, 'inout']], caja: [-46, -46, 92, 92] }); });
E.obj('pulsoE1', 'pulso', { t0: w(4, 5) + 0.3, t1: w(4, 5) + 0.9, x: 180, y: -380, r0: 80, r1: 280, inspeccion: false });
E.obj('chE1', 'chispas', { t0: wf(4, -1), t1: wf(4, -1) + 0.8, x: 180, y: -380, r0: 160, r1: 260, inspeccion: false });
E.golpe(w(4, 5) + 0.3, 0.04);
// cuatro barras que se llenan hasta el mismo nivel
const B1 = [{ id: 'bDev', r: 'DEVOLUCIÓN', a: w(5, 1) }, { id: 'bPag', r: 'PAGA EXTRA', a: w(5, 3) }, { id: 'bReg', r: 'REGALO', a: w(5, 7) }, { id: 'bSue', r: 'SUELDO', a: w(5, 12) }];
B1.forEach((b, i) => { const last = i === 3;
  E.obj(b.id, 'relleno', { t0: b.a - 0.1, t1: last ? fin(1) : N[1].T - 0.05, sale: 0.2, x: 140, y: -455 + i * 100, w: 360, h: 40, pop: true, rotulo: b.r, sobrevive: last, r: 50,
    f: last ? [[b.a, 0], [b.a + 0.35, 0.85, 'out']] : [[b.a, 0], [b.a + 0.4, 0.85, 'out']], barrido: [w(5, 9) + 0.1], caja: [-180, -54, 360, 74] });
  E.sfx(b.a, 'fill'); });
E.obj('ch1', 'chispas', { t0: wf(5, -1), t1: wf(5, -1) + 0.8, x: 140, y: -305, r0: 160, r1: 260, inspeccion: false });
E.golpe(wf(5, -1), 0.04); E.destello(wf(5, -1), 0.1);

// ---------- 2 · decide antes de que llegue ----------
// 6: La(0) segunda(1) decide(2) antes(3) de(4) que(5) llegue(6)
// 7: Una(0) parte(1) para(2) ahorrar(3) otra(4) para(5) deudas(6) y(7) otra(8) para(9) darte(10) un(11) gusto(12)
E.numero(2, N[1].T, N[1].S, { desde: 'bSue', hacia: 'tA' });
E.figura('yoP2', { t0: N[1].S - 0.1, t1: fin(2), x: -370, cara: true,
  poses: [[0, 'de_pie'], [w(6, 2), 'pensar'], [w(6, 3), 'senalar'], [w(7, 0), 'ofrecer'], [w(7, 4), 'senalar'], [w(7, 8), 'ofrecer'], [wf(7, -1), 'celebrar']],
  sonrisa: [[0, 0.2], [w(6, 2), 0.1], [w(6, 3), 0.8], [w(7, 0), 1], [wf(7, -1), 1.6]] });
const TA = [{ id: 'tA', x: -10, r: 'AHORRAR', a: w(7, 3) }, { id: 'tB', x: 180, r: 'DEUDAS', a: w(7, 6) }, { id: 'tC', x: 370, r: 'GUSTO', a: w(7, 12) - 0.05 }];
TA.forEach((j, i) => { const last = i === 2;
  E.obj(j.id, 'tarro', { t0: N[1].S - 0.1 + i * 0.12, t1: last ? fin(2) : N[2].T - 0.05, sale: 0.2, x: j.x, w: 150, h: 200, pop: true, rotulo: j.r, sobrevive: last, r: 75, oy: -100,
    nivel: [[j.a - 0.1, 0], [j.a + 0.45, 0.6, 'out']], caja: [-75, -200, 150, 200] });
  vuela('mv7_' + i, j.a - 0.35, 370, -430, j.x, -140);
  E.sfx(j.a, 'fill'); });
// «antes de que llegue»: la moneda del dinero que viene se acerca desde la derecha; al repartirse, se encoge
E.obj('llega', 'moneda', { t0: w(6, 3) - 0.1, t1: wf(7, -1), sale: 0.25, x: [[w(6, 3), 450], [wf(6, -1) + 0.3, 370, 'out']], y: -430, r: [[0, 46], [w(7, 3), 46], [w(7, 12), 24, 'inout']], n: '€', pop: true,
  caja: [-46, -46, 92, 92] });
E.obj('rotDec', 'rotulo', { t0: w(6, 2) - 0.05, t1: w(7, 1), sale: 0.2, x: 90, y: -440, texto: 'DECIDE', size: 32, col: AM, peso: 700, pop: true, caja: [-75, -20, 150, 40] });
E.obj('chTC', 'chispas', { t0: wf(7, -1), t1: wf(7, -1) + 0.8, x: 370, y: -100, r0: 90, r1: 200, inspeccion: false });
E.golpe(wf(7, -1), 0.04);

// ---------- 3 · la deuda de la tarjeta, primero ----------
// 8: La(0) tercera(1) si(2) debes(3) dinero(4) de(5) la(6) tarjeta(7) ese(8) extra(9) va(10) primero(11) ahí(12)
// 9: Tus(0) ahorros(1) te(2) dan(3) un(4) 2(5) %(6) al(7) año(8) y(9) la(10) tarjeta(11) te(12) cobra(13) un(14) 20(15) %(16)
E.numero(3, N[2].T, N[2].S, { desde: 'tC', hacia: 'deuda' });
E.figura('yoP3', { t0: N[2].S - 0.1, t1: TC, x: -370, cara: true,
  poses: [[0, 'de_pie'], [w(8, 3), 'encoger'], [w(8, 8), 'coger'], [w(8, 10), 'ofrecer'], [wf(8, -1), 'celebrar'],
    [w(9, 0), 'senalar'], [w(9, 9), 'pensar'], [w(9, 15), 'manos_cabeza']],
  sonrisa: [[0, 0.2], [w(8, 3), -0.6], [w(8, 8), 0.4], [wf(8, -1), 1.5], [w(9, 0), 0.6], [w(9, 15), -1.3]] });
E.obj('deuda', 'bloques', { t0: N[2].S - 0.1, t1: w(9, 0), sale: 0.25, x: 130, y: -300, n: 5, w: 440, h: 110, pop: true, texto: 'TARJETA', r: 70,
  parte: [[w(8, 10), 0], [w(8, 10) + 0.4, 1]], hechos: [[w(8, 10) + 0.4, 0], [wf(8, -1) + 0.2, 5, 'lin']], caja: [-220, -70, 440, 140] });
E.obj('rotDeb', 'rotulo', { t0: w(8, 3) - 0.05, t1: w(8, 10), sale: 0.2, x: 130, y: -450, texto: 'DEBES', size: 32, col: ROJO, peso: 700, pop: true, caja: [-70, -20, 140, 40] });
E.temblor(w(8, 7), 10, 0.35);
E.obj('extra', 'moneda', { t0: w(8, 8) - 0.05, t1: w(8, 10) + 0.5, sale: 0.15, x: [[w(8, 9), -200], [w(8, 10) + 0.35, 130, 'inout']], y: [[w(8, 9), -330], [w(8, 9) + 0.35, -470, 'out'], [w(8, 10) + 0.35, -300, 'in']],
  r: 40, n: '€', pop: true, libre: true, estela: 5, inspeccion: false });
E.obj('rotPri', 'rotulo', { t0: w(8, 11) - 0.05, t1: w(9, 0), sale: 0.2, x: 130, y: -450, texto: 'PRIMERO', size: 32, col: AM, peso: 700, pop: true, caja: [-90, -20, 180, 40] });
E.sfx(w(8, 10) + 0.4, 'fill');
E.obj('ch3', 'chispas', { t0: wf(8, -1) + 0.2, t1: wf(8, -1) + 1.0, x: 130, y: -300, r0: 150, r1: 260, inspeccion: false });
E.golpe(wf(8, -1) + 0.2, 0.04);
// 2 % frente a 20 %: dos barras y dos contadores que ruedan
E.obj('bAh', 'relleno', { t0: w(9, 0) - 0.05, t1: TC, sale: 0.2, x: 50, y: -440, w: 300, h: 40, pop: true, rotulo: 'AHORROS', f: [[w(9, 4), 0], [w(9, 6), 0.1, 'out']], caja: [-150, -54, 300, 74] });
E.obj('nAh', 'contador', { t0: w(9, 1), t1: TC, sale: 0.2, x: 320, y: -440, size: 64, miles: false, suf: ' %', pop: true, v: [[w(9, 4), 0], [w(9, 5) + 0.25, 2, 'out']], caja: [-80, -36, 160, 72] });
E.obj('rotAno', 'rotulo', { t0: w(9, 7), t1: TC, sale: 0.2, x: 320, y: -385, texto: 'AL AÑO', size: 22, col: GRIS, pop: true, caja: [-55, -14, 110, 28] });
E.obj('bTj', 'relleno', { t0: w(9, 10) - 0.05, t1: TC, sale: 0.2, x: 50, y: -270, w: 300, h: 40, pop: true, rotulo: 'TARJETA', f: [[w(9, 13), 0], [w(9, 15) + 0.4, 1, 'out']], caja: [-150, -54, 300, 74] });
E.sfx(w(9, 13), 'fill');
E.obj('nTj', 'contador', { t0: w(9, 11), t1: TC, sale: 0.2, x: 320, y: -270, size: 64, miles: false, suf: ' %', col: ROJO, pop: true, v: [[w(9, 13), 0], [w(9, 15) + 0.4, 20, 'out']], caja: [-95, -36, 190, 72] });
E.temblor(w(9, 15) + 0.4, 12, 0.4); E.golpe(w(9, 15) + 0.4, 0.05);

// ---------- cierre: resumen y envío ----------
// 10: De(0) dónde(1) viene(2) el(3) dinero(4) no(5) cambia(6) lo(7) que(8) vale(9)
// 11: Mándaselo(0) a(1) ese(2) amigo(3) que(4) ya(5) se(6) ha(7) gastado(8) lo(9) que(10) le(11) devuelve(12) Hacienda(13)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(10, 9), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, items: ['Mismo valor', 'Decide antes', 'Primero deuda'], gap: 280,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [w(10, 9)], caja: [-410, -60, 820, 200] });
E.obj('confC', 'confeti', { t0: wf(10, -1), t1: wf(10, -1) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(wf(10, -1), 0.22); E.golpe(wf(10, -1), 0.04);
E.figura('yoF', { t0: w(11, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(11, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(11, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(11, 13)], vuelo: [[wf(11, -1), 0], [wf(11, -1) + 0.5, 1, 'in']] });
