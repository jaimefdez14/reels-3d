// L96 · Las ventanas rotas (estilo B; reglas 15, 20, 21, 24)
// Idea visual: una fachada con ventanas amarillas (encendidas, sanas); una está rota y, si nadie la arregla, se rompen
// todas en cascada. En el equipo pasa igual: el muñeco arregla la ventana rota en cuanto la ve, un plazo saltado rompe
// otra; las normas se marcan el primer día y cambiar una costumbre llena una barra mucho más larga que poner una norma;
// el jefe (el muñeco) da ejemplo y el equipo le copia, y si llega tarde el reloj se llena y nadie llega a su hora.
// Contador que suma: el año 1982 rueda. Algo que se rellena por punto: barra de arreglo, lista de normas y barras de
// coste, barra de ejemplo y arco del reloj.
// Regla 20: «Total, ya está así.» va en bocadillo del vecino (gris) durante el gancho; la voz solo narra.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 680, polvo: true, gancho: { lineas: [0], escala: 1.25 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(2, 6), gap: 70, y: 360 } });

// «La primera: // …» → T en «La», S en la primera palabra del punto
const N = [3, 5, 7].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(9, 0) - 0.1;   // resumen
const ROJO = '#e4574f';
const GRIS = '#9a9c9b';
const AM = '#e6ce46';
const GRIETA = '#c9ccca';

E.camara([
  [0, [0, -380, 1.04]], [w(0, 5), [10, -385, 1.06]], [w(0, 11), [-15, -390, 1.07]], [w(1, 0), [0, -380, 1.02]], [w(1, 7), [10, -385, 1.04]],
  [w(1, 16), [-10, -385, 1.05]], [w(1, 21), [15, -390, 1.07]], [w(2, 0), [0, -380, 1.02]], [w(2, 6), [10, -385, 1.04]], [N[0].T, [10, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(4, 0), [15, -385, 1.04]], [w(4, 8), [-10, -385, 1.05]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(6, 0), [-15, -385, 1.04]], [w(6, 6), [15, -385, 1.05]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(8, 0), [-10, -385, 1.04]], [w(8, 6), [10, -385, 1.05]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// ventana: cuadrado amarillo (sana, encendida) que se apaga a gris con una grieta encima al romperse.
// rota = instante en que se rompe (null: no se rompe); arregla = instante en que se arregla (pasa de rota a sana)
const ventana = (id, o) => {
  const r = o.r || 34, a = o.rota, f = o.arregla;
  let on = 1, gp = 0;
  if (a === 0) { on = 0; gp = 1; }
  else if (a != null) { on = [[0, 1], [a, 1], [a + 0.12, 0]]; gp = [[0, 0], [a, 0], [a + 0.25, 1, 'out']]; }
  if (f != null) { on = [[0, 0], [f, 0], [f + 0.45, 1, 'out']]; gp = [[0, 1], [f, 1], [f + 0.4, 0, 'inout']]; }
  E.obj(id, 'pieza', { t0: o.t0, t1: o.t1, sale: 0.25, x: o.x, y: o.y, r, on, pop: o.pop !== false, sfx: o.sfx, sobrevive: o.sobrevive,
    s: a > 0 ? [[0, 1], [a, 1], [a + 0.08, 1.12], [a + 0.25, 1, 'out']] : 1, caja: [-r, -r, 2 * r, 2 * r] });
  E.obj(id + 'g', 'maraña', { t0: o.t0, t1: o.t1, sale: 0.25, x: o.x, y: o.y, r: r * 0.62, col: o.col || GRIETA, p: gp, inspeccion: false, sfx: false });
  if (a > 0) E.sfx(a, 'thud');
};

// ---------- gancho ----------
// 0: Una(0) ventana(1) rota(2) sin(3) arreglar(4) acaba(5) llenando(6) la(7) calle(8) de(9) ventanas(10) rotas(11)   [bocadillo del vecino «Total, ya está así.»]
// fotograma 0: el muñeco señala la única ventana rota de la fachada; «sin arreglar»: se encoge y el vecino dice «Total, ya está así.»;
// «acaba llenando la calle de ventanas rotas»: las otras ocho se rompen en cascada y todo tiembla
const VX = [-100, 0, 100], VY = [-410, -310, -210];
const orden = [1, 0, 2, 4, 3, 5, 7, 6, 8];   // la 1 (arriba en el centro) ya está rota
const T0R = w(0, 5), T1R = w(0, 11);
orden.forEach((k, i) => ventana('v0_' + k, { t0: 0, t1: w(1, 7), x: VX[k % 3], y: VY[Math.floor(k / 3)], pop: false,
  rota: i === 0 ? 0 : T0R + (i - 1) * (T1R - T0R) / 7 }));
E.obj('portal', 'puerta', { t0: 0, t1: w(1, 7), sale: 0.25, x: 0, w: 100, h: 140, refl: true, p: [[0, 0], [w(0, 5), 0], [w(0, 8), 0.25, 'out']], caja: [-50, -140, 100, 140] });
E.figura('yo', { t0: 0, t1: fin(0), sale: 0.25, x: -340, talla: 330, cara: true,
  poses: [[0, 'senalar'], [w(0, 3), 'encoger'], [w(0, 6), 'manos_cabeza'], [w(0, 11) + 0.3, 'triste'],
    [w(1, 0), 'de_pie'], [w(1, 2), 'senalar'], [w(1, 7), 'de_pie'], [w(1, 9), 'ofrecer'], [w(1, 16), 'pensar'], [w(1, 21), 'apartarse'],
    [w(2, 0), 'de_pie'], [w(2, 2), 'senalar'], [w(2, 6), 'levantar'], [w(2, 13), 'senalar'], [wf(2, -1), 'celebrar']],
  sonrisa: [[0, 0.3], [w(0, 3), -0.2], [w(0, 6), -1], [w(0, 11), -1.4], [w(1, 0), 0], [w(1, 2), 0.6], [w(1, 16), 0], [w(1, 21), -1.2],
    [w(2, 0), 0.2], [w(2, 6), 0.8], [wf(2, -1), 1.5]] });
E.figura('vecino', { t0: 0, t1: w(1, 1), sale: 0.25, x: 405, talla: 300, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(0, 3), 'encoger'], [w(0, 9), 'de_pie']], sonrisa: 0.3 });
E.obj('bocaH', 'bocadillo', { t0: 0.15, t1: w(0, 11) + 0.2, sale: 0.2, x: 320, y: -470, w: 310, h: 76, texto: 'Total, ya está así.', size: 29, pop: true,
  on: [[w(0, 3) - 0.2, 0], [w(0, 3) + 0.1, 1]], caja: [-155, -38, 310, 102] });
E.obj('pulsoH', 'pulso', { t0: 0.1, t1: 0.8, x: 0, y: -410, r0: 30, r1: 110, inspeccion: false });
E.golpe(w(0, 2), 0.04);
E.temblor(T1R, 14, 0.45); E.golpe(T1R, 0.05);

// 1: Se(0) llama(1) teoría(2) de(3) las(4) ventanas(5) rotas(6) La(7) propusieron(8) un(9) politólogo(10) y(11) un(12) criminólogo(13) en(14) 1982(15)
//    el(16) desorden(17) pequeño(18) invita(19) al(20) grande(21)
E.obj('rotTeo', 'rotulo', { t0: w(1, 2) - 0.1, t1: w(1, 7), sale: 0.25, x: 0, y: -490, texto: 'VENTANAS ROTAS', size: 34, col: AM, peso: 700, pop: true, caja: [-170, -20, 340, 40] });
E.obj('chTeo', 'chispas', { t0: w(1, 6), t1: w(1, 6) + 0.8, x: 0, y: -490, r0: 110, r1: 220, inspeccion: false });
E.golpe(w(1, 6), 0.04);
// «un politólogo y un criminólogo en 1982»: dos figuras grises y el año que rueda
E.figura('poli', { t0: w(1, 9) - 0.1, t1: w(1, 16), sale: 0.25, x: 90, talla: 290, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(1, 10), 'senalar'], [w(1, 14), 'de_pie']], sonrisa: 0.6 });
E.figura('crimi', { t0: w(1, 12) - 0.1, t1: w(1, 16), sale: 0.25, x: 345, talla: 290, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(1, 13), 'ofrecer'], [w(1, 15), 'de_pie']], sonrisa: 0.6 });
E.obj('rotPoli', 'rotulo', { t0: w(1, 10) - 0.05, t1: w(1, 16), sale: 0.2, x: 90, y: 55, texto: 'POLITÓLOGO', size: 24, col: GRIS, pop: true, caja: [-105, -15, 210, 30] });
E.obj('rotCrimi', 'rotulo', { t0: w(1, 13) - 0.05, t1: w(1, 16), sale: 0.2, x: 345, y: 55, texto: 'CRIMINÓLOGO', size: 24, col: GRIS, pop: true, caja: [-115, -15, 230, 30] });
E.obj('anio', 'contador', { t0: w(1, 8), t1: w(1, 16), sale: 0.2, x: 215, y: -455, size: 104, miles: false, pop: true,
  v: [[w(1, 9), 0], [w(1, 15) + 0.45, 1982, 'out']], barrido: [w(1, 15) + 0.5], caja: [-160, -55, 320, 110] });
E.obj('chAnio', 'chispas', { t0: w(1, 15) + 0.45, t1: w(1, 15) + 1.25, x: 215, y: -455, r0: 140, r1: 240, inspeccion: false });
E.golpe(w(1, 15) + 0.45, 0.04);
// «el desorden pequeño invita al grande»: una maraña pequeña crece hasta ser enorme; los papeles se amontonan
E.obj('mar1', 'maraña', { t0: w(1, 16), t1: w(2, 0), sale: 0.25, x: 90, y: -270, col: '#8d9692',
  r: [[w(1, 16), 22], [w(1, 19), 30], [w(1, 21) + 0.4, 115, 'out']], p: [[w(1, 16), 0], [w(1, 18), 1, 'out']], rot: [[w(1, 16), 0], [w(2, 0), 0.7, 'lin']], caja: [-145, -82, 290, 164] });
E.obj('rotDes', 'rotulo', { t0: w(1, 18) - 0.1, t1: w(2, 0), sale: 0.2, x: 90, y: -450, size: 30, pop: true, col: GRIS,
  texto: [[0, 'PEQUEÑO'], [w(1, 21), 'GRANDE']], caja: [-90, -18, 180, 36] });
E.obj('papeles1', 'papeles', { t0: w(1, 17), t1: w(2, 0), sale: 0.25, x: 380, y: -14, n: 7, k: [[w(1, 17), 0], [w(1, 21) + 0.3, 7, 'lin']], caja: [-95, -125, 190, 135] });
E.temblor(w(1, 21), 14, 0.45); E.golpe(w(1, 21), 0.05);

// 2: En(0) un(1) equipo(2) pasa(3) lo(4) mismo(5) Tres(6) reglas(7) para(8) que(9) el(10) desorden(11) no(12) empiece(13) en(14) el(15) tuyo(16)
// «En un equipo»: llegan tres compañeros grises; «pasa lo mismo»: se les enreda la cabeza; «Tres reglas»: tres monedas
[{ id: 'eq0', x: 60 }, { id: 'eq1', x: 210 }, { id: 'eq2', x: 360 }].forEach((q, i) => E.figura(q.id, { t0: w(2, 1) + i * 0.12, t1: fin(0), sale: 0.25, x: q.x, talla: 270, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(2, 3) + i * 0.08, i === 1 ? 'manos_cabeza' : 'encoger'], [w(2, 6), 'de_pie']], sonrisa: [[0, 0.5], [w(2, 3), -0.8], [w(2, 6), 0]] }));
E.obj('mar2', 'maraña', { t0: w(2, 3), t1: w(2, 6), sale: 0.2, x: 210, y: -420, r: 44, p: [[w(2, 3), 0], [w(2, 5) + 0.2, 1, 'out']], rot: [[w(2, 3), 0], [w(2, 6), 0.6, 'lin']], caja: [-58, -34, 116, 68] });
[0, 1, 2].forEach(i => { const a = w(2, 6) + i * 0.13;
  E.obj('r' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 90 + i * 120, y: -450, r: 36, n: i + 1, pop: true, sfx: true,
    s: i === 0 ? [[0, 1], [w(2, 16), 1], [w(2, 16) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [w(2, 16), 1], [w(2, 16) + 0.3, 0.4]], caja: [-36, -36, 72, 72] }); });
E.destello(w(2, 16), 0.12);

// ---------- 1 · arregla lo pequeño enseguida ----------
// 3: La(0) primera(1) arregla(2) lo(3) pequeño(4) enseguida(5)
// 4: Un(0) plazo(1) que(2) alguien(3) se(4) salta(5) sin(6) que(7) nadie(8) diga(9) nada(10) es(11) una(12) ventana(13) rota(14)
E.numero(1, N[0].T, N[0].S, { desde: 'r1', hacia: 'v1_0' });
const PX = [-20, 80, 180], PY = [-340, -240];
// la ventana rota (la de la esquina) se arregla con «arregla … enseguida»; con «es una ventana rota» se rompe otra (grieta roja)
for (let k = 0; k < 6; k++) ventana('v1_' + k, { t0: N[0].S - 0.1 + (k ? 0.1 + k * 0.06 : 0), t1: fin(1), x: PX[k % 3], y: PY[Math.floor(k / 3)],
  arregla: k === 0 ? w(3, 2) : null, rota: k === 5 ? w(4, 13) : null, col: k === 5 ? ROJO : GRIETA, sfx: k === 0 ? undefined : false });
E.figura('yoP1', { t0: N[0].S - 0.1, t1: fin(1), x: [[0, -360], [w(3, 2) - 0.3, -360], [w(3, 2) + 0.15, -170, 'inout']], cara: true, talla: 330, toca: ['v1_0', 'v1_3'],
  poses: [[0, 'de_pie'], [w(3, 2) - 0.3, 'andar'], [w(3, 2) + 0.15, 'coger'], [w(3, 5) + 0.1, 'celebrar'], [w(4, 0), 'de_pie'], [w(4, 1), 'senalar'],
    [w(4, 6), 'encoger'], [w(4, 11), 'senalar'], [w(4, 14), 'manos_cabeza']],
  sonrisa: [[0, 0.2], [w(3, 2), 0.6], [w(3, 5), 1.5], [w(4, 0), 0.4], [w(4, 6), -0.3], [w(4, 14), -1.3]] });
E.obj('rel1', 'relleno', { t0: N[0].S - 0.1, t1: fin(1), x: 80, y: -455, w: 340, h: 40, pop: true, sobrevive: true, r: 50, rotulo: 'ARREGLA LO PEQUEÑO',
  f: [[w(3, 2), 0], [w(3, 5) + 0.3, 1, 'out']], barrido: [w(3, 5) + 0.35], caja: [-170, -56, 340, 76] });
E.sfx(w(3, 2), 'fill');
E.obj('ch1', 'chispas', { t0: w(3, 5) + 0.3, t1: w(3, 5) + 1.1, x: -20, y: -240, r0: 50, r1: 140, inspeccion: false });
E.golpe(w(3, 5) + 0.3, 0.04); E.destello(w(3, 5) + 0.3, 0.1);
// «Un plazo»: el temporizador del plazo se llena; «que alguien se salta»: un compañero gris salta por encima de la línea de llegada
E.obj('plazo', 'temporizador', { t0: w(4, 0) - 0.1, t1: fin(1), sale: 0.2, x: 395, y: -430, r: 62, texto: '', sub: '', pop: true,
  p: [[w(4, 1), 0], [w(4, 5), 1, 'inout']], luz: [[0, 1], [w(4, 5), 1], [w(4, 6) + 0.2, 0.5]], caja: [-76, -76, 152, 152] });
E.sfx(w(4, 1), 'fill');
E.obj('rotPlazo', 'rotulo', { t0: w(4, 1) - 0.1, t1: fin(1), sale: 0.2, x: 395, y: -330, texto: 'PLAZO', size: 26, col: GRIS, pop: true, caja: [-60, -16, 120, 32] });
E.figura('salta', { t0: w(4, 2) - 0.2, t1: fin(1), sale: 0.2, x: [[0, 400], [w(4, 5), 400], [w(4, 5) + 0.5, 360, 'inout']], y: [[w(4, 5), 0], [w(4, 5) + 0.25, -60, 'out'], [w(4, 5) + 0.5, 0, 'in']],
  talla: 240, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(4, 5), 'levantar'], [w(4, 5) + 0.5, 'de_pie'], [w(4, 8), 'encoger'], [w(4, 13), 'apartarse']], sonrisa: [[0, 0.3], [w(4, 5), 1], [w(4, 8), 0]] });
E.obj('pulsoS', 'pulso', { t0: w(4, 5) + 0.5, t1: w(4, 5) + 1.1, x: 360, y: 0, r0: 30, r1: 110, inspeccion: false });
E.sfx(w(4, 5), 'whoosh');
E.temblor(w(4, 14), 12, 0.4);

// ---------- 2 · las normas, desde el primer día ----------
// 5: La(0) segunda(1) las(2) normas(3) desde(4) el(5) primer(6) día(7)
// 6: Cambiar(0) una(1) costumbre(2) cuesta(3) más(4) que(5) poner(6) una(7) norma(8)
E.numero(2, N[1].T, N[1].S, { desde: 'rel1', hacia: 'normas' });
E.figura('yoP2', { t0: N[1].S - 0.1, t1: fin(2), x: -355, cara: true, talla: 330,
  poses: [[0, 'de_pie'], [w(5, 2), 'senalar'], [w(5, 6), 'ofrecer'], [wf(5, -1), 'celebrar'], [w(6, 0), 'apartarse'], [w(6, 3), 'manos_cabeza'], [w(6, 6), 'senalar'], [wf(6, -1), 'ofrecer']],
  sonrisa: [[0, 0.2], [w(5, 2), 0.8], [wf(5, -1), 1.5], [w(6, 0), -0.4], [w(6, 3), -1.2], [w(6, 6), 0.6], [wf(6, -1), 1]] });
E.obj('rotNor', 'rotulo', { t0: N[1].S, t1: w(6, 0), sale: 0.2, x: 110, y: -455, texto: 'NORMAS', size: 32, col: AM, peso: 700, pop: true, caja: [-90, -19, 180, 38] });
E.obj('normas', 'lista', { t0: N[1].S - 0.1, t1: w(6, 0), sale: 0.25, x: 110, y: -260, n: 3, w: 320, gap: 76, pop: true,
  p: [[w(5, 3), 0], [w(5, 7) + 0.3, 3, 'lin']], brillo: [[w(5, 4), 0], [wf(5, -1) + 0.2, 3, 'lin']], caja: [-160, -94, 320, 188] });
E.sfx(w(5, 3), 'fill');
// «desde el primer día»: fila de días bajo el suelo; se enciende el lunes
E.obj('dias2', 'dias', { t0: w(5, 4) - 0.1, t1: w(6, 0), sale: 0.2, x: 110, y: 60, letras: ['L', 'M', 'X', 'J', 'V'], gap: 76, pop: true,
  luz: [[0, -1], [w(5, 6), -1], [w(5, 7), 0, 'out']], caja: [-185, -32, 370, 64] });
E.obj('ch2', 'chispas', { t0: w(5, 7) + 0.1, t1: w(5, 7) + 0.9, x: 110 - 152, y: 60, r0: 40, r1: 110, inspeccion: false });
E.golpe(w(5, 7) + 0.1, 0.04);
// «Cambiar una costumbre cuesta más que poner una norma»: dos barras de lo que cuesta; la de la costumbre se llena entera, la de la norma apenas
E.obj('cost', 'relleno', { t0: w(6, 0) - 0.05, t1: fin(2), x: 110, y: -430, w: 400, h: 44, pop: true, sobrevive: true, r: 60, rotulo: 'CAMBIAR UNA COSTUMBRE',
  f: [[w(6, 0), 0], [w(6, 4) + 0.4, 1, 'inout']], barrido: [w(6, 4) + 0.45], caja: [-200, -56, 420, 78] });
E.obj('norma', 'relleno', { t0: w(6, 5) - 0.1, t1: fin(2), x: 110, y: -280, w: 400, h: 44, pop: true, rotulo: 'PONER UNA NORMA',
  f: [[w(6, 6), 0], [w(6, 8) + 0.2, 0.18, 'out']], caja: [-200, -56, 400, 78] });
E.sfx(w(6, 0), 'fill'); E.sfx(w(6, 6), 'fill');
E.obj('chC', 'chispas', { t0: w(6, 4) + 0.4, t1: w(6, 4) + 1.2, x: 310, y: -430, r0: 40, r1: 120, inspeccion: false });
E.temblor(w(6, 4), 10, 0.35);
E.obj('pulsoN', 'pulso', { t0: wf(6, -1), t1: wf(6, -1) + 0.6, x: -55, y: -280, r0: 20, r1: 80, inspeccion: false });

// ---------- 3 · el jefe da ejemplo ----------
// 7: La(0) tercera(1) el(2) jefe(3) da(4) ejemplo(5)
// 8: Si(0) el(1) que(2) manda(3) llega(4) tarde(5) nadie(6) llega(7) a(8) su(9) hora(10)
E.numero(3, N[2].T, N[2].S, { desde: 'cost', hacia: 'ejem' });
// el muñeco es el jefe; levanta el brazo y el equipo le copia uno a uno mientras se llena la barra de «ejemplo»
const EQ = [{ x: 90 }, { x: 225 }, { x: 360 }];
E.figura('yoP3', { t0: N[2].S - 0.1, t1: TC, cara: true, talla: 340,
  x: [[0, -300], [w(8, 0), -300], [w(8, 0) + 0.3, -430, 'inout'], [w(8, 3), -430], [w(8, 5) + 0.2, -300, 'inout']],
  poses: [[0, 'de_pie'], [w(7, 3), 'senalar'], [w(7, 4), 'levantar'], [wf(7, -1) + 0.3, 'celebrar'], [w(8, 0), 'andar'], [w(8, 0) + 0.3, 'de_pie'], [w(8, 3), 'andar'],
    [w(8, 5) + 0.2, 'encoger'], [w(8, 7), 'manos_cabeza']],
  sonrisa: [[0, 0.4], [w(7, 4), 1], [wf(7, -1), 1.5], [w(8, 0), 0.2], [w(8, 5), -0.6], [w(8, 7), -1.3]] });
E.obj('rotJefe', 'rotulo', { t0: w(7, 3) - 0.1, t1: TC, sale: 0.2, x: [[0, -300], [w(8, 0), -300], [w(8, 0) + 0.3, -430, 'inout'], [w(8, 3), -430], [w(8, 5) + 0.2, -300, 'inout']],
  y: -455, texto: 'JEFE', size: 30, col: AM, peso: 700, pop: true, caja: [-50, -18, 100, 36] });
EQ.forEach((q, i) => { const c = w(7, 4) + 0.25 + i * 0.18;
  E.figura('eqP' + i, { t0: N[2].S + i * 0.1, t1: w(8, 0), sale: 0.25, x: q.x, talla: 260, color: 'gris', dir: -1, cara: true,
    poses: [[0, 'de_pie'], [c, 'levantar'], [wf(7, -1) + 0.3 + i * 0.08, 'celebrar']], sonrisa: [[0, 0.2], [c, 1]] });
  E.obj('puls3_' + i, 'pulso', { t0: c, t1: c + 0.6, x: q.x, y: -300, r0: 20, r1: 80, inspeccion: false });
  E.sfx(c, 'pop'); });
E.obj('ejem', 'relleno', { t0: N[2].S - 0.1, t1: w(8, 0), sale: 0.2, x: 225, y: -450, w: 320, h: 40, pop: true, rotulo: 'EJEMPLO',
  f: [[w(7, 4) + 0.25, 0], [w(7, 4) + 0.5, 0.34, 'out'], [w(7, 4) + 0.68, 0.67, 'out'], [w(7, 4) + 0.86, 1, 'out']], barrido: [wf(7, -1) + 0.1], caja: [-160, -54, 320, 74] });
E.sfx(w(7, 4) + 0.25, 'fill');
E.obj('ch3', 'chispas', { t0: wf(7, -1), t1: wf(7, -1) + 0.8, x: 225, y: -450, r0: 80, r1: 180, inspeccion: false });
E.golpe(wf(7, -1), 0.04);
// «Si el que manda llega tarde»: el jefe sale y vuelve andando mientras el reloj se llena; «nadie llega a su hora»: el equipo llega aún más tarde
E.obj('reloj', 'relojAm', { t0: w(8, 0) - 0.05, t1: TC, sale: 0.2, x: 160, y: -430, r: 72, texto: '', pop: true,
  p: [[w(8, 1), 0.05], [w(8, 5), 0.6, 'inout'], [w(8, 7), 0.6], [w(8, 10) + 0.2, 1, 'inout']], caja: [-72, -72, 144, 144] });
E.sfx(w(8, 1), 'fill');
E.obj('rotTarde', 'rotulo', { t0: w(8, 5) - 0.05, t1: TC, sale: 0.2, x: 345, y: -430, texto: 'TARDE', size: 30, col: ROJO, peso: 700, pop: true, caja: [-65, -18, 130, 36] });
E.temblor(w(8, 5) + 0.1, 10, 0.35);
EQ.forEach((q, i) => { const a = w(8, 6) + i * 0.15;
  E.figura('tarde' + i, { t0: a, t1: TC, sale: 0.2, x: [[a, q.x + 70], [a + 0.6, q.x, 'out']], talla: 260, color: 'gris', dir: -1, cara: true,
    poses: [[0, 'andar'], [a + 0.6, 'de_pie'], [w(8, 10), 'encoger']], sonrisa: [[0, 0], [w(8, 10), -0.6]] }); });
E.destello(wf(8, -1), 0.1);

// ---------- cierre: resumen y envío ----------
// 9: Los(0) detalles(1) no(2) son(3) pequeños(4) por(5) ellos(6) empieza(7) todo(8)
// 10: Mándaselo(0) a(1) ese(2) jefe(3) que(4) deja(5) pasar(6) las(7) cosas(8) pequeñas(9)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(10, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(9, 4), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(10, 0), capa: 'pantalla', x: 540, y: 960, items: ['Lo pequeño', 'Las normas', 'El ejemplo'], gap: 270,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [w(9, 7)], caja: [-400, -60, 800, 200] });
E.obj('confC', 'confeti', { t0: wf(9, -1), t1: wf(9, -1) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(wf(9, -1), 0.22); E.golpe(wf(9, -1), 0.04);
E.figura('yoF', { t0: w(10, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(10, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(10, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(10, 9)], vuelo: [[wf(10, -1), 0], [wf(10, -1) + 0.5, 1, 'in']] });
