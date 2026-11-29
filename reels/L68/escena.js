// L68 · El sesgo del superviviente (estilo B; reglas 15, 20, 21, 24)
// Idea visual: un avión visto desde arriba con los balazos en rojo en alas y cola; los mandos quieren blindar las alas
// (se rellenan) y Wald (el muñeco) dice que no: se blindan motores y cabina. El avión alcanzado ahí cae y vuelve otro.
// Tres preguntas: cinco que hacen lo mismo y solo uno sale adelante (y se lleva los libros), lo que tenía él (barras que
// se llenan y el contador de diez años) y método frente a suerte (lista que se marca y se desmarca, moneda al aire).
// Regla 20: «Reforzad las alas.» va en bocadillo del mando (gris) durante el gancho; la voz solo narra.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.25 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(3, 0), gap: 70, y: 360 } });

const N = [4, 6, 8].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(10, 0) - 0.1;   // resumen
const ROJO = '#e4574f';
const GRIS = '#9a9c9b';
const AM = '#e6ce46';

E.camara([
  [0, [0, -380, 1.04]], [w(0, 6), [10, -385, 1.06]], [w(0, 12), [5, -390, 1.06]], [w(1, 0), [0, -380, 1.02]], [w(1, 8), [10, -385, 1.05]],
  [wf(1, -1), [15, -390, 1.07]], [w(2, 0), [0, -380, 1.02]], [w(2, 9), [-10, -385, 1.05]], [w(3, 0), [0, -380, 1.03]], [N[0].T, [10, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(4, 6), [15, -385, 1.04]], [w(5, 3), [-10, -385, 1.05]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(6, 6), [-15, -385, 1.04]], [w(7, 6), [15, -385, 1.05]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(8, 6), [-10, -385, 1.04]], [w(9, 5), [10, -385, 1.05]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// ---------- avión visto desde arriba, compuesto con rellenos (alas, fuselaje, cola, motores, cabina) y balazos rojos ----------
// o: { t0, t1, PX, PY, k, dx, dy, a, ala, mot, agujeros: [[x, y, t]], entra, sale }
const off = (base, L) => Array.isArray(L) ? L.map(([t, v, e]) => [t, base + v, e]) : base + (L || 0);
function avion(id, o) {
  const k = o.k || 0.9, PX = o.PX, PY = o.PY;
  const com = { t0: o.t0, t1: o.t1, sale: o.sale ?? 0.25, entra: o.entra, a: o.a, luz: o.luz };
  const parte = (pid, px, py, ww, hh, z, extra) => E.obj(id + pid, 'relleno', Object.assign({}, com, {
    x: off(PX + px * k, o.dx), y: off(PY + py * k, o.dy), w: ww * k, h: hh * k, z, inspeccion: false }, extra));
  parte('_ala', 0, -10, 440, 52, 1, { f: o.ala || 0 });
  [-1, 1].forEach((sg, i) => parte('_mot' + i, sg * 105, -40, 80, 36, 2, { rot: Math.PI / 2, f: o.mot || 0 }));
  parte('_cola', 0, 120, 160, 34, 2, {});
  parte('_fus', 0, 0, 330, 58, 3, { rot: Math.PI / 2 });
  parte('_cab', 0, -118, 50, 50, 4, { f: o.mot || 0 });
  // caja que mide el inspector: el avión entero
  E.obj(id, 'rotulo', Object.assign({}, com, { x: off(PX, o.dx), y: off(PY, o.dy), texto: '', caja: [-200 * k, -170 * k, 400 * k, 315 * k] }));
  (o.agujeros || []).forEach(([hx, hy, ht], i) => E.obj(id + '_h' + i, 'rotulo', Object.assign({}, com, {
    t0: Math.max(o.t0, ht), x: off(PX + hx * k, o.dx), y: off(PY + hy * k, o.dy), texto: '•', size: 62 * k, col: ROJO, peso: 700, track: 0,
    pop: ht > 0.05, sfx: false, z: 6, inspeccion: false })));
}
const PX = 120, PY = -255;
const AGU = [[-55, -12], [60, -6], [-110, -18], [118, -10], [-165, -6], [170, -16], [-8, 40], [6, 72], [-6, 100], [-48, 120], [50, 118]];

// ---------- gancho ----------
// 0: En(0) la(1) Segunda(2) Guerra(3) Mundial(4) querían(5) blindar(6) los(7) aviones(8) donde(9) volvían(10) con(11) más(12) balazos(13)   [bocadillo «Reforzad las alas.»]
avion('av', { t0: 0, t1: w(2, 8) + 0.45, PX, PY,
  ala: [[0, 0], [w(0, 6), 0], [w(0, 8) + 0.3, 0.65, 'out'], [w(1, 4), 0.65], [w(1, 6) + 0.2, 0, 'inout']],
  mot: [[0, 0], [w(1, 9), 0], [w(1, 13) + 0.3, 1, 'out'], [w(2, 0), 1], [w(2, 3), 0.3, 'inout']],
  dy: [[0, 0], [w(2, 5), 0], [w(2, 8) + 0.45, 230, 'in']], a: [[0, 1], [w(2, 6), 1], [w(2, 8) + 0.45, 0]],
  agujeros: AGU.map((h, i) => [h[0], h[1], i < 3 ? 0 : (i < 7 ? 0.25 + (i - 3) * 0.3 : w(0, 11) + (i - 7) * 0.12)])
    .concat([[-105, -40, w(2, 2)], [105, -40, w(2, 2) + 0.12], [0, -118, w(2, 3)]]) });
E.sfx(w(0, 6), 'fill');
E.figura('yo', { t0: 0, t1: fin(0), x: -360, cara: true,
  poses: [[0, 'pensar'], [w(0, 11), 'manos_cabeza'], [w(1, 0), 'de_pie'], [w(1, 2), 'senalar'], [w(1, 4), 'apartarse'], [w(1, 7), 'senalar'], [wf(1, -1), 'celebrar'],
    [w(2, 0), 'senalar'], [w(2, 4), 'manos_cabeza'], [w(2, 9), 'senalar'], [w(2, 13), 'celebrar'],
    [w(3, 1), 'pensar'], [w(3, 4), 'celebrar'], [w(3, 7), 'senalar']],
  sonrisa: [[0, 0], [w(0, 11), -0.8], [w(1, 2), 0.4], [w(1, 4), -0.2], [w(1, 7), 0.8], [wf(1, -1), 1.5], [w(2, 4), -1], [w(2, 9), 0.6], [w(2, 13), 1.4], [w(3, 1), 0.2], [w(3, 4), 1.2]] });
E.figura('jefe', { t0: 0, t1: w(2, 0), sale: 0.25, x: 405, talla: 300, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'senalar'], [w(0, 5), 'ofrecer'], [w(1, 4), 'encoger'], [w(1, 9), 'de_pie']], sonrisa: [[0, 0.6], [w(1, 4), -0.6]] });
E.obj('rotGM', 'rotulo', { t0: w(0, 2) - 0.1, t1: w(0, 5), sale: 0.2, x: PX, y: -490, texto: 'SEGUNDA GUERRA MUNDIAL', size: 30, col: GRIS, pop: true, caja: [-250, -18, 500, 36] });
E.obj('bocaH', 'bocadillo', { t0: w(0, 5) + 0.03, t1: w(1, 0), sale: 0.2, x: 320, y: -480, w: 290, h: 76, texto: 'Reforzad las alas.', size: 30, pop: true,
  on: [[w(0, 5), 0], [w(0, 5) + 0.3, 1]], caja: [-145, -38, 290, 102] });
E.temblor(w(0, 13), 14, 0.45); E.golpe(w(0, 13), 0.05);

// 1: Un(0) matemático(1) Abraham(2) Wald(3) dijo(4) que(5) no(6) había(7) que(8) blindar(9) donde(10) no(11) tenían(12) ninguno(13)
E.obj('rotWald', 'rotulo', { t0: w(1, 2) - 0.1, t1: w(1, 9), sale: 0.2, x: PX, y: -490, texto: 'ABRAHAM WALD', size: 34, col: AM, peso: 700, pop: true, caja: [-170, -20, 340, 40] });
E.obj('chWald', 'chispas', { t0: w(1, 3), t1: w(1, 3) + 0.8, x: PX, y: -490, r0: 110, r1: 210, inspeccion: false });
E.golpe(w(1, 3), 0.04);
E.temblor(w(1, 6), 10, 0.35);
E.sfx(w(1, 9), 'fill');
[[-105, -40], [105, -40], [0, -118]].forEach(([x, y], i) => E.obj('pAv' + i, 'pulso', { t0: w(1, 13) + 0.3 + i * 0.08, t1: w(1, 13) + 0.95 + i * 0.08, x: PX + x * 0.9, y: PY + y * 0.9, r0: 30, r1: 100, inspeccion: false }));
E.obj('chAv', 'chispas', { t0: w(1, 13) + 0.3, t1: w(1, 13) + 1.1, x: PX, y: PY - 50, r0: 120, r1: 230, inspeccion: false });
E.destello(w(1, 13) + 0.3, 0.12);

// 2: Los(0) aviones(1) alcanzados(2) ahí(3) eran(4) los(5) que(6) no(7) volvían(8) Se(9) llama(10) sesgo(11) del(12) superviviente(13)
E.sfx(w(2, 5), 'whoosh'); E.temblor(w(2, 8), 12, 0.4);
avion('sv', { t0: w(2, 9), t1: w(3, 0), PX, PY, entra: 0.4, dx: [[w(2, 9), 160], [w(2, 9) + 0.5, 0, 'out']],
  luz: [[0, 0.6], [w(2, 11), 0.6], [w(2, 11) + 0.3, 1]], agujeros: AGU.map(h => [h[0], h[1], 0]) });
E.obj('rotSesgo', 'rotulo', { t0: w(2, 11) - 0.1, t1: w(3, 0), sale: 0.2, x: 140, y: -490, texto: 'SESGO DEL SUPERVIVIENTE', size: 32, col: AM, peso: 700, pop: true, caja: [-300, -20, 600, 40] });
E.obj('chSesgo', 'chispas', { t0: w(2, 13), t1: w(2, 13) + 0.8, x: 140, y: -490, r0: 150, r1: 280, inspeccion: false });
E.golpe(w(2, 13), 0.05);

// 3: Tres(0) preguntas(1) antes(2) de(3) copiar(4) a(5) quien(6) le(7) ha(8) ido(9) bien(10)
// «copiar a quien le ha ido bien»: un muñeco gris celebra junto a su montón de monedas y el nuestro copia su pose
E.figura('exito', { t0: w(3, 2) - 0.2, t1: N[0].T - 0.05, sale: 0.2, x: 400, talla: 380, color: 'gris', dir: -1, cara: true, poses: [[0, 'celebrar']], sonrisa: 1.4 });
E.obj('pilaEx', 'pila', { t0: w(3, 6) - 0.1, t1: N[0].T - 0.05, sale: 0.2, x: 225, n: 6, w: 140, hh: 24, refl: true,
  k: [[w(3, 6), 0], [wf(3, -1) + 0.2, 6, 'out']], barrido: [wf(3, -1) + 0.2], caja: [-70, -130, 140, 130] });
E.sfx(w(3, 6), 'fill');
[0, 1, 2].forEach(i => { const a = w(3, 0) + 0.08 + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 20 + i * 100, y: -480, r: 32, n: '?', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 0.4]], caja: [-32, -32, 64, 64] }); });
E.destello(wf(3, -1), 0.12);

// ---------- 1 · ¿cuántos hicieron lo mismo y no salieron adelante? ----------
// 4: La(0) primera(1) cuántos(2) hicieron(3) lo(4) mismo(5) y(6) no(7) salieron(8) adelante(9)
// 5: De(0) los(1) que(2) fracasan(3) no(4) se(5) escriben(6) libros(7)
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'mismo' });
E.figura('yoP1', { t0: N[0].S - 0.1, t1: fin(1), x: -360, cara: true,
  poses: [[0, 'pensar'], [w(4, 3), 'levantar'], [w(4, 7), 'senalar'], [w(5, 0), 'senalar'], [w(5, 4), 'encoger']],
  sonrisa: [[0, 0], [w(4, 3), 0.8], [w(4, 7), -0.3], [w(5, 4), -0.8]] });
const GX = [-150, -20, 110, 240, 370], SOB = 2;
GX.forEach((x, i) => { const s = i === SOB;
  E.figura('gente' + i, { t0: N[0].S - 0.1 + i * 0.08, t1: s ? fin(1) : w(5, 3) + 0.3, sale: 0.3, x, talla: 240, color: 'gris', dir: i < 2 ? 1 : -1,
    colorK: s ? [[0, 0], [w(4, 8), 0], [w(4, 9) + 0.3, 1]] : undefined,
    luz: s ? 1 : [[0, 1], [w(4, 7) + i * 0.06, 1], [w(4, 8) + 0.2 + i * 0.06, 0.4]],
    poses: s ? [[0, 'de_pie'], [w(4, 3), 'levantar'], [w(4, 8), 'celebrar']] : [[0, 'de_pie'], [w(4, 3), 'levantar'], [w(4, 7) + i * 0.06, 'triste']] }); });
E.obj('mismo', 'relleno', { t0: N[0].S - 0.1, t1: fin(1), x: 110, y: -470, w: 400, h: 40, pop: true, rotulo: 'HICIERON LO MISMO',
  f: [[w(4, 3), 0], [w(4, 5) + 0.3, 1, 'out']], caja: [-200, -54, 400, 74] });
E.obj('salieron', 'relleno', { t0: N[0].S + 0.15, t1: fin(1), x: 110, y: -365, w: 400, h: 40, pop: true, rotulo: 'SALIERON ADELANTE',
  f: [[w(4, 7), 0], [w(4, 9) + 0.3, 0.2, 'out']], caja: [-200, -54, 400, 74] });
E.sfx(w(4, 3), 'fill'); E.sfx(w(4, 7), 'fill');
E.obj('chSob', 'chispas', { t0: w(4, 9) + 0.2, t1: w(4, 9) + 1.0, x: 110, y: -150, r0: 80, r1: 170, inspeccion: false });
E.golpe(w(4, 9) + 0.2, 0.04);
E.obj('fracasan', 'rotulo', { t0: w(5, 3) + 0.4, t1: fin(1), x: -40, y: -200, texto: 'FRACASAN', size: 28, col: GRIS, pop: true, caja: [-90, -16, 180, 32] });
E.obj('libros', 'pila', { t0: w(5, 5) - 0.1, t1: fin(1), x: 255, n: 5, w: 130, hh: 26, sobrevive: true, r: 60, oy: -60, refl: true,
  k: [[w(5, 5), 0], [wf(5, -1), 5, 'out']], barrido: [wf(5, -1)], caja: [-65, -120, 130, 120] });
E.obj('rotLibros', 'rotulo', { t0: w(5, 7) - 0.1, t1: fin(1), x: 255, y: -170, texto: 'LIBROS', size: 26, col: AM, pop: true, caja: [-60, -15, 120, 30] });
E.sfx(w(5, 5), 'fill');
E.temblor(w(5, 3), 8, 0.3);

// ---------- 2 · ¿qué tenía él que tú no tienes? ----------
// 6: La(0) segunda(1) qué(2) tenía(3) él(4) que(5) tú(6) no(7) tienes(8)
// 7: El(0) dinero(1) los(2) contactos(3) o(4) diez(5) años(6) de(7) ventaja(8) no(9) salen(10) en(11) la(12) entrevista(13)
E.numero(2, N[1].T, N[1].S, { desde: 'libros', hacia: 'din' });
E.figura('yoP2', { t0: N[1].S - 0.1, t1: fin(2), x: -360, cara: true,
  poses: [[0, 'pensar'], [w(6, 4), 'senalar'], [w(6, 6), 'encoger'], [w(7, 1), 'senalar'], [w(7, 9), 'triste']],
  sonrisa: [[0, 0], [w(6, 4), 0.5], [w(6, 6), -0.6], [w(7, 1), 0.3], [w(7, 9), -1]] });
E.figura('el2', { t0: w(6, 3) - 0.1, t1: fin(2), x: 410, talla: 380, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'celebrar'], [w(7, 9), 'ofrecer'], [w(7, 13), 'senalar']], sonrisa: 1.2 });
const BX = 55;
E.obj('din', 'relleno', { t0: N[1].S - 0.1, t1: fin(2), x: BX, y: -470, w: 300, h: 40, pop: true, rotulo: 'EL DINERO',
  f: [[w(7, 0), 0], [w(7, 1) + 0.4, 1, 'out']], luz: [[0, 1], [w(7, 9), 1], [w(7, 10) + 0.2, 0.35]], caja: [-150, -54, 300, 74] });
E.obj('con', 'relleno', { t0: N[1].S + 0.1, t1: fin(2), x: BX, y: -370, w: 300, h: 40, pop: true, rotulo: 'LOS CONTACTOS',
  f: [[w(7, 2), 0], [w(7, 3) + 0.4, 1, 'out']], luz: [[0, 1], [w(7, 9), 1], [w(7, 10) + 0.25, 0.35]], caja: [-150, -54, 300, 74] });
E.obj('ven', 'relleno', { t0: N[1].S + 0.25, t1: fin(2), x: BX, y: -270, w: 300, h: 40, pop: true, sobrevive: true,
  f: [[w(7, 5), 0], [w(7, 8) + 0.3, 1, 'out']], luz: [[0, 1], [w(7, 9), 1], [w(7, 10) + 0.3, 0.35]], caja: [-150, -20, 300, 40] });
E.obj('anios', 'contador', { t0: w(7, 4), t1: N[2].T, sale: 0.2, x: BX - 70, y: -318, size: 40, suf: ' AÑOS', miles: false, pop: true,
  v: [[w(7, 5), 0], [w(7, 6) + 0.3, 10, 'out']], luz: [[0, 1], [w(7, 9), 1], [w(7, 10) + 0.3, 0.35]], caja: [-85, -22, 170, 44] });
E.sfx(w(7, 0), 'fill'); E.sfx(w(7, 2), 'fill'); E.sfx(w(7, 5), 'fill');
E.obj('chVen', 'chispas', { t0: w(7, 8) + 0.3, t1: w(7, 8) + 1.0, x: BX, y: -270, r0: 90, r1: 180, inspeccion: false });
E.golpe(w(7, 8) + 0.3, 0.04);
// «no salen en la entrevista»: él habla (bocadillo sin texto) y las barras se apagan
E.obj('bocaEnt', 'bocadillo', { t0: w(7, 9), t1: fin(2) - 0.1, sale: 0.2, x: 335, y: -470, w: 130, h: 64, on: 1, pop: true, caja: [-65, -32, 130, 90] });
E.temblor(w(7, 10), 10, 0.35);

// ---------- 3 · ¿fue el método o fue la suerte? ----------
// 8: La(0) tercera(1) fue(2) el(3) método(4) o(5) fue(6) la(7) suerte(8)
// 9: Si(0) solo(1) le(2) funcionó(3) a(4) uno(5) no(6) es(7) un(8) método(9)
E.numero(3, N[2].T, N[2].S, { desde: 'ven', hacia: 'metodo' });
E.figura('yoP3', { t0: N[2].S - 0.1, t1: TC, x: -360, cara: true,
  poses: [[0, 'pensar'], [w(8, 3), 'senalar'], [w(8, 6), 'encoger'], [w(9, 0), 'senalar'], [w(9, 6), 'apartarse']],
  sonrisa: [[0, 0], [w(8, 3), 0.6], [w(8, 6), -0.2], [w(9, 0), 0.4], [w(9, 6), -1]] });
E.figura('el3', { t0: w(8, 2) - 0.1, t1: TC, x: 430, talla: 320, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(8, 5), 'levantar'], [w(8, 8) + 0.2, 'celebrar']], sonrisa: 1 });
const MX = -30;
E.obj('metodo', 'lista', { t0: N[2].S - 0.1, t1: TC, x: MX, y: -320, n: 3, w: 260, gap: 66, pop: true, r: 70,
  p: [[w(8, 3), 0], [w(8, 4) + 0.5, 3, 'lin'], [w(9, 6), 3], [wf(9, -1), 0, 'inout']], brillo: [[w(8, 3), 0], [w(8, 4) + 0.5, 3, 'lin'], [w(9, 6), 3], [wf(9, -1), 0, 'inout']],
  caja: [-130, -84, 260, 168] });
E.sfx(w(8, 3), 'fill');
E.obj('rotMet', 'rotulo', { t0: w(8, 3) - 0.1, t1: w(9, 6), sale: 0.15, x: MX, y: -470, texto: 'EL MÉTODO', size: 30, col: AM, pop: true, caja: [-110, -18, 220, 36] });
E.obj('rotSuerte', 'rotulo', { t0: w(8, 7) - 0.1, t1: TC, x: 285, y: -470, texto: 'LA SUERTE', size: 30, col: GRIS, pop: true, caja: [-100, -18, 200, 36] });
E.obj('suerte', 'moneda', { t0: w(8, 5) - 0.05, t1: TC, x: 285, r: 36, n: '?', pop: true, libre: true, estela: 4,
  y: [[w(8, 5), -190], [w(8, 7), -395, 'out'], [w(8, 8) + 0.35, -190, 'in'], [w(9, 2), -190], [w(9, 3) + 0.2, -395, 'out'], [w(9, 5) + 0.3, -190, 'in']],
  s: [[w(8, 5), 1], [w(8, 7), 0.3], [w(8, 8), 1], [w(9, 2), 1], [w(9, 3), 0.3], [w(9, 5), 1]], caja: [-36, -36, 72, 72] });
E.obj('cuad', 'cuadricula', { t0: w(9, 0) - 0.1, t1: TC, x: MX, y: -170, cols: 5, rows: 1, lado: 46, gap: 14, on: [2], pop: true,
  p: [[w(9, 4), 0], [w(9, 5) + 0.3, 1, 'out']], caja: [-150, -23, 300, 46] });
E.obj('chUno', 'chispas', { t0: w(9, 5) + 0.3, t1: w(9, 5) + 1.0, x: MX, y: -170, r0: 30, r1: 90, inspeccion: false });
E.obj('noMet', 'rotulo', { t0: w(9, 6) + 0.02, t1: TC, x: MX, y: -470, texto: 'NO ES UN MÉTODO', size: 28, col: ROJO, pop: true, caja: [-160, -17, 320, 34] });
E.temblor(w(9, 9), 12, 0.4);
E.destello(wf(9, -1) + 0.1, 0.1);

// ---------- cierre: resumen y envío ----------
// 10: Solo(0) oyes(1) a(2) los(3) que(4) llegaron(5) Los(6) demás(7) no(8) dan(9) charlas(10)
// 11: Mándaselo(0) a(1) ese(2) amigo(3) que(4) quiere(5) dejarlo(6) todo(7) como(8) hizo(9) un(10) famoso(11)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(10, 5), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, items: ['¿Cuántos?', '¿Qué tenía?', '¿Suerte?'], gap: 270,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [w(10, 5)], caja: [-400, -60, 800, 200] });
E.obj('confC', 'confeti', { t0: w(10, 10), t1: w(10, 10) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(w(10, 10), 0.22); E.golpe(w(10, 10), 0.04);
E.figura('yoF', { t0: w(11, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(11, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(11, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(11, 11)], vuelo: [[wf(11, -1), 0], [wf(11, -1) + 0.5, 1, 'in']] });
