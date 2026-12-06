// L76 · El coste por uso (estilo B; reglas 15, 20, 21, 24)
// Idea visual: dos etiquetas de precio, 200 € y 50 €; al dividir entre los días de uso, la de 200 rueda hasta 1 € y la de 50
// se queda en 5 €. Tres reglas: contar los usos antes de pagar (casillas que se marcan junto al botón de pagar), gastar en
// lo de cada día (colchón, zapatos y silla que se amortizan) y lo de una vez, alquilado o prestado (el traje de una boda).
// Contador que suma: los días de uso (200 y 10) y las etiquetas que ruedan. Algo que se rellena en cada punto.
// Regla 20: «El barato, que es lo mismo.» va en bocadillo del muñeco durante el gancho; la voz solo narra.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.25 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(3, 0), gap: 70, y: 360 } });

// «La primera: // …» → T en «La», S en la primera palabra del punto
const N = [4, 6, 8].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(10, 0) - 0.1;   // resumen
const ROJO = '#e4574f';
const GRIS = '#9a9c9b';
const AM = '#e6ce46';

E.camara([
  [0, [0, -380, 1.04]], [w(0, 5), [10, -385, 1.06]], [w(0, 12), [-15, -390, 1.07]], [w(1, 0), [0, -380, 1.02]], [w(1, 8), [10, -385, 1.05]],
  [w(2, 0), [0, -380, 1.02]], [w(2, 9), [10, -385, 1.04]], [w(2, 15), [-10, -385, 1.05]], [w(3, 0), [0, -385, 1.03]], [N[0].T, [10, -390, 1.05]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(5, 0), [15, -385, 1.04]], [w(5, 8), [-10, -385, 1.05]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(7, 0), [-15, -385, 1.03]], [w(7, 9), [10, -385, 1.05]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(9, 0), [-10, -385, 1.04]], [w(9, 6), [10, -385, 1.06]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// ---------- gancho ----------
// 0: Un(0) abrigo(1) de(2) 200(3) euros(4) puede(5) salirte(6) más(7) barato(8) que(9) uno(10) de(11) 50(12)   [bocadillo «El barato, que es lo mismo.»]
// el muñeco duda entre dos etiquetas; coge la de 50 («el barato») y en «más barato» la de 200 se enciende con un golpe
const TX = 230;
E.figura('yo', { t0: 0, t1: w(1, 0), sale: 0.25, x: -340, cara: true,
  poses: [[0, 'pensar'], [w(0, 1), 'senalar'], [w(0, 5), 'pensar'], [w(0, 8), 'encoger'], [w(0, 10), 'senalar']],
  sonrisa: [[0, 0.6], [w(0, 5), 0.2], [w(0, 8), -0.6], [w(0, 12), 0.4]] });
E.obj('bocaH', 'bocadillo', { t0: 0, t1: w(0, 9), sale: 0.2, x: -70, y: -490, w: 400, h: 78, texto: 'El barato, que es lo mismo.', size: 30,
  on: [[0, 0.3], [0.5, 1]], caja: [-200, -39, 400, 104] });
E.obj('t200', 'etiqueta', { t0: 0, t1: w(1, 0), sale: 0.25, x: TX, y: -360, w: 280, h: 120, miles: false,
  v: [[0, 200]], on: [[0, 0.25], [w(0, 3) - 0.1, 0.25], [w(0, 3) + 0.2, 1, 'out']],
  rot: [[0, -0.06], [0.8, 0.05, 'inout'], [1.6, -0.04, 'inout'], [2.4, 0.03, 'inout'], [w(0, 8), 0]],
  s: [[0, 1], [w(0, 8), 1], [w(0, 8) + 0.2, 1.15, 'out'], [w(0, 8) + 0.5, 1, 'inout']], caja: [-140, -60, 280, 120] });
E.obj('t50', 'etiqueta', { t0: 0, t1: w(1, 0), sale: 0.25, x: TX, y: -170, w: 280, h: 120, miles: false,
  v: [[0, 50]], on: [[0, 1], [w(0, 3) - 0.1, 1], [w(0, 3) + 0.2, 0.2, 'out'], [w(0, 12), 0.2], [w(0, 12) + 0.25, 0.6, 'out']],
  rot: [[0, 0.05], [0.9, -0.05, 'inout'], [1.8, 0.04, 'inout'], [w(0, 8), 0]], caja: [-140, -60, 280, 120] });
E.obj('pulsoH', 'pulso', { t0: w(0, 3), t1: w(0, 3) + 0.6, x: TX, y: -360, r0: 60, r1: 200, inspeccion: false });
E.obj('chH', 'chispas', { t0: w(0, 8), t1: w(0, 8) + 0.8, x: TX, y: -360, r0: 120, r1: 230, inspeccion: false });
E.golpe(w(0, 8), 0.05); E.destello(w(0, 8), 0.15); E.sfx(w(0, 3), 'pop');
E.temblor(w(0, 12) + 0.1, 8, 0.3);

// 1: Se(0) llama(1) coste(2) por(3) uso(4) lo(5) que(6) pagas(7) dividido(8) entre(9) las(10) veces(11) que(12) lo(13) usas(14)
// la fórmula se monta por piezas: LO QUE PAGAS / línea que se rellena / VECES QUE LO USAS
const FX = 170;
E.figura('yo1', { t0: w(1, 0) - 0.05, t1: w(2, 0), sale: 0.25, x: -350, cara: true,
  poses: [[0, 'de_pie'], [w(1, 2), 'senalar'], [w(1, 5), 'ofrecer'], [w(1, 8), 'pensar'], [w(1, 11), 'senalar'], [wf(1, -1), 'celebrar']],
  sonrisa: [[0, 0.4], [w(1, 2), 1], [w(1, 8), 0.4], [wf(1, -1), 1.4]] });
E.obj('rotCPU', 'rotulo', { t0: w(1, 2) - 0.1, t1: w(2, 0), sale: 0.25, x: FX, y: -470, texto: 'COSTE POR USO', size: 36, col: AM, peso: 700, pop: true, caja: [-170, -21, 340, 42] });
E.obj('chCPU', 'chispas', { t0: w(1, 4), t1: w(1, 4) + 0.8, x: FX, y: -470, r0: 100, r1: 220, inspeccion: false });
E.golpe(w(1, 4), 0.04);
E.obj('pagas', 'rotulo', { t0: w(1, 5), t1: w(2, 0), sale: 0.2, x: FX, y: -350, texto: 'LO QUE PAGAS', size: 30, col: '#c9ccca', pop: true, caja: [-130, -18, 260, 36] });
E.obj('monP', 'moneda', { t0: w(1, 7) - 0.1, t1: w(2, 0), sale: 0.2, x: FX - 190, y: -350, r: 26, n: '€', pop: true, sfx: true, caja: [-26, -26, 52, 52] });
E.obj('linea', 'relleno', { t0: w(1, 8) - 0.1, t1: w(2, 0), sale: 0.2, x: FX, y: -280, w: 380, h: 26, pop: true,
  f: [[w(1, 8), 0], [w(1, 9) + 0.2, 1, 'out']], caja: [-190, -13, 380, 26] });
E.sfx(w(1, 8), 'fill');
E.obj('usas', 'rotulo', { t0: w(1, 10), t1: w(2, 0), sale: 0.2, x: FX, y: -210, texto: 'VECES QUE LO USAS', size: 30, col: '#c9ccca', pop: true, caja: [-170, -18, 340, 36] });
E.obj('diasF', 'dias', { t0: w(1, 11), t1: w(2, 0), sale: 0.2, x: FX, y: -120, gap: 64, pop: true,
  luz: [[w(1, 11), -1], [wf(1, -1) + 0.2, 6, 'lin']], caja: [-222, -32, 444, 64] });
E.obj('chF', 'chispas', { t0: wf(1, -1) + 0.2, t1: wf(1, -1) + 1.0, x: FX, y: -280, r0: 120, r1: 230, inspeccion: false });
E.destello(wf(1, -1) + 0.2, 0.1);

// 2: El(0) de(1) 200(2) si(3) te(4) lo(5) pones(6) 200(7) días(8) sale(9) a(10) un(11) euro(12) por(13) día(14)
//    El(15) de(16) 50(17) si(18) te(19) lo(20) pones(21) diez(22) sale(23) a(24) cinco(25)
// dos filas: cada etiqueta con su contador de días; al dividir, la de 200 rueda hasta 1 € y la de 50 se queda en 5 €
E.figura('yo2', { t0: w(2, 0) - 0.05, t1: fin(0), sale: 0.25, x: -370, cara: true,
  poses: [[0, 'de_pie'], [w(2, 1), 'senalar'], [w(2, 6), 'coger'], [w(2, 9), 'senalar'], [w(2, 12), 'celebrar'], [w(2, 15), 'de_pie'], [w(2, 16), 'senalar'],
    [w(2, 21), 'coger'], [w(2, 24), 'encoger'], [w(3, 0), 'senalar'], [w(3, 3), 'celebrar']],
  sonrisa: [[0, 0.4], [w(2, 12), 1.5], [w(2, 15), 0.5], [w(2, 24), -0.8], [w(3, 0), 0.6], [w(3, 3), 1.4]] });
const RX = -70, CX = 280;
E.obj('eA', 'etiqueta', { t0: w(2, 1) - 0.1, t1: w(3, 0) - 0.05, sale: 0.25, x: RX, y: -430, w: 250, h: 104, miles: false, pop: true,
  v: [[0, 200], [w(2, 9), 200], [w(2, 12) + 0.2, 1, 'inout']], on: 1, caja: [-125, -52, 250, 104] });
E.obj('dA', 'contador', { t0: w(2, 5), t1: w(3, 0) - 0.05, sale: 0.25, x: CX, y: -430, size: 64, col: 'txt', suf: ' DÍAS', miles: false, pop: true,
  v: [[w(2, 6), 0], [w(2, 8) + 0.2, 200, 'out']], caja: [-120, -36, 240, 72] });
E.obj('rA', 'relleno', { t0: w(2, 5), t1: w(3, 0) - 0.05, sale: 0.25, x: CX, y: -365, w: 240, h: 22, f: [[w(2, 6), 0], [w(2, 8) + 0.2, 1, 'out']], caja: [-120, -11, 240, 22] });
E.sfx(w(2, 6), 'fill');
E.obj('pdA', 'rotulo', { t0: w(2, 13) - 0.1, t1: w(3, 0) - 0.05, sale: 0.2, x: RX, y: -350, texto: 'POR DÍA', size: 26, col: AM, pop: true, caja: [-70, -16, 140, 32] });
E.obj('chA', 'chispas', { t0: w(2, 12) + 0.2, t1: w(2, 12) + 1.0, x: RX, y: -430, r0: 110, r1: 210, inspeccion: false });
E.golpe(w(2, 12) + 0.2, 0.04);
E.obj('eB', 'etiqueta', { t0: w(2, 16) - 0.1, t1: w(3, 0) - 0.05, sale: 0.25, x: RX, y: -220, w: 250, h: 104, miles: false, pop: true,
  v: [[0, 50], [w(2, 23), 50], [w(2, 25) + 0.2, 5, 'inout']], on: 0.35, caja: [-125, -52, 250, 104] });
E.obj('dB', 'contador', { t0: w(2, 19), t1: w(3, 0) - 0.05, sale: 0.25, x: CX, y: -220, size: 64, col: 'txt', suf: ' DÍAS', miles: false, pop: true,
  v: [[w(2, 21), 0], [w(2, 22) + 0.3, 10, 'out']], caja: [-120, -36, 240, 72] });
E.obj('rB', 'relleno', { t0: w(2, 19), t1: w(3, 0) - 0.05, sale: 0.25, x: CX, y: -155, w: 240, h: 22, f: [[w(2, 21), 0], [w(2, 22) + 0.3, 0.05, 'out']], caja: [-120, -11, 240, 22] });
E.sfx(w(2, 21), 'fill');
E.obj('pdB', 'rotulo', { t0: wf(2, -1), t1: w(3, 0) - 0.05, sale: 0.2, x: RX, y: -140, texto: 'POR DÍA', size: 26, col: ROJO, pop: true, caja: [-70, -16, 140, 32] });
E.temblor(w(2, 25) + 0.2, 10, 0.35);

// 3: Tres(0) reglas(1) para(2) aplicarlo(3): tres monedas; la primera crece y pasa a la regla uno
E.obj('rayos3', 'rayos', { t0: w(3, 0), t1: fin(0), x: 120, y: -330, r: 300, z: -2, p: [[w(3, 0), 0], [w(3, 3), 1, 'out']], inspeccion: false });
[0, 1, 2].forEach(i => { const a = w(3, 0) + i * 0.12;
  E.obj('m' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 120 + (i - 1) * 125, y: -330, r: 40, n: i + 1, pop: true, sfx: true,
    s: i === 0 ? [[0, 1], [w(3, 3), 1], [w(3, 3) + 0.35, 1.4, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 0.4]], caja: [-40, -40, 80, 80] }); });
E.obj('ch3', 'chispas', { t0: w(3, 3) + 0.3, t1: w(3, 3) + 1.1, x: -5, y: -330, r0: 60, r1: 150, inspeccion: false });
E.destello(w(3, 3), 0.12);

// ---------- 1 · calcula los usos antes de pagar ----------
// 4: La(0) primera(1) calcula(2) los(3) usos(4) antes(5) de(6) pagar(7)
// 5: Si(0) no(1) sabes(2) cuándo(3) te(4) lo(5) vas(6) a(7) poner(8) ya(9) tienes(10) la(11) respuesta(12)
E.numero(1, N[0].T, N[0].S, { desde: 'm1', hacia: 'usos' });
const LX = 0, PX = 330;
E.figura('yoP1', { t0: N[0].S - 0.1, t1: fin(1), x: -370, cara: true,
  poses: [[0, 'de_pie'], [w(4, 2), 'pensar'], [w(4, 3), 'senalar'], [w(4, 5), 'apartarse'], [w(5, 0), 'pensar'], [w(5, 3), 'encoger'], [w(5, 9), 'senalar'], [wf(5, -1), 'celebrar']],
  sonrisa: [[0, 0.2], [w(4, 3), 0.8], [w(4, 5), 0.3], [w(5, 3), -0.6], [w(5, 9), 0.6], [wf(5, -1), 1.4]] });
E.obj('rotUsos', 'rotulo', { t0: N[0].S, t1: fin(1), x: LX, y: -470, texto: 'USOS', size: 30, col: AM, pop: true, caja: [-60, -18, 120, 36] });
E.obj('usos', 'lista', { t0: N[0].S - 0.1, t1: fin(1), x: LX, y: -300, n: 3, w: 240, gap: 70, pop: true, r: 70,
  p: [[w(4, 3), 0], [w(4, 4) + 0.6, 3, 'lin'], [w(5, 2), 3], [w(5, 8), 0, 'inout']], brillo: [[w(4, 3), 0], [w(4, 4) + 0.6, 3, 'lin'], [w(5, 2), 3], [w(5, 8), 0, 'inout']],
  caja: [-120, -88, 240, 176] });
E.sfx(w(4, 3), 'fill');
// «antes de pagar»: el botón de pagar espera, apagado, hasta que la cuenta está hecha
E.obj('pagar', 'compra', { t0: w(4, 5) - 0.15, t1: fin(1), x: PX, y: -230, w: 220, h: 320, pop: true, boton: 'PAGAR',
  espera: 1, luz: [[0, 1], [w(5, 10), 1], [w(5, 12) + 0.2, 0.35]], caja: [-110, -160, 220, 320] });
E.obj('chU', 'chispas', { t0: w(4, 4) + 0.6, t1: w(4, 4) + 1.4, x: LX, y: -300, r0: 100, r1: 200, inspeccion: false });
E.golpe(w(4, 4) + 0.6, 0.03);
// «Si no sabes cuándo te lo vas a poner»: los días se encienden sin parar en ninguno, las casillas se vacían y aparece «?»
E.obj('diasP1', 'dias', { t0: w(5, 0), t1: fin(1), sale: 0.2, x: LX - 15, y: -110, gap: 54, pop: true,
  luz: [[w(5, 0), 0], [w(5, 3), 6, 'inout'], [w(5, 6), 1, 'inout'], [w(5, 8), 5, 'inout'], [w(5, 9), -1, 'inout']], caja: [-192, -32, 384, 64] });
E.obj('duda', 'moneda', { t0: w(5, 3), t1: fin(1), sale: 0.2, sobrevive: true, x: PX, y: -460, r: 36, n: '?', pop: true, sfx: true,
  s: [[0, 1], [w(5, 12), 1], [w(5, 12) + 0.3, 1.3, 'back']], caja: [-36, -36, 72, 72] });
E.temblor(w(5, 12), 10, 0.35); E.destello(wf(5, -1), 0.12);

// ---------- 2 · gasta más en lo de cada día ----------
// 6: La(0) segunda(1) gasta(2) más(3) en(4) lo(5) de(6) cada(7) día(8)
// 7: El(0) colchón(1) los(2) zapatos(3) o(4) la(5) silla(6) de(7) trabajo(8) lo(9) que(10) usas(11) a(12) diario(13) se(14) amortiza(15) solo(16)
E.numero(2, N[1].T, N[1].S, { desde: 'duda', hacia: 'gasto' });
const BX = 140;
E.figura('yoP2', { t0: N[1].S - 0.1, t1: fin(2), x: -370, cara: true,
  poses: [[0, 'de_pie'], [w(6, 2), 'ofrecer'], [w(6, 5), 'senalar'], [w(7, 0), 'senalar'], [w(7, 3), 'ofrecer'], [w(7, 6), 'senalar'], [w(7, 9), 'pensar'], [w(7, 15), 'celebrar']],
  sonrisa: [[0, 0.3], [w(6, 2), 0.9], [w(7, 9), 0.5], [w(7, 15), 1.5]] });
E.obj('gasto', 'pila', { t0: N[1].S - 0.1, t1: w(7, 0) + 0.1, sale: 0.25, x: BX, n: 7, w: 160, hh: 24, pop: true, r: 60, oy: -70,
  k: [[w(6, 2), 1], [w(6, 4) + 0.2, 7, 'out']], caja: [-80, -160, 160, 160], refl: true });
E.sfx(w(6, 2), 'fill');
E.obj('dias2', 'dias', { t0: w(6, 4), t1: w(7, 0) + 0.1, sale: 0.2, x: BX, y: -440, gap: 64, pop: true,
  luz: [[w(6, 5), -1], [wf(6, -1) + 0.4, 6, 'lin']], caja: [-222, -32, 444, 64] });
E.obj('rotDia', 'rotulo', { t0: w(6, 7) - 0.1, t1: w(7, 0) + 0.1, sale: 0.2, x: BX, y: -350, texto: 'CADA DÍA', size: 28, col: AM, pop: true, caja: [-80, -17, 160, 34] });
E.obj('ch6', 'chispas', { t0: w(6, 4) + 0.2, t1: w(6, 4) + 1.0, x: BX, y: -150, r0: 70, r1: 160, inspeccion: false });
// tres barras de amortización: entran con cada cosa y se llenan solas a la vez en «se amortiza solo»
const COSAS = [{ id: 'colchon', k: 1, rot: 'COLCHÓN', y: -440 }, { id: 'zapatos', k: 3, rot: 'ZAPATOS', y: -310 }, { id: 'silla', k: 6, rot: 'SILLA DE TRABAJO', y: -180 }];
COSAS.forEach((q, i) => { const a = w(7, q.k);
  E.obj(q.id, 'relleno', { t0: a - 0.15, t1: i === 0 ? fin(2) : N[2].T + 0.2, sale: 0.25, x: BX, y: q.y, w: 380, h: 42, pop: true, rotulo: q.rot, sobrevive: i === 0,
    f: [[a, 0], [a + 0.4, 0.12, 'out'], [w(7, 15) + i * 0.12, 0.12], [w(7, 16) + 0.3 + i * 0.12, 1, 'out']],
    luz: i === 0 ? 1 : [[0, 1], [N[2].T - 0.2, 1]], barrido: [w(7, 16) + 0.35 + i * 0.12], caja: [-190, -55, 380, 76] }); });
E.sfx(w(7, 1), 'fill'); E.sfx(w(7, 15), 'fill');
E.obj('ch7', 'chispas', { t0: wf(7, -1) + 0.3, t1: wf(7, -1) + 1.1, x: BX, y: -310, r0: 120, r1: 240, inspeccion: false });
E.golpe(wf(7, -1) + 0.3, 0.04); E.destello(wf(7, -1) + 0.3, 0.12);

// ---------- 3 · lo de una vez, alquilado o prestado ----------
// 8: La(0) tercera(1) lo(2) de(3) una(4) vez(5) alquilado(6) o(7) prestado(8)
// 9: Un(0) traje(1) para(2) una(3) sola(4) boda(5) sale(6) carísimo(7) por(8) uso(9)
E.numero(3, N[2].T, N[2].S, { desde: 'colchon', hacia: 'unaVez' });
E.figura('yoP3', { t0: N[2].S - 0.1, t1: TC, x: -370, cara: true,
  poses: [[0, 'de_pie'], [w(8, 2), 'senalar'], [w(8, 6), 'coger'], [w(8, 8) + 0.3, 'celebrar'], [w(9, 0), 'de_pie'], [w(9, 1), 'senalar'], [w(9, 6), 'encoger'], [w(9, 7), 'manos_cabeza']],
  sonrisa: [[0, 0.3], [w(8, 6), 1], [w(8, 8) + 0.3, 1.4], [w(9, 1), 0.4], [w(9, 7), -1.4]] });
E.obj('unaVez', 'moneda', { t0: N[2].S - 0.1, t1: TC, sale: 0.2, x: -60, y: -460, r: 40, n: 1, pop: true, sfx: false, caja: [-40, -40, 80, 80] });
E.obj('rotVez', 'rotulo', { t0: w(8, 4) - 0.1, t1: TC, sale: 0.2, x: -60, y: -385, texto: 'UNA VEZ', size: 26, col: AM, pop: true, caja: [-70, -16, 140, 32] });
[{ id: 'tienda', x: 140, k: 6, rot: 'ALQUILADO' }, { id: 'amigo', x: 380, k: 8, rot: 'PRESTADO' }].forEach(q => { const a = w(8, q.k);
  E.figura(q.id, { t0: a - 0.25, t1: w(9, 0), sale: 0.2, x: q.x, talla: 300, color: 'gris', dir: -1, cara: true, poses: [[0, 'de_pie'], [a, 'ofrecer']], sonrisa: 0.8 });
  E.obj(q.id + 'R', 'rotulo', { t0: a - 0.1, t1: w(9, 0), sale: 0.2, x: q.x, y: -360, texto: q.rot, size: 26, col: GRIS, pop: true, caja: [-90, -16, 180, 32] });
  E.obj(q.id + 'P', 'pieza', { t0: a + 0.1, t1: a + 0.75, entra: 0.06, sale: 0.12, r: 22, libre: true, inspeccion: false,
    x: [[a + 0.1, q.x - 60], [a + 0.7, -280, 'inout']], y: [[a + 0.1, -180], [a + 0.4, -280], [a + 0.7, -200, 'in']] });
  E.sfx(a + 0.1, 'whoosh'); });
E.obj('ch8', 'chispas', { t0: w(8, 8) + 0.75, t1: w(8, 8) + 1.5, x: -280, y: -200, r0: 50, r1: 130, inspeccion: false });
// «Un traje para una sola boda»: un solo día encendido; «sale carísimo por uso»: la barra del coste por uso se llena de golpe
E.obj('rotBoda', 'rotulo', { t0: w(9, 3) - 0.1, t1: TC, sale: 0.2, x: 210, y: -445, texto: 'UNA SOLA BODA', size: 28, col: GRIS, pop: true, caja: [-120, -17, 240, 34] });
E.obj('cpu', 'relleno', { t0: w(9, 1) - 0.1, t1: TC, sale: 0.2, x: 140, y: -230, w: 380, h: 46, pop: true, rotulo: 'COSTE POR USO',
  f: [[w(9, 6), 0], [w(9, 7) + 0.3, 1, 'out']], caja: [-190, -57, 380, 80] });
E.sfx(w(9, 6), 'fill');
E.obj('caro', 'rotulo', { t0: w(9, 7), t1: TC, sale: 0.2, x: 140, y: -140, texto: 'CARÍSIMO', size: 34, col: ROJO, peso: 700, pop: true, caja: [-100, -20, 200, 40] });
E.temblor(w(9, 7) + 0.1, 14, 0.45); E.golpe(w(9, 7) + 0.1, 0.05);

// ---------- cierre: resumen y envío ----------
// 10: Barato(0) no(1) es(2) lo(3) que(4) cuesta(5) poco(6) es(7) lo(8) que(9) se(10) usa(11) mucho(12)
// 11: Mándaselo(0) a(1) ese(2) amigo(3) que(4) tiene(5) el(6) armario(7) lleno(8) de(9) ropa(10) sin(11) estrenar(12)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(10, 7), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, items: ['Cuenta usos', 'Lo de diario', 'Lo de una vez'], gap: 280,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [w(10, 7)], caja: [-420, -60, 840, 200] });
E.obj('confC', 'confeti', { t0: wf(10, -1), t1: wf(10, -1) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(wf(10, -1), 0.22); E.golpe(wf(10, -1), 0.04);
E.figura('yoF', { t0: w(11, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(11, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(11, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(11, 12)], vuelo: [[wf(11, -1), 0], [wf(11, -1) + 0.5, 1, 'in']] });
