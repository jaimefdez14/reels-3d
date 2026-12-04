// L90 · Las puertas de un sentido (estilo B; reglas 15, 20, 21, 24)
// Idea visual: puertas. En el gancho el muñeco acumula papeles («Necesito más datos») mientras otro pasa por la puerta y
// esta se cierra en «tarde». Bezos: el año 2016 rueda y una barra de información se llena hasta la marca del 70 %.
// Dos puertas: la que tiene vuelta atrás (flecha de ida y otra de vuelta) y la que no (solo ida, rótulo en rojo).
// Puntos: 1) el muñeco entra y sale por la puerta y el temporizador se completa en un momento; 2) la puerta sin vuelta,
// la barra de «tu tiempo» se llena despacio y de toda la cuadrícula de decisiones solo una se enciende; 3) la barra
// llega al 70 % y decide; quien espera a saberlo casi todo acumula una pila de coste mayor que la de equivocarse.
// Contadores que ruedan: 2016 y 70 %. Regla 20: «Necesito más datos.» va en bocadillo del muñeco, sin voz.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.25 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(2, 14), gap: 70, y: 360 } });

// «La primera: // …» → T en «La», S en la primera palabra del punto
const N = [3, 5, 7].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(9, 0) - 0.1;   // resumen
const ROJO = '#e4574f';
const GRIS = '#9a9c9b';
const AM = '#e6ce46';

E.camara([
  [0, [0, -380, 1.04]], [w(0, 5), [10, -385, 1.06]], [w(0, 8), [-15, -390, 1.07]], [w(1, 0), [0, -380, 1.02]], [w(1, 6), [10, -385, 1.04]],
  [w(1, 15), [20, -390, 1.07]], [w(2, 0), [0, -380, 1.02]], [w(2, 10), [10, -385, 1.04]], [N[0].T, [10, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(4, 0), [-15, -385, 1.04]], [w(4, 4), [10, -385, 1.05]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(6, 0), [-15, -385, 1.04]], [w(6, 5), [15, -385, 1.05]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(8, 0), [-10, -385, 1.04]], [w(8, 7), [10, -385, 1.05]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// ---------- gancho ----------
// 0: Si(0) esperas(1) a(2) tenerlo(3) todo(4) claro(5) ya(6) llegas(7) tarde(8)   [bocadillo del muñeco «Necesito más datos.»]
// el muñeco mira sus papeles, que no paran de crecer; un compañero pasa por la puerta y en «tarde» la puerta se cierra
E.figura('yo', { t0: 0, t1: w(1, 0), sale: 0.25, x: -360, cara: true,
  poses: [[0, 'pensar'], [w(0, 3), 'coger'], [w(0, 5), 'pensar'], [w(0, 8), 'manos_cabeza'], [wf(0, -1) + 0.3, 'triste']],
  sonrisa: [[0, 0.2], [w(0, 5), 0], [w(0, 8), -1.2], [wf(0, -1), -1.5]] });
E.obj('bocaH', 'bocadillo', { t0: 0, t1: w(0, 8), sale: 0.2, x: -70, y: -470, w: 340, h: 76, texto: 'Necesito más datos.', size: 30,
  on: [[0, 0.3], [0.6, 1]], caja: [-170, -38, 340, 102] });
E.obj('papeles0', 'papeles', { t0: 0, t1: w(1, 0), sale: 0.25, x: -110, y: 0, n: 7, k: [[0, 2], [w(0, 5), 7, 'lin']], caja: [-95, -125, 190, 125] });
E.obj('puerta0', 'puerta', { t0: 0, t1: w(1, 0), sale: 0.25, x: 180, w: 200, h: 360, refl: true,
  p: [[0, 0.8], [w(0, 7), 0.8], [w(0, 8), 0, 'in']], caja: [-100, -360, 200, 360] });
E.figura('otro', { t0: 0, t1: w(0, 6), sale: 0.2, x: [[0, 400], [w(0, 6), 335, 'lin']], talla: 320, color: 'gris', dir: -1,
  poses: [[0, 'andar']] });
E.obj('pulso0', 'pulso', { t0: w(0, 8), t1: w(0, 8) + 0.7, x: 180, y: -180, r0: 60, r1: 220, inspeccion: false });
E.temblor(w(0, 8), 14, 0.45); E.golpe(w(0, 8), 0.05);

// 1: Jeff(0) Bezos(1) lo(2) explicó(3) en(4) 2016(5) la(6) mayoría(7) de(8) las(9) decisiones(10) deberían(11) tomarse(12)
//    con(13) un(14) 70(15) %(16) de(17) la(18) información(19) que(20) te(21) gustaría(22) tener(23)
E.figura('yo1', { t0: w(1, 0) - 0.05, t1: w(2, 0), sale: 0.25, x: -360, cara: true,
  poses: [[0, 'de_pie'], [w(1, 0), 'senalar'], [w(1, 6), 'pensar'], [w(1, 11), 'senalar'], [w(1, 16), 'celebrar'], [w(1, 19), 'ofrecer'], [w(1, 23), 'de_pie']],
  sonrisa: [[0, 0], [w(1, 0), 0.6], [w(1, 6), 0.2], [w(1, 16), 1.5], [w(1, 23), 0.8]] });
E.obj('rotBezos', 'rotulo', { t0: w(1, 0) - 0.1, t1: w(1, 6), sale: 0.2, x: 140, y: -470, texto: 'JEFF BEZOS', size: 34, col: GRIS, pop: true, caja: [-130, -20, 260, 40] });
E.obj('anio', 'contador', { t0: w(1, 2), t1: w(1, 6), sale: 0.2, x: 140, y: -330, size: 120, miles: false, pop: true,
  v: [[w(1, 3), 0], [w(1, 5) + 0.45, 2016, 'out']], barrido: [w(1, 5) + 0.5], caja: [-170, -60, 340, 120] });
E.obj('chAnio', 'chispas', { t0: w(1, 5) + 0.45, t1: w(1, 5) + 1.25, x: 140, y: -330, r0: 150, r1: 250, inspeccion: false });
E.golpe(w(1, 5) + 0.45, 0.04);
// «la mayoría de las decisiones…»: barra de información con la marca; «con un 70 %» la barra llega a la marca y el % rueda
E.obj('pct1', 'contador', { t0: w(1, 6), t1: w(2, 0) - 0.05, sale: 0.25, x: 100, y: -450, size: 90, miles: false, suf: ' %', pop: true,
  v: [[w(1, 11), 0], [w(1, 16), 70, 'inout']], barrido: [w(1, 16) + 0.1], caja: [-130, -48, 260, 96] });
E.obj('info1', 'barra', { t0: w(1, 6), t1: w(2, 0) - 0.05, sale: 0.25, x: 100, y: -290, w: 440, h: 44, pop: true, marca: 0.7,
  f: [[w(1, 11), 0], [w(1, 16), 0.7, 'inout']], barrido: [w(1, 16) + 0.1], caja: [-220, -48, 440, 96] });
E.sfx(w(1, 11), 'fill');
E.obj('rotInfo', 'rotulo', { t0: w(1, 19) - 0.1, t1: w(2, 0) - 0.05, sale: 0.2, x: 100, y: -200, texto: 'INFORMACIÓN', size: 28, col: AM, pop: true, caja: [-110, -17, 220, 34] });
E.obj('ch70', 'chispas', { t0: w(1, 16), t1: w(1, 16) + 0.8, x: 100 - 220 + 8 + 424 * 0.7, y: -290, r0: 40, r1: 130, inspeccion: false });
E.golpe(w(1, 16), 0.04);
E.obj('pulso1', 'pulso', { t0: w(1, 22), t1: w(1, 22) + 0.7, x: 100, y: -290, r0: 80, r1: 260, inspeccion: false });

// 2: Y(0) las(1) separa(2) en(3) dos(4) las(5) que(6) tienen(7) vuelta(8) atrás(9) y(10) las(11) que(12) no(13)
//    Tres(14) reglas(15) para(16) decidir(17) más(18) rápido(19)
// dos puertas: la de la izquierda con flecha de ida y de vuelta; la de la derecha solo de ida, y se cierra en «no»
const PA = 0, PB = 320;
E.figura('yo2', { t0: w(2, 0) - 0.05, t1: fin(0), x: -350, cara: true,
  poses: [[0, 'de_pie'], [w(2, 2), 'ofrecer'], [w(2, 6), 'senalar'], [w(2, 11), 'encoger'], [w(2, 14), 'pensar'], [w(2, 17), 'senalar']],
  sonrisa: [[0, 0.3], [w(2, 6), 0.9], [w(2, 11), -0.4], [w(2, 14), 0.3], [w(2, 17), 1]] });
E.obj('pA', 'puerta', { t0: w(2, 3) - 0.1, t1: fin(0), x: PA, w: 170, h: 320, pop: true, refl: true,
  p: [[w(2, 6), 0], [w(2, 8) + 0.2, 0.6, 'out']], caja: [-85, -320, 170, 320] });
E.obj('pB', 'puerta', { t0: w(2, 4) - 0.1, t1: fin(0), x: PB, w: 170, h: 320, pop: true, refl: true,
  p: [[w(2, 10), 0], [w(2, 11) + 0.2, 0.6, 'out'], [w(2, 13), 0.6], [w(2, 13) + 0.2, 0, 'in']], luz: [[0, 1], [w(2, 13), 1], [w(2, 13) + 0.3, 0.55]], caja: [-85, -320, 170, 320] });
E.obj('rotA', 'rotulo', { t0: w(2, 7) - 0.1, t1: fin(0), sale: 0.2, x: PA, y: -375, texto: 'CON VUELTA', size: 26, col: AM, pop: true, caja: [-90, -16, 180, 32] });
E.obj('rotB', 'rotulo', { t0: w(2, 11) - 0.1, t1: fin(0), sale: 0.2, x: PB, y: -375, texto: 'SIN VUELTA', size: 26, col: ROJO, pop: true, caja: [-90, -16, 180, 32] });
E.obj('fA1', 'flecha', { t0: w(2, 8), t1: fin(0), sale: 0.2, x: PA, y: -120, de: [-150, -40], hasta: [-30, -40], curva: -0.35,
  p: [[w(2, 8), 0], [w(2, 8) + 0.35, 1, 'out']], caja: [-155, -70, 130, 40], inspeccion: false });
E.obj('fA2', 'flecha', { t0: w(2, 9), t1: fin(0), sale: 0.2, x: PA, y: -120, de: [-30, 20], hasta: [-150, 20], curva: -0.35,
  p: [[w(2, 9), 0], [w(2, 9) + 0.35, 1, 'out']], caja: [-155, 0, 130, 40], inspeccion: false });
E.obj('fB1', 'flecha', { t0: w(2, 12), t1: fin(0), sale: 0.2, x: PB, y: -120, de: [-150, -10], hasta: [-30, -10], curva: -0.35, col: GRIS,
  p: [[w(2, 12), 0], [w(2, 12) + 0.35, 1, 'out']], caja: [-155, -40, 130, 40], inspeccion: false });
E.sfx(w(2, 8), 'whoosh'); E.sfx(w(2, 9), 'whoosh'); E.sfx(w(2, 12), 'whoosh');
E.temblor(w(2, 13), 10, 0.35);
// «Tres reglas»: tres monedas en fila sobre las puertas
[0, 1, 2].forEach(i => { const a = w(2, 14) + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 60 + i * 100, y: -480, r: 30, n: String(i + 1), pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(2, -1), 1], [wf(2, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(2, -1), 1], [wf(2, -1) + 0.3, 0.4]], caja: [-30, -30, 60, 60] }); });
E.destello(wf(2, -1), 0.12);

// ---------- 1 · ¿se puede deshacer? ----------
// 3: La(0) primera(1) se(2) puede(3) deshacer(4)
// 4: Si(0) tiene(1) vuelta(2) atrás(3) decide(4) rápido(5)
// el muñeco entra por la puerta y vuelve; «decide rápido»: el temporizador se completa en un momento
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'tim1' });
const P1 = 60;
const ida = w(4, 1) - 0.1, vuelta = w(4, 3);
E.figura('yoP1', { t0: N[0].S - 0.1, t1: fin(1), cara: true,
  x: [[0, -360], [ida, -360], [ida + 0.6, -120, 'inout'], [vuelta, -120], [vuelta + 0.6, -360, 'inout']],
  dir: [[0, 1], [vuelta - 0.01, 1], [vuelta, -1], [vuelta + 0.6, -1], [vuelta + 0.61, 1]],
  poses: [[0, 'de_pie'], [w(3, 2), 'pensar'], [ida, 'andar'], [ida + 0.6, 'de_pie'], [vuelta, 'andar'], [vuelta + 0.6, 'de_pie'], [w(4, 4) + 0.1, 'senalar'], [wf(4, -1), 'celebrar']],
  sonrisa: [[0, 0.2], [w(3, 2), 0], [ida, 0.6], [vuelta + 0.6, 1], [wf(4, -1), 1.5]] });
E.obj('rotDes', 'rotulo', { t0: w(3, 2) - 0.1, t1: fin(1), sale: 0.2, x: 150, y: -480, texto: '¿SE PUEDE DESHACER?', size: 30, col: AM, pop: true, caja: [-200, -18, 400, 36] });
E.obj('pP1', 'puerta', { t0: N[0].S - 0.1, t1: fin(1), x: P1, w: 180, h: 340, pop: true, refl: true,
  p: [[w(3, 3), 0], [w(3, 4) + 0.3, 0.75, 'out']], caja: [-90, -340, 180, 340] });
E.obj('fP1a', 'flecha', { t0: ida, t1: fin(1), sale: 0.2, x: P1, y: -400, de: [-80, 0], hasta: [80, 0], curva: -0.3,
  p: [[ida, 0], [ida + 0.5, 1, 'out']], inspeccion: false });
E.obj('fP1b', 'flecha', { t0: vuelta, t1: fin(1), sale: 0.2, x: P1, y: -400, de: [80, 30], hasta: [-80, 30], curva: -0.3,
  p: [[vuelta, 0], [vuelta + 0.5, 1, 'out']], inspeccion: false });
E.sfx(ida, 'whoosh'); E.sfx(vuelta, 'whoosh');
E.obj('tim1', 'temporizador', { t0: N[0].S - 0.1, t1: fin(1), x: 370, y: -190, r: 80, texto: '', sub: '', pop: true, sobrevive: true,
  p: [[w(4, 4), 0], [w(4, 5) + 0.2, 1, 'out']], hecho: [[w(4, 5) + 0.2, 0], [w(4, 5) + 0.45, 0.995]], caja: [-96, -96, 192, 192] });
E.sfx(w(4, 4), 'fill');
E.obj('ch1', 'chispas', { t0: w(4, 5) + 0.3, t1: w(4, 5) + 1.1, x: 370, y: -190, r0: 100, r1: 200, inspeccion: false });
E.golpe(w(4, 5) + 0.3, 0.04); E.destello(w(4, 5) + 0.3, 0.1);

// ---------- 2 · si no tiene vuelta atrás, tómate tu tiempo ----------
// 5: La(0) segunda(1) si(2) no(3) tiene(4) vuelta(5) atrás(6) tómate(7) tu(8) tiempo(9)
// 6: Esas(0) decisiones(1) y(2) solo(3) esas(4) merecen(5) calma(6)
E.numero(2, N[1].T, N[1].S, { desde: 'tim1', hacia: 'tiempo' });
const P2 = 40;
E.figura('yoP2', { t0: N[1].S - 0.1, t1: fin(2), x: -360, cara: true,
  poses: [[0, 'de_pie'], [w(5, 2), 'senalar'], [w(5, 5), 'encoger'], [w(5, 7), 'pensar'], [w(6, 0), 'senalar'], [w(6, 3), 'ofrecer'], [w(6, 5), 'de_pie']],
  sonrisa: [[0, 0.2], [w(5, 5), -0.4], [w(5, 7), 0.3], [w(6, 3), 0.8], [w(6, 5), 1]] });
E.obj('tiempo', 'relleno', { t0: N[1].S - 0.1, t1: fin(2), x: 120, y: -470, w: 380, h: 40, pop: true, rotulo: 'TÓMATE TU TIEMPO',
  f: [[w(5, 7), 0], [w(6, 6), 1, 'lin']], caja: [-190, -54, 380, 74] });
E.sfx(w(5, 7), 'fill');
E.obj('pP2', 'puerta', { t0: N[1].S - 0.1, t1: fin(2), x: P2, w: 180, h: 320, pop: true, refl: true,
  p: [[w(5, 3), 0], [w(5, 4) + 0.2, 0.5, 'out'], [w(5, 6), 0.5], [w(5, 6) + 0.2, 0, 'in']], caja: [-90, -320, 180, 320] });
E.obj('rotSin', 'rotulo', { t0: w(5, 5) - 0.1, t1: fin(2), sale: 0.2, x: P2, y: -370, texto: 'SIN VUELTA ATRÁS', size: 26, col: ROJO, pop: true, caja: [-140, -16, 280, 32] });
E.temblor(w(5, 6) + 0.2, 10, 0.35);
// «Esas decisiones, y solo esas»: de toda la cuadrícula de decisiones, solo una se enciende
E.obj('rejilla', 'cuadricula', { t0: w(6, 0) - 0.1, t1: fin(2), x: 370, y: -170, cols: 2, rows: 3, lado: 64, gap: 14, on: [3], pop: true, sobrevive: true,
  p: [[w(6, 3), 0], [w(6, 4), 1, 'out']], apagar: [[w(6, 3), 0], [w(6, 4) + 0.2, 1, 'out']], caja: [-71, -110, 142, 220] });
E.sfx(w(6, 3), 'pop');
E.obj('chT', 'chispas', { t0: w(6, 6), t1: w(6, 6) + 0.8, x: 120, y: -470, r0: 120, r1: 220, inspeccion: false });
E.golpe(w(6, 6), 0.04);

// ---------- 3 · con el 70 %, decide ----------
// 7: La(0) tercera(1) con(2) el(3) 70(4) %(5) decide(6)
// 8: Esperar(0) a(1) saberlo(2) casi(3) todo(4) casi(5) siempre(6) sale(7) más(8) caro(9) que(10) equivocarse(11)
E.numero(3, N[2].T, N[2].S, { desde: 'rejilla', hacia: 'info3' });
E.figura('yoP3', { t0: N[2].S - 0.1, t1: TC, x: -370, cara: true,
  poses: [[0, 'de_pie'], [w(7, 2), 'senalar'], [w(7, 6), 'levantar'], [w(7, 6) + 0.5, 'celebrar'], [w(8, 0), 'de_pie'], [w(8, 7), 'senalar'], [w(8, 10), 'encoger'], [wf(8, -1), 'celebrar']],
  sonrisa: [[0, 0.3], [w(7, 6), 1.5], [w(8, 0), 0.6], [w(8, 10), 0.4], [wf(8, -1), 1.2]] });
E.obj('pct3', 'contador', { t0: N[2].S - 0.1, t1: TC, x: 80, y: -460, size: 80, miles: false, suf: ' %', pop: true,
  v: [[w(7, 2), 0], [w(7, 5), 70, 'inout']], barrido: [w(7, 6)], caja: [-120, -44, 240, 88] });
E.obj('info3', 'barra', { t0: N[2].S - 0.1, t1: TC, x: 80, y: -320, w: 440, h: 44, pop: true, marca: 0.7,
  f: [[w(7, 2), 0], [w(7, 5), 0.7, 'inout'], [w(8, 0), 0.7], [w(8, 4) + 0.3, 0.95, 'lin']], barrido: [w(7, 6)], caja: [-220, -48, 440, 96] });
E.sfx(w(7, 2), 'fill');
E.obj('ch3', 'chispas', { t0: w(7, 6), t1: w(7, 6) + 0.8, x: 80 - 220 + 8 + 424 * 0.7, y: -320, r0: 40, r1: 140, inspeccion: false });
E.golpe(w(7, 6), 0.05); E.destello(w(7, 6), 0.12);
// «Esperar a saberlo casi todo»: otro espera junto a la barra; «sale más caro que equivocarse»: su pila de coste crece más
E.figura('espera', { t0: w(8, 0) - 0.1, t1: TC, x: 420, talla: 320, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'pensar'], [w(8, 7), 'encoger'], [w(8, 9), 'manos_cabeza']], sonrisa: [[0, 0], [w(8, 7), -0.8], [w(8, 9), -1.4]] });
E.obj('pilaCaro', 'pila', { t0: w(8, 7) - 0.1, t1: TC, x: 230, n: 6, w: 120, hh: 24, refl: true, luz: 0.75,
  k: [[w(8, 7), 0], [w(8, 9) + 0.3, 6, 'out']], caja: [-60, -130, 120, 130] });
E.obj('rotCaro', 'rotulo', { t0: w(8, 8) - 0.1, t1: TC, sale: 0.2, x: 230, y: -175, texto: 'MÁS CARO', size: 24, col: ROJO, pop: true, caja: [-75, -14, 150, 28] });
E.obj('pilaErr', 'pila', { t0: w(8, 10) - 0.1, t1: TC, x: -130, n: 6, w: 120, hh: 24, refl: true,
  k: [[w(8, 10), 0], [w(8, 11) + 0.3, 2, 'out']], caja: [-60, -50, 120, 50] });
E.obj('rotErr', 'rotulo', { t0: w(8, 11) - 0.1, t1: TC, sale: 0.2, x: -130, y: -90, texto: 'EQUIVOCARSE', size: 24, col: GRIS, pop: true, caja: [-90, -14, 180, 28] });
E.sfx(w(8, 7), 'fill'); E.sfx(w(8, 10), 'fill');
E.temblor(w(8, 9), 10, 0.35);

// ---------- cierre: resumen y envío ----------
// 9: No(0) decidir(1) también(2) es(3) una(4) decisión(5)
// 10: Mándaselo(0) a(1) ese(2) compañero(3) que(4) lleva(5) un(6) mes(7) sin(8) decidir(9) nada(10)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(10, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(9, 5), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(10, 0), capa: 'pantalla', x: 540, y: 960, items: ['¿Deshacer?', 'Sin vuelta', 'Con el 70 %'], gap: 270,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [w(9, 5)], caja: [-400, -60, 800, 200] });
E.obj('confC', 'confeti', { t0: wf(9, -1), t1: wf(9, -1) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(wf(9, -1), 0.22); E.golpe(wf(9, -1), 0.04);
E.figura('yoF', { t0: w(10, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(10, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(10, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(10, 10)], vuelo: [[wf(10, -1), 0], [wf(10, -1) + 0.5, 1, 'in']] });
