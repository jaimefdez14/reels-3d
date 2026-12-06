// L95 · El efecto IKEA (estilo B; reglas 15, 20, 21, 24)
// Idea visual: cajas de bloques que se montan pieza a pieza. La del muñeco, montada por él, queda torcida pero su barra
// de «lo que la valoras» se llena; la de fábrica, recta y gris, se queda a medias. En el experimento la caja montada
// lleva una pila de monedas más alta que la ya montada. Cada regla monta o desmonta una caja: el equipo la construye,
// alguien de fuera la juzga sin cariño (el corazón se apaga) y, llegada la fecha, la que no funciona se desmonta y se cambia.
// Contador que suma: el año 2012 rueda. Algo que se rellena por punto: piezas que se marcan, casillas del juicio, barra
// del plazo hasta la marca «REVISAR».
// Regla 20: «Lo he hecho yo.» va en bocadillo del muñeco durante el gancho; la voz solo narra.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.25 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(2, 0), gap: 70, y: 360 } });

// «La primera: // …» → T en «La», S en la primera palabra del punto
const N = [3, 5, 7].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(9, 0) - 0.1;   // resumen
const ROJO = '#e4574f';
const GRIS = '#9a9c9b';
const AM = '#e6ce46';

E.camara([
  [0, [0, -380, 1.04]], [w(0, 5), [10, -385, 1.06]], [w(0, 9), [-20, -390, 1.07]], [w(1, 0), [0, -380, 1.02]], [w(1, 4), [10, -385, 1.04]],
  [w(1, 10), [-10, -385, 1.05]], [w(1, 21), [20, -390, 1.07]], [w(2, 0), [0, -380, 1.02]], [w(2, 5), [10, -385, 1.04]], [N[0].T, [10, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(4, 0), [15, -385, 1.04]], [w(4, 5), [-10, -385, 1.05]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(6, 0), [-15, -385, 1.04]], [w(6, 7), [15, -385, 1.05]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(8, 0), [-10, -385, 1.04]], [w(8, 7), [10, -385, 1.05]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// caja de bloques apoyada en el suelo
const caja = (id, o) => { const h = o.h || 90, wd = o.w || 220; return E.obj(id, 'bloques', Object.assign({ n: 4, w: wd, h, y: -h / 2, refl: true, caja: [-wd / 2 - 10, -h / 2 - 12, wd + 20, h + 24] }, o)); };

// ---------- gancho ----------
// 0: Valoras(0) más(1) lo(2) que(3) has(4) hecho(5) tú(6) aunque(7) esté(8) peor(9) hecho(10)   [bocadillo del muñeco «Lo he hecho yo.»]
// fotograma 0: el muñeco termina de montar su caja (las piezas se juntan) y al lado, la caja de fábrica, gris y recta.
// «Valoras más»: su barra se llena entera (la de la caja de fábrica, a medias); «aunque esté peor hecho»: su caja se tuerce.
E.figura('yo', { t0: 0, t1: w(1, 0), sale: 0.25, x: -380, talla: 330, cara: true,
  poses: [[0, 'coger'], [w(0, 1), 'celebrar'], [w(0, 5), 'senalar'], [w(0, 7), 'ofrecer'], [w(0, 9), 'encoger']],
  sonrisa: [[0, 0.6], [w(0, 1), 1.5], [w(0, 7), 1.2], [w(0, 9), 0.4]] });
caja('cajaYo', { t0: 0, t1: w(1, 0), sale: 0.25, x: -150, w: 220,
  parte: [[0, 0.9], [w(0, 0) + 0.4, 0, 'out'], [w(0, 9), 0], [w(0, 9) + 0.3, 0.55, 'back']],
  hechos: [[0.2, 0], [w(0, 6), 4, 'lin']] });
E.sfx(0.2, 'fill');
caja('cajaF', { t0: 0, t1: w(1, 0), sale: 0.25, x: 210, w: 220, parte: 0, hechos: 0 });
E.figura('otro0', { t0: 0, t1: w(1, 0), sale: 0.25, x: 410, talla: 280, color: 'gris', dir: -1, poses: [[0, 'de_pie'], [w(0, 9), 'senalar']] });
[{ id: 'vYo', x: -150, f: 1 }, { id: 'vF', x: 210, f: 0.4 }].forEach(q => {
  E.obj(q.id, 'relleno', { t0: 0, t1: w(1, 0), sale: 0.2, x: q.x, y: -150, w: 180, h: 30,
    f: q.f === 1 ? [[0.2, 0.1], [w(0, 1) + 0.5, 1, 'out']] : [[0.2, 0.1], [w(0, 1) + 0.3, q.f, 'out']], caja: [-90, -15, 180, 30] }); });
E.obj('chYo', 'chispas', { t0: w(0, 1) + 0.5, t1: w(0, 1) + 1.2, x: -150, y: -150, r0: 60, r1: 140, inspeccion: false });
E.golpe(w(0, 1) + 0.1, 0.04);
E.obj('bocaYo', 'bocadillo', { t0: w(0, 2), t1: w(0, 10) + 0.2, sale: 0.2, x: -230, y: -470, w: 300, h: 76, texto: 'Lo he hecho yo.', size: 30, pop: true,
  on: [[w(0, 2), 0], [w(0, 2) + 0.3, 1]], caja: [-150, -38, 300, 102] });
E.obj('peor', 'rotulo', { t0: w(0, 9), t1: w(1, 0), sale: 0.2, x: -150, y: -250, texto: 'PEOR HECHO', size: 28, col: ROJO, pop: true, caja: [-100, -16, 200, 32] });
E.temblor(w(0, 9) + 0.1, 14, 0.45); E.golpe(w(0, 9) + 0.1, 0.05);

// 1: Se(0) llama(1) efecto(2) IKEA(3) En(4) un(5) experimento(6) publicado(7) en(8) 2012(9) la(10) gente(11) pagaba(12) más(13)
//    por(14) una(15) caja(16) que(17) había(18) montado(19) ella(20) que(21) por(22) la(23) misma(24) ya(25) montada(26)
E.figura('yo1', { t0: w(1, 0) - 0.05, t1: w(2, 0), sale: 0.25, x: -380, talla: 330, cara: true,
  poses: [[0, 'de_pie'], [w(1, 1), 'senalar'], [w(1, 4), 'pensar'], [w(1, 10), 'coger'], [w(1, 19), 'celebrar'], [w(1, 21), 'senalar']],
  sonrisa: [[0, 0.4], [w(1, 1), 1], [w(1, 4), 0.3], [w(1, 10), 0.8], [w(1, 19), 1.5], [w(1, 21), 0.6]] });
E.obj('rotIkea', 'rotulo', { t0: w(1, 2) - 0.1, t1: w(1, 10), sale: 0.25, x: 130, y: -470, texto: 'EFECTO IKEA', size: 40, col: AM, peso: 700, pop: true, caja: [-170, -24, 340, 48] });
E.obj('chIkea', 'chispas', { t0: w(1, 3), t1: w(1, 3) + 0.8, x: 130, y: -470, r0: 120, r1: 230, inspeccion: false });
E.golpe(w(1, 3), 0.04);
E.obj('anio', 'contador', { t0: w(1, 4), t1: w(1, 10), sale: 0.2, x: 130, y: -330, size: 120, miles: false, pop: true,
  v: [[w(1, 6), 0], [w(1, 9) + 0.45, 2012, 'out']], barrido: [w(1, 9) + 0.5], caja: [-170, -60, 340, 120] });
E.obj('chAnio', 'chispas', { t0: w(1, 9) + 0.45, t1: w(1, 9) + 1.25, x: 130, y: -330, r0: 150, r1: 250, inspeccion: false });
E.golpe(w(1, 9) + 0.45, 0.04);
// piezas sueltas que caen y se montan mientras rueda el año
caja('cajaE', { t0: w(1, 0) + 0.1, t1: w(1, 10), sale: 0.2, x: 130, w: 260, pop: true, parte: [[w(1, 0) + 0.1, 1], [w(1, 9), 0, 'inout']], hechos: 0 });
// «la gente pagaba más por una caja que había montado ella»: la monta ella, y su pila de monedas crece
caja('cajaA', { t0: w(1, 10) - 0.05, t1: w(2, 0), sale: 0.25, x: -150, w: 200, pop: true,
  parte: [[w(1, 10), 1], [w(1, 19) + 0.2, 0, 'inout']], hechos: [[w(1, 17), 0], [w(1, 20) + 0.2, 4, 'lin']] });
E.sfx(w(1, 17), 'fill');
E.obj('pilaA', 'pila', { t0: w(1, 12) - 0.1, t1: w(2, 0), sale: 0.25, x: -150, y: -112, n: 6, w: 140, hh: 24,
  k: [[w(1, 12), 0], [w(1, 14) + 0.4, 6, 'out']], barrido: [w(1, 14) + 0.4], caja: [-70, -140, 140, 140] });
E.obj('rotA', 'rotulo', { t0: w(1, 18) - 0.1, t1: w(2, 0), sale: 0.2, x: -150, y: -290, texto: 'LA MONTÓ ELLA', size: 24, col: AM, pop: true, caja: [-110, -14, 220, 28] });
E.obj('chA', 'chispas', { t0: w(1, 14) + 0.4, t1: w(1, 14) + 1.1, x: -150, y: -180, r0: 80, r1: 170, inspeccion: false });
// «que por la misma ya montada»: la de fábrica, gris, con una pila baja
caja('cajaB', { t0: w(1, 21) - 0.1, t1: w(2, 0), sale: 0.25, x: 250, w: 200, pop: true, parte: 0, hechos: 0 });
E.obj('pilaB', 'pila', { t0: w(1, 22), t1: w(2, 0), sale: 0.25, x: 250, y: -112, n: 6, w: 140, hh: 24,
  k: [[w(1, 22), 0], [w(1, 24) + 0.3, 2, 'out']], luz: 0.45, caja: [-70, -60, 140, 60] });
E.obj('rotB', 'rotulo', { t0: w(1, 25) - 0.1, t1: w(2, 0), sale: 0.2, x: 250, y: -290, texto: 'YA MONTADA', size: 24, col: GRIS, pop: true, caja: [-90, -14, 180, 28] });
E.temblor(w(1, 26), 8, 0.3);

// 2: Tres(0) reglas(1) para(2) usarlo(3) a(4) tu(5) favor(6)
// tres piezas amarillas listas para montar; «a tu favor»: el muñeco las señala
E.figura('yo2', { t0: w(2, 0) - 0.05, t1: fin(0), x: -380, cara: true, talla: 340,
  poses: [[0, 'de_pie'], [w(2, 0), 'senalar'], [w(2, 3), 'pensar'], [w(2, 5), 'celebrar']],
  sonrisa: [[0, 0.4], [w(2, 0), 0.8], [w(2, 3), 0.4], [w(2, 5), 1.5]] });
caja('cajaR', { t0: w(2, 0) - 0.05, t1: fin(0) - 0.2, sale: 0.2, x: 170, w: 300, h: 110, pop: true, n: 3, parte: [[w(2, 0), 1], [w(2, 5), 0.3, 'inout']], hechos: 0, luz: [[0, 1], [wf(2, -1), 1], [wf(2, -1) + 0.3, 0.4]] });
[0, 1, 2].forEach(i => { const a = w(2, 0) + 0.1 + i * 0.13;
  E.obj('r' + (i + 1), 'pieza', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 70 + i * 100, y: -440, r: 34, texto: '', pop: true,
    s: i === 0 ? [[0, 1], [wf(2, -1), 1], [wf(2, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(2, -1), 1], [wf(2, -1) + 0.3, 0.4]], caja: [-34, -34, 68, 68] }); });
E.obj('favor', 'rotulo', { t0: w(2, 4) - 0.05, t1: N[0].T, sale: 0.2, x: 170, y: -300, texto: 'A TU FAVOR', size: 28, col: AM, pop: true, caja: [-100, -16, 200, 32] });
E.destello(wf(2, -1), 0.12);

// ---------- 1 · deja que tu equipo construya ----------
// 3: La(0) primera(1) deja(2) que(3) tu(4) equipo(5) construya(6)
// 4: Lo(0) que(1) ayudan(2) a(3) diseñar(4) lo(5) defienden(6)
E.numero(1, N[0].T, N[0].S, { desde: 'r1', hacia: 'torre' });
E.figura('yoP1', { t0: N[0].S - 0.1, t1: fin(1), x: -390, cara: true, talla: 330,
  poses: [[0, 'de_pie'], [w(3, 2), 'ofrecer'], [w(3, 4), 'apartarse'], [w(4, 0), 'senalar'], [w(4, 5), 'celebrar']],
  sonrisa: [[0, 0.2], [w(3, 2), 0.8], [w(4, 0), 0.6], [w(4, 5), 1.5]] });
[{ id: 'eqA', x: 40 }, { id: 'eqB', x: 440 }].forEach((q, i) => E.figura(q.id, { t0: w(3, 4) - 0.1 + i * 0.12, t1: fin(1), x: q.x, talla: 270, color: 'gris', dir: i ? -1 : 1,
  poses: [[0, 'de_pie'], [w(3, 6), 'coger'], [w(3, 6) + 0.5, 'levantar'], [w(4, 2), 'coger'], [w(4, 5) + i * 0.1, 'celebrar']] }));
caja('torre', { t0: N[0].S - 0.1, t1: fin(1), x: 240, w: 240, pop: true, sobrevive: true, r: 70,
  parte: [[w(3, 6) - 0.1, 1], [wf(3, -1) + 0.4, 0, 'inout']], hechos: [[w(4, 2), 0], [w(4, 4) + 0.5, 4, 'lin']], barrido: [w(4, 6)] });
E.sfx(w(4, 2), 'fill');
E.obj('obra', 'relleno', { t0: w(3, 5) - 0.1, t1: fin(1), x: 130, y: -470, w: 360, h: 40, pop: true, rotulo: 'TU EQUIPO',
  f: [[w(3, 6), 0], [wf(3, -1) + 0.6, 0.6, 'out'], [w(4, 2), 0.6], [w(4, 4) + 0.4, 1, 'out']], caja: [-180, -54, 360, 74] });
E.sfx(w(3, 6), 'fill');
for (let i = 0; i < 4; i++) { const a = w(3, 6) + i * 0.14;
  E.obj('pz' + i, 'pieza', { t0: a, t1: a + 0.6, entra: 0.06, sale: 0.12, r: 18, libre: true, estela: 4, inspeccion: false,
    x: [[a, i % 2 ? 440 : 40], [a + 0.5, 180 + i * 40, 'inout']], y: [[a, -200], [a + 0.25, -260], [a + 0.5, -60, 'in']] }); }
E.obj('defienden', 'rotulo', { t0: w(4, 5) - 0.05, t1: fin(1), x: 240, y: -330, texto: 'LO DEFIENDEN', size: 30, col: AM, peso: 700, pop: true, caja: [-120, -18, 240, 36] });
E.obj('ch1', 'chispas', { t0: w(4, 6), t1: w(4, 6) + 0.8, x: 240, y: -45, r0: 120, r1: 220, inspeccion: false });
E.golpe(w(4, 6), 0.04); E.destello(w(4, 6), 0.1);

// ---------- 2 · desconfía de tu propio proyecto ----------
// 5: La(0) segunda(1) desconfía(2) de(3) tu(4) propio(5) proyecto(6)
// 6: Pídele(0) a(1) alguien(2) de(3) fuera(4) que(5) lo(6) juzgue(7) sin(8) cariño(9)
E.numero(2, N[1].T, N[1].S, { desde: 'torre', hacia: 'proy' });
E.figura('yoP2', { t0: N[1].S - 0.1, t1: fin(2), x: -390, cara: true, talla: 330,
  poses: [[0, 'de_pie'], [w(5, 2), 'pensar'], [w(5, 4), 'senalar'], [w(6, 0), 'ofrecer'], [w(6, 7), 'encoger'], [wf(6, -1), 'pensar']],
  sonrisa: [[0, 0.4], [w(5, 2), -0.2], [w(5, 6), 0.4], [w(6, 0), 0.6], [w(6, 8), -0.6]] });
caja('proy', { t0: N[1].S - 0.1, t1: fin(2), x: -150, w: 200, pop: true, r: 70, parte: [[w(5, 2), 0], [w(5, 2) + 0.3, 0.35, 'back'], [w(6, 7), 0.35], [w(6, 7) + 0.4, 0.6, 'inout']], hechos: 4 });
E.obj('rotProy', 'rotulo', { t0: w(5, 5), t1: fin(2), sale: 0.2, x: -150, y: -150, texto: 'TU PROYECTO', size: 24, col: GRIS, pop: true, caja: [-100, -14, 200, 28] });
E.obj('carino', 'corazon', { t0: w(5, 5) - 0.05, t1: fin(2), sale: 0.2, x: -150, y: -300, r: 50, pop: true,
  apagado: [[w(6, 8), 0], [wf(6, -1) + 0.2, 1, 'inout']], s: [[0, 1], [w(5, 6), 1], [w(5, 6) + 0.25, 1.2, 'out'], [w(5, 6) + 0.5, 1, 'inout']], caja: [-62, -62, 124, 124] });
E.temblor(w(5, 2), 8, 0.3);
E.figura('juez', { t0: w(6, 0) - 0.1, t1: fin(2), x: [[0, 440], [w(6, 2), 440], [w(6, 4) + 0.2, 390, 'inout']], talla: 320, color: 'claro', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(6, 2), 'andar'], [w(6, 4) + 0.2, 'de_pie'], [w(6, 5), 'pensar'], [w(6, 7), 'senalar']], sonrisa: 0 });
E.obj('juicio', 'lista', { t0: w(6, 2) - 0.1, t1: fin(2), x: 120, y: -420, n: 3, w: 280, gap: 64, pop: true, sobrevive: true, r: 70,
  p: [[w(6, 7), 0], [wf(6, -1) + 0.2, 3, 'lin']], brillo: [[w(6, 5), 0], [w(6, 9), 3, 'lin']], caja: [-140, -84, 280, 168] });
E.sfx(w(6, 7), 'fill');
E.obj('fuera', 'rotulo', { t0: w(6, 3) - 0.05, t1: fin(2), x: 120, y: -270, texto: 'DE FUERA', size: 26, col: GRIS, pop: true, caja: [-80, -15, 160, 30] });
E.obj('sinC', 'rotulo', { t0: w(6, 8) - 0.05, t1: fin(2), x: -150, y: -400, texto: 'SIN CARIÑO', size: 26, col: ROJO, pop: true, caja: [-90, -15, 180, 30] });
E.temblor(w(6, 9), 10, 0.35);
E.obj('ch2', 'chispas', { t0: wf(6, -1) + 0.2, t1: wf(6, -1) + 1.0, x: 120, y: -420, r0: 100, r1: 200, inspeccion: false });

// ---------- 3 · ponle una fecha para revisarlo ----------
// 7: La(0) tercera(1) ponle(2) una(3) fecha(4) para(5) revisarlo(6)
// 8: Si(0) no(1) da(2) resultados(3) en(4) esa(5) fecha(6) se(7) cambia(8) aunque(9) sea(10) tuyo(11)
E.numero(3, N[2].T, N[2].S, { desde: 'juicio', hacia: 'semana' });
E.figura('yoP3', { t0: N[2].S - 0.1, t1: TC, x: -390, cara: true, talla: 330,
  poses: [[0, 'de_pie'], [w(7, 2), 'senalar'], [w(7, 5), 'pensar'], [w(8, 0), 'encoger'], [w(8, 7), 'coger'], [w(8, 9), 'manos_cabeza'], [wf(8, -1), 'celebrar']],
  sonrisa: [[0, 0.2], [w(7, 2), 0.8], [w(8, 0), -0.4], [w(8, 7), 0.2], [w(8, 9), -0.6], [wf(8, -1), 1.4]] });
E.obj('semana', 'dias', { t0: N[2].S - 0.05, t1: TC, x: 130, y: -470, letras: ['L', 'M', 'X', 'J', 'V'], gap: 84, pop: true, r: 60,
  luz: [[w(7, 2), -1], [w(7, 4) + 0.6, 4, 'lin']], caja: [-200, -32, 400, 64] });
E.obj('plazo', 'barra', { t0: w(7, 4) - 0.1, t1: TC, x: 130, y: -330, w: 400, h: 40, pop: true, marca: 0.85, rotMarca: 'REVISAR',
  f: [[w(7, 5), 0], [w(8, 6) + 0.2, 0.85, 'inout']], caja: [-200, -96, 400, 122] });
E.sfx(w(7, 5), 'fill');
E.obj('pulsoP', 'pulso', { t0: w(8, 6) + 0.2, t1: w(8, 6) + 0.8, x: 130 - 200 + 8 + 384 * 0.85, y: -330, r0: 30, r1: 110, inspeccion: false });
E.sfx(w(8, 6) + 0.2, 'thud');
// el proyecto viejo: gris, sin resultados; «se cambia»: se desmonta y se monta uno nuevo, amarillo
caja('viejo', { t0: N[2].S, t1: w(8, 8) + 0.5, sale: 0.3, x: 130, w: 220, pop: true, hechos: 0, parte: [[w(8, 7), 0], [w(8, 8) + 0.4, 1, 'in']] });
E.obj('sinRes', 'rotulo', { t0: w(8, 1) - 0.05, t1: w(8, 8), sale: 0.2, x: 130, y: -170, texto: 'NO DA RESULTADOS', size: 24, col: ROJO, pop: true, caja: [-130, -14, 260, 28] });
E.temblor(w(8, 3), 8, 0.3);
caja('nuevo', { t0: w(8, 8) + 0.3, t1: TC, x: 130, w: 220, pop: true, parte: [[w(8, 8) + 0.3, 1], [w(8, 11), 0, 'out']], hechos: [[w(8, 9), 0], [wf(8, -1), 4, 'lin']] });
E.sfx(w(8, 9), 'fill');
E.obj('cambia', 'rotulo', { t0: w(8, 8) - 0.05, t1: TC, x: 130, y: -170, texto: 'SE CAMBIA', size: 28, col: AM, peso: 700, pop: true, caja: [-100, -16, 200, 32] });
E.obj('ch3', 'chispas', { t0: wf(8, -1), t1: wf(8, -1) + 0.8, x: 130, y: -45, r0: 110, r1: 210, inspeccion: false });
E.golpe(wf(8, -1), 0.04); E.destello(wf(8, -1), 0.12);

// ---------- cierre: resumen y envío ----------
// 9: Que(0) te(1) haya(2) costado(3) no(4) lo(5) hace(6) mejor(7)
// 10: Mándaselo(0) a(1) ese(2) compañero(3) que(4) defiende(5) su(6) idea(7) aunque(8) no(9) funcione(10)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(10, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(9, 4), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(10, 0), capa: 'pantalla', x: 540, y: 960, items: ['Que construyan', 'Juez de fuera', 'Pon una fecha'], gap: 290,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [w(9, 4)], caja: [-430, -60, 860, 200] });
E.obj('confC', 'confeti', { t0: wf(9, -1), t1: wf(9, -1) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(wf(9, -1), 0.22); E.golpe(wf(9, -1), 0.04);
E.figura('yoF', { t0: w(10, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(10, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(10, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(10, 10)], vuelo: [[wf(10, -1), 0], [wf(10, -1) + 0.5, 1, 'in']] });
