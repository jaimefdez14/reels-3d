// L74 · El efecto señuelo (estilo B; reglas 15, 20, 21, 24), escena rehecha a mano el 07-12-2026.
// Idea visual: tres cubos de palomitas de verdad, grandes, con su precio debajo. El mediano se apaga (nadie lo compra) y
// empuja al grande. Punto 1: un bloque tapa el mediano y el pequeño se llena y se marca; al destaparlo, el mediano sale en
// rojo. Punto 2: dos barras («lo necesito» / «sale a cuenta») y el cubo grande que se llena mientras el gasto rueda de
// 4 € a 7 €. Punto 3: la barra del gasto con la marca «al entrar» y el muñeco que sale cargando el cubo grande.
// Regla 20: «Por cincuenta céntimos más…» es lo que piensa el muñeco mirando el grande; la voz solo narra.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.1 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(4, 0), gap: 70, y: 360 } });

const N = [5, 7, 9].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(11, 0) - 0.1;   // resumen
const AM = '#e6ce46', GRIS = '#9a9c9b', ROJO = '#e4574f';
const YX = -370, TALLA = 430;

E.camara([
  [0, [0, -380, 1.04]], [w(0, 7), [10, -385, 1.06]], [w(0, 14), [-10, -390, 1.07]], [w(1, 0), [0, -380, 1.03]], [w(1, 6), [-10, -385, 1.05]],
  [w(2, 0), [0, -380, 1.02]], [w(2, 9), [20, -390, 1.07]], [w(3, 0), [0, -380, 1.03]], [w(3, 9), [10, -385, 1.05]], [w(4, 0), [0, -385, 1.04]],
  [N[0].T, [10, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(6, 0), [15, -385, 1.04]], [w(6, 11), [-10, -385, 1.06]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(8, 0), [-15, -385, 1.04]], [w(8, 7), [15, -385, 1.06]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(10, 0), [-10, -385, 1.04]], [w(10, 10), [10, -385, 1.06]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// tres cubos: pequeño, mediano y grande (x, ancho, alto)
const CU = [{ x: -110, w: 150, h: 190 }, { x: 115, w: 190, h: 250 }, { x: 355, w: 230, h: 320 }];
const cubo = (id, i, o) => E.obj(id, 'cubo', Object.assign({ x: CU[i].x, w: CU[i].w, h: CU[i].h, pop: true, refl: true,
  caja: [-CU[i].w / 2 - 8, -CU[i].h - CU[i].w * 0.42, CU[i].w + 16, CU[i].h + CU[i].w * 0.42] }, o));
const precio = (id, i, s, o) => E.obj(id, 'rotulo', Object.assign({ x: CU[i].x, y: 70, texto: s, size: 54, col: AM, peso: 700, pop: true, caja: [-90, -30, 180, 60] }, o));

// ---------- gancho ----------
// 0: En(0) el(1) cine(2) las(3) palomitas(4) pequeñas(5) cuestan(6) 4(7) euros(8) las(9) medianas(10) 6,50(11) y(12) las(13) grandes(14) 7(15)
// 1: Casi(0) nadie(1) compra(2) las(3) medianas(4) No(5) están(6) para(7) eso(8)
// 2: Están(0) para(1) que(2) las(3) grandes(4) por(5) 50(6) céntimos(7) más(8) parezcan(9) una(10) ganga(11)
// 3: Se(0) llama(1) efecto(2) señuelo(3) y(4) lo(5) usan(6) el(7) cine(8) tu(9) compañía(10) de(11) teléfono(12) y(13) casi(14) cualquier(15) tarifa(16)
// 4: Tres(0) preguntas(1) antes(2) de(3) elegir(4)
const T3 = w(3, 10) - 0.25;   // los cubos se van cuando aparece el teléfono
E.figura('yo', { t0: 0, t1: N[0].T, sale: 0.25, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'pensar'], [w(0, 5), 'senalar'], [w(0, 10), 'pensar'], [w(0, 14), 'senalar'], [wf(0, -1) + 0.2, 'celebrar'],
    [w(1, 0), 'senalar'], [w(1, 5), 'encoger'],
    [w(2, 0), 'senalar'], [w(2, 9), 'celebrar'],
    [w(3, 0), 'pensar'], [w(3, 2), 'senalar'], [w(3, 9), 'ofrecer'], [w(3, 14), 'senalar'],
    [w(4, 0), 'pensar'], [w(4, 2), 'senalar']],
  sonrisa: [[0, 0.4], [w(0, 14), 1.2], [w(1, 5), -0.4], [w(2, 9), 1.6], [w(3, 0), 0.3], [w(4, 0), 0.6]] });
// el fotograma 0 ya tiene el pequeño; mediano y grande entran con su palabra
cubo('c0', 0, { t0: 0, t1: T3, sale: 0.3, on: [[0, 0.35], [w(0, 5) - 0.1, 0.35], [w(0, 5) + 0.2, 1], [w(0, 10), 1], [w(0, 10) + 0.3, 0.35]],
  lleno: [[0, 0.2], [w(0, 5), 0.2], [w(0, 7), 1, 'out']] });
cubo('c1', 1, { t0: w(0, 10) - 0.1, t1: T3, sale: 0.3, on: [[0, 1], [w(0, 14) - 0.1, 1], [w(0, 14) + 0.3, 0.6], [w(1, 3), 0.6], [w(1, 4) + 0.3, 0], [w(3, 2), 0], [w(3, 3) + 0.2, 0.9], [w(3, 5), 0.9], [w(3, 6), 0]],
  lleno: [[w(0, 10), 0], [w(0, 11) + 0.2, 1, 'out']] });
cubo('c2', 2, { t0: w(0, 14) - 0.1, t1: T3, sale: 0.3, on: 1, lleno: [[w(0, 14), 0], [w(0, 15) + 0.3, 1, 'out']], barrido: [w(2, 11)],
  s: [[0, 1], [w(2, 9), 1], [w(2, 11), 1.08, 'back'], [w(2, 11) + 0.4, 1]] });
E.sfx(w(0, 5), 'fill'); E.sfx(w(0, 10), 'fill'); E.sfx(w(0, 14), 'fill');
precio('p0', 0, '4 €', { t0: w(0, 7) - 0.05, t1: T3, sale: 0.3, luz: [[0, 1], [w(0, 10), 1], [w(0, 10) + 0.3, 0.5]] });
precio('p1', 1, '6,50 €', { t0: w(0, 11) - 0.05, t1: T3, sale: 0.3, caja: [-110, -30, 220, 60], luz: [[0, 1], [w(0, 14), 1], [w(0, 14) + 0.3, 0.5], [w(1, 3), 0.5], [w(1, 4) + 0.3, 0.3]] });
precio('p2', 2, '7 €', { t0: w(0, 15) - 0.05, t1: T3, sale: 0.3 });
E.obj('chP2', 'chispas', { t0: w(0, 15), t1: w(0, 15) + 0.8, x: CU[2].x, y: 70, r0: 60, r1: 150, inspeccion: false });
E.golpe(w(0, 15), 0.05); E.destello(w(0, 15), 0.12);
// «Casi nadie compra las medianas»: el mediano se apaga y se le pone una telaraña
E.obj('tela', 'maraña', { t0: w(1, 1), t1: w(2, 4), sale: 0.25, x: CU[1].x, y: -385, r: 44, col: '#6d7270', p: [[w(1, 1), 0], [w(1, 4) + 0.3, 1, 'out']], rot: [[w(1, 1), 0], [w(2, 4), 0.5, 'lin']], caja: [-60, -36, 120, 72] });
E.temblor(w(1, 5), 8, 0.3);
// «Están para que las grandes, por 50 céntimos más, parezcan una ganga»
E.obj('flecha2', 'flecha', { t0: w(2, 4) - 0.1, t1: w(3, 0), sale: 0.25, de: [CU[1].x + 40, -300], hasta: [CU[2].x - 40, -390], curva: 0.3, p: [[w(2, 4), 0], [w(2, 6), 1, 'out']], inspeccion: false });
E.obj('rot2', 'rotulo', { t0: w(2, 6) - 0.1, t1: w(3, 1), sale: 0.2, x: 250, y: -480, texto: [[0, '50 CÉNTIMOS MÁS'], [w(2, 10), 'UNA GANGA']], size: 38, col: AM, peso: 700, pop: true, caja: [-185, -22, 370, 44] });
E.obj('ch2', 'chispas', { t0: w(2, 11), t1: w(2, 11) + 0.8, x: CU[2].x, y: -200, r0: 120, r1: 230, inspeccion: false });
E.golpe(w(2, 11), 0.05); E.destello(w(2, 11), 0.1);
E.obj('boca', 'bocadillo', { t0: wf(0, -1) + 0.3, t1: w(2, 11) + 0.4, sale: 0.2, x: -140, y: -470, w: 380, h: 76, texto: 'Por cincuenta céntimos más…', size: 28, pop: true,
  on: [[wf(0, -1) + 0.3, 0], [wf(0, -1) + 0.6, 1]], caja: [-190, -38, 380, 102] });
// «Se llama efecto señuelo»: el nombre arriba y el mediano se enciende un instante: es el señuelo
E.obj('rotNombre', 'rotulo', { t0: w(3, 2) - 0.1, t1: w(3, 9), sale: 0.25, x: 120, y: -480, texto: 'EFECTO SEÑUELO', size: 46, col: AM, peso: 700, pop: true, caja: [-210, -26, 420, 52] });
E.obj('chNombre', 'chispas', { t0: w(3, 3), t1: w(3, 3) + 0.8, x: 120, y: -480, r0: 150, r1: 260, inspeccion: false });
E.obj('pulsoS', 'pulso', { t0: w(3, 3), t1: w(3, 3) + 0.7, x: CU[1].x, y: -140, r0: 60, r1: 200, inspeccion: false });
E.golpe(w(3, 3), 0.04);
// «lo usan el cine, tu compañía de teléfono y casi cualquier tarifa»
E.obj('tel', 'telefono', { t0: w(3, 10) + 0.1, t1: w(3, 14), sale: 0.2, x: 120, y: -200, w: 190, h: 330, pop: true, vibra: [[w(3, 10), 0], [w(3, 11), 1], [w(3, 13), 0]], avisos: [[w(3, 10), 0], [w(3, 12) + 0.3, 3, 'out']], caja: [-95, -205, 230, 370] });
E.obj('tarifas', 'planes', { t0: w(3, 14) - 0.1, t1: N[0].T, sale: 0.25, x: 120, y: -40, items: ['', '', ''], pop: true, sel: [[w(3, 14), 0], [w(3, 15) + 0.2, 1], [wf(3, -1) + 0.2, 2]], caja: [-345, -220, 690, 220] });
E.sfx(w(3, 14), 'fill');
// «Tres preguntas antes de elegir»
[0, 1, 2].forEach(i => { const a = w(4, 0) + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 0 + i * 120, y: -420, r: 38, n: '?', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(4, -1), 1], [wf(4, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(4, -1), 1], [wf(4, -1) + 0.3, 0.4]], caja: [-38, -38, 76, 76] }); });
E.destello(wf(4, -1), 0.12);

// ---------- 1 · ¿qué elegiría si no estuviera la del medio? ----------
// 5: La(0) primera(1) qué(2) elegiría(3) si(4) no(5) estuviera(6) la(7) del(8) medio(9)
// 6: Tápala(0) con(1) el(2) dedo(3) Si(4) sin(5) ella(6) te(7) quedarías(8) con(9) la(10) pequeña(11) la(12) mediana(13) te(14) ha(15) engañado(16)
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'd1' });
E.figura('yo1', { t0: N[0].S - 0.1, t1: fin(1), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(5, 2), 'pensar'], [w(5, 7), 'senalar'], [w(6, 0), 'ofrecer'], [w(6, 4), 'pensar'], [w(6, 10), 'senalar'], [wf(6, 11), 'celebrar'], [w(6, 13), 'manos_cabeza']],
  sonrisa: [[0, 0.3], [w(6, 0), 0.6], [w(6, 10), 1.2], [w(6, 12), 0.5], [w(6, 13), -1.2]] });
cubo('d0', 0, { t0: N[0].S - 0.05, t1: fin(1), on: [[0, 0.35], [w(6, 10), 0.35], [w(6, 11) + 0.2, 1]], lleno: [[0, 0.15], [w(6, 10), 0.15], [w(6, 11) + 0.5, 1, 'out']], marca: [[w(6, 11) + 0.2, 0], [w(6, 11) + 0.7, 1, 'out']] });
cubo('d1', 1, { t0: N[0].S - 0.05, t1: w(6, 0) + 0.05, sale: 0.05, on: 0.8, lleno: 1 });
cubo('d1b', 1, { t0: w(6, 12) + 0.2, entra: 0.15, t1: fin(1), pop: false, on: [[0, 0.8], [w(6, 12), 0.8], [w(6, 13), 0.35]], lleno: 1, rojo: [[w(6, 13), 0], [w(6, 13) + 0.3, 1]] });
cubo('d2', 2, { t0: N[0].S + 0.1, t1: fin(1), on: [[0, 0.8], [w(6, 10), 0.8], [w(6, 11), 0.35]], lleno: 1 });
// «la del medio»: pulso sobre el mediano; «Tápala con el dedo»: un bloque lo tapa
E.obj('pulso1', 'pulso', { t0: w(5, 8), t1: w(5, 8) + 0.7, x: CU[1].x, y: -140, r0: 60, r1: 190, inspeccion: false });
E.obj('tapa', 'bloques', { t0: w(6, 0) - 0.05, t1: w(6, 12), sale: 0.15, x: CU[1].x, y: -165, n: 1, w: 230, h: 330, pop: true, refl: true, caja: [-115, -165, 230, 330] });
E.sfx(w(6, 0), 'thud'); E.golpe(w(6, 0), 0.04);
E.obj('rotTapa', 'rotulo', { t0: w(6, 0), t1: w(6, 12), sale: 0.2, x: CU[1].x, y: -390, texto: 'TAPADA', size: 30, col: GRIS, pop: true, caja: [-75, -18, 150, 36] });
E.sfx(w(6, 11), 'fill');
E.obj('ch1', 'chispas', { t0: w(6, 11) + 0.6, t1: w(6, 11) + 1.4, x: CU[0].x, y: -100, r0: 80, r1: 180, inspeccion: false });
E.obj('rotEng', 'rotulo', { t0: w(6, 13), t1: fin(1), x: 80, y: -400, texto: 'TE HA ENGAÑADO', size: 30, col: ROJO, peso: 700, pop: true, caja: [-130, -18, 260, 36] });
E.temblor(w(6, 16), 12, 0.4);

// ---------- 2 · ¿lo necesito o solo sale a cuenta? ----------
// 7: La(0) segunda(1) lo(2) necesito(3) o(4) solo(5) sale(6) a(7) cuenta(8)
// 8: Más(0) cantidad(1) por(2) poco(3) más(4) sigue(5) siendo(6) gastar(7) más(8)
E.numero(2, N[1].T, N[1].S, { desde: 'd0', hacia: 'nec' });
E.figura('yo2', { t0: N[1].S - 0.1, t1: fin(2), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(7, 2), 'pensar'], [w(7, 6), 'senalar'], [w(8, 0), 'ofrecer'], [w(8, 5), 'senalar'], [w(8, 7), 'manos_cabeza']],
  sonrisa: [[0, 0.2], [w(7, 6), 0.8], [w(8, 0), 1], [w(8, 7), -1]] });
E.obj('nec', 'relleno', { t0: N[1].S - 0.1, t1: w(8, 0), sale: 0.2, x: 140, y: -420, w: 440, h: 50, pop: true, rotulo: 'LO NECESITO',
  f: [[w(7, 2), 0], [w(7, 3) + 0.4, 0.3, 'out']], caja: [-220, -59, 440, 84] });
E.obj('cuenta', 'relleno', { t0: N[1].S + 0.1, t1: w(8, 0), sale: 0.2, x: 140, y: -270, w: 440, h: 50, pop: true, rotulo: 'SALE A CUENTA',
  f: [[w(7, 5), 0], [wf(7, -1) + 0.2, 0.95, 'out']], caja: [-220, -59, 440, 84] });
E.sfx(w(7, 2), 'fill'); E.sfx(w(7, 5), 'fill');
// «Más cantidad por poco más»: el cubo grande se llena; «sigue siendo gastar más»: el gasto rueda de 4 € a 7 €
cubo('e2', 2, { t0: w(8, 0) + 0.2, t1: fin(2), x: 160, lleno: [[w(8, 0) + 0.2, 0], [w(8, 4) + 0.3, 1, 'out']], rojo: [[w(8, 7), 0], [w(8, 8), 0.8]] });
E.sfx(w(8, 0), 'fill');
E.obj('gasto', 'contador', { t0: w(8, 2), t1: fin(2), x: 160, y: 75, size: 64, suf: ' €', miles: false, pop: true, sobrevive: true,
  v: [[w(8, 5), 4], [wf(8, -1) + 0.1, 7, 'out']], barrido: [wf(8, -1) + 0.15], caja: [-110, -38, 220, 76] });
E.obj('chG', 'chispas', { t0: wf(8, -1) + 0.1, t1: wf(8, -1) + 0.9, x: 160, y: 75, r0: 60, r1: 150, inspeccion: false });
E.temblor(w(8, 7), 12, 0.4);

// ---------- 3 · ¿cuánto pensaba gastar al entrar? ----------
// 9: La(0) tercera(1) cuánto(2) pensaba(3) gastar(4) al(5) entrar(6)
// 10: Si(0) venías(1) a(2) por(3) las(4) pequeñas(5) y(6) sales(7) con(8) las(9) grandes(10) has(11) pagado(12) el(13) truco(14)
E.numero(3, N[2].T, N[2].S, { desde: 'gasto', hacia: 'bar3' });
const AW = w(10, 6);   // empieza a andar con el cubo grande
E.figura('yo3', { t0: N[2].S - 0.1, t1: TC, x: [[0, YX], [AW, YX], [w(10, 11), YX + 170, 'inout']], talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(9, 2), 'pensar'], [w(9, 5), 'senalar'], [w(10, 1), 'senalar'], [AW, 'andar'], [w(10, 11), 'coger'], [w(10, 12), 'manos_cabeza']],
  sonrisa: [[0, 0.3], [w(10, 1), 0.8], [w(10, 10), 1.3], [w(10, 12), -1.3]] });
E.obj('bar3', 'barra', { t0: N[2].S - 0.1, t1: TC, x: 150, y: -380, w: 520, h: 56, pop: true, marca: 4 / 7, rotMarca: 'AL ENTRAR',
  f: [[w(9, 3), 0], [wf(9, -1) + 0.2, 4 / 7, 'out'], [w(10, 9), 4 / 7], [w(10, 11), 1, 'inout']], barrido: [wf(9, -1) + 0.25], caja: [-260, -110, 520, 138] });
E.sfx(w(9, 3), 'fill'); E.sfx(w(10, 9), 'fill');
// «venías a por las pequeñas»: el cubo pequeño sobre el suelo; «sales con las grandes»: lo cambia por el grande y se lo lleva
cubo('f0', 0, { t0: w(10, 3), t1: w(10, 7), sale: 0.25, x: 150, lleno: 1 });
E.obj('rotPeq', 'rotulo', { t0: w(10, 3), t1: w(10, 7), sale: 0.2, x: 150, y: 70, texto: '4 €', size: 54, col: AM, peso: 700, pop: true, caja: [-60, -30, 120, 60] });
const CX = [[0, YX + 160], [AW, YX + 160], [w(10, 11), YX + 330, 'inout']];
E.obj('f2', 'cubo', { t0: w(10, 7), t1: TC, sale: 0.25, x: CX, y: -40, w: 170, h: 230, lleno: 1, pop: true, refl: true, caja: [-93, -301, 186, 301],
  rojo: [[w(10, 11), 0], [w(10, 12), 0.9]] });
E.obj('rotGr', 'rotulo', { t0: w(10, 7), t1: TC, sale: 0.2, x: CX, y: 70, texto: '7 €', size: 54, col: AM, peso: 700, pop: true, caja: [-60, -30, 120, 60] });
E.obj('rotTruco', 'rotulo', { t0: w(10, 13), t1: TC, x: 330, y: -270, texto: 'EL TRUCO', size: 38, col: ROJO, peso: 700, pop: true, caja: [-100, -22, 200, 44] });
E.temblor(w(10, 13), 12, 0.4); E.golpe(w(10, 13), 0.05);

// ---------- cierre: resumen y envío ----------
// 11: La(0) opción(1) que(2) casi(3) nadie(4) compra(5) es(6) la(7) que(8) más(9) hace(10) vender(11)
// 12: Mándaselo(0) a(1) ese(2) amigo(3) que(4) siempre(5) acaba(6) pidiendo(7) el(8) tamaño(9) grande(10)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(12, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(11, 6), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(12, 0), capa: 'pantalla', x: 540, y: 960, items: ['Tápala', '¿Lo necesito?', 'Al entrar'], gap: 270,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [w(11, 9)], caja: [-400, -60, 800, 200] });
E.obj('confC', 'confeti', { t0: wf(11, -1), t1: wf(11, -1) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(wf(11, -1), 0.22); E.golpe(wf(11, -1), 0.04);
E.figura('yoF', { t0: w(12, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(12, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(12, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(12, 10)], vuelo: [[wf(12, -1), 0], [wf(12, -1) + 0.5, 1, 'in']] });
