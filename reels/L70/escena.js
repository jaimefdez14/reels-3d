// L70 · La fatiga de decisión (estilo B; reglas 15, 20, 21, 24)
// Idea visual: un juez gris en su estrado dice «Denegado.» al preso amarillo hasta que come; entonces la puerta se abre.
// Las decisiones se van marcando en bloques y el muñeco se agota; las tres reglas: un sol que sale para lo importante
// (y se pone antes de la compra de las once), una semana que se marca entera de una vez, y dos barras (comer y dormir)
// que se llenan antes de volver a mirarlo con el sol de mañana.
// Contador que suma: el año 2011 rueda. Algo que se rellena por punto: barra de «lo importante», bloques de la semana,
// barras de comer y dormir.
// Regla 20: «Denegado.» va en bocadillo del juez (gris) durante el gancho; la voz solo narra.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.25 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(3, 0), gap: 70, y: 360 } });

// «La primera: // …» → T en «La», S en la primera palabra del punto
const N = [4, 6, 8].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(10, 0) - 0.1;   // resumen
const AM = '#e6ce46';
const GRIS = '#9a9c9b';

E.camara([
  [0, [0, -380, 1.04]], [w(0, 6), [10, -385, 1.06]], [w(0, 12), [-15, -390, 1.07]], [w(1, 0), [0, -380, 1.02]], [w(1, 8), [10, -385, 1.05]],
  [w(1, 17), [-10, -390, 1.06]], [w(2, 0), [0, -380, 1.02]], [w(2, 7), [10, -385, 1.05]], [w(3, 0), [0, -380, 1.03]], [N[0].T, [10, -390, 1.05]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(5, 0), [15, -385, 1.04]], [w(5, 8), [-10, -385, 1.05]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(7, 0), [-15, -385, 1.04]], [w(7, 6), [15, -385, 1.05]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(9, 0), [-10, -385, 1.04]], [w(9, 4), [10, -385, 1.05]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// ---------- gancho ----------
// 0: Un(0) juez(1) deja(2) salir(3) a(4) más(5) presos(6) después(7) de(8) comer(9) que(10) justo(11) antes(12)   [bocadillo del juez «Denegado.»]
// el juez en su estrado deniega; «después de comer» la puerta se abre y el preso (amarillo) celebra y sale hacia ella
E.obj('estrado', 'bloques', { t0: 0, t1: w(1, 0), sale: 0.25, n: 1, x: 330, y: -45, w: 200, h: 90, refl: true, caja: [-100, -45, 200, 90] });
E.figura('juez', { t0: 0, t1: w(1, 0), sale: 0.25, x: 330, y: -90, talla: 290, color: 'gris', dir: -1, cara: true, toca: ['estrado'],
  poses: [[0, 'senalar'], [w(0, 2), 'de_pie'], [w(0, 7), 'ofrecer'], [w(0, 11), 'senalar']], sonrisa: [[0, -0.8], [w(0, 7), 1], [w(0, 11), -0.6]] });
E.obj('bocaH', 'bocadillo', { t0: 0, t1: w(0, 7), sale: 0.2, x: 290, y: -455, w: 250, h: 70, texto: 'Denegado.', size: 30, pop: true,
  on: [[0, 0.6], [0.6, 1]], caja: [-125, -35, 250, 96] });
E.obj('puerta0', 'puerta', { t0: 0, t1: w(1, 0) - 0.3, sale: 0.2, x: -350, w: 170, h: 340, refl: true,
  p: [[0, 0], [w(0, 7), 0], [w(0, 9) + 0.2, 0.8, 'out']], caja: [-85, -340, 170, 340] });
E.obj('pulsoP', 'pulso', { t0: w(0, 9) + 0.2, t1: w(0, 9) + 0.8, x: -350, y: -170, r0: 50, r1: 160, inspeccion: false });
E.figura('yo', { t0: 0, t1: w(1, 0), sale: 0.25, x: [[0, -110], [w(0, 9), -110], [w(0, 12) + 0.3, -170, 'inout']], talla: 420, cara: true, dir: [[0, 1], [w(0, 9) - 0.02, 1], [w(0, 9), -1]],
  poses: [[0, 'triste'], [w(0, 2), 'encoger'], [w(0, 7), 'celebrar'], [w(0, 9), 'andar'], [w(0, 12) + 0.3, 'celebrar']],
  sonrisa: [[0, -1.2], [w(0, 7), 1.5]] });
E.golpe(w(0, 7), 0.05); E.temblor(w(0, 7), 12, 0.4);
E.obj('chH', 'chispas', { t0: w(0, 9) + 0.2, t1: w(0, 9) + 1, x: -350, y: -380, r0: 40, r1: 120, inspeccion: false });
E.sfx(w(0, 9) + 0.2, 'ding');

// 1: Lo(0) midieron(1) en(2) 2011(3) con(4) más(5) de(6) mil(7) casos(8) después(9) de(10) comer(11) concedía(12) dos(13) de(14) cada(15) tres(16) permisos(17) justo(18) antes(19) casi(20) ninguno(21)
E.figura('yo1', { t0: w(1, 0) - 0.05, t1: w(2, 0), sale: 0.25, x: -355, cara: true, talla: 420,
  poses: [[0, 'de_pie'], [w(1, 1), 'senalar'], [w(1, 5), 'pensar'], [w(1, 9), 'senalar'], [w(1, 12), 'celebrar'], [w(1, 18), 'encoger'], [w(1, 20), 'triste']],
  sonrisa: [[0, 0.3], [w(1, 1), 0.6], [w(1, 12), 1.5], [w(1, 18), -0.3], [w(1, 20), -1.3]] });
E.obj('anio', 'contador', { t0: w(1, 1) - 0.1, t1: w(1, 9) - 0.15, sale: 0.2, x: 150, y: -420, size: 110, miles: false, pop: true,
  v: [[w(1, 1), 0], [w(1, 3) + 0.45, 2011, 'out']], barrido: [w(1, 3) + 0.5], caja: [-160, -55, 320, 110] });
E.obj('chAnio', 'chispas', { t0: w(1, 3) + 0.45, t1: w(1, 3) + 1.2, x: 150, y: -420, r0: 140, r1: 230, inspeccion: false });
E.golpe(w(1, 3) + 0.45, 0.04);
E.obj('rotCasos', 'rotulo', { t0: w(1, 5) - 0.1, t1: w(1, 9), sale: 0.2, x: 150, y: -300, texto: 'MÁS DE MIL CASOS', size: 30, col: GRIS, pop: true, caja: [-170, -18, 340, 36] });
E.obj('casos', 'papeles', { t0: w(1, 4), t1: w(1, 9), sale: 0.2, x: 150, y: -14, n: 8, k: [[w(1, 4), 0], [w(1, 8) + 0.3, 8, 'lin']], caja: [-95, -140, 190, 155] });
// «después de comer, concedía dos de cada tres permisos; justo antes, casi ninguno»
E.obj('rotDesp', 'rotulo', { t0: w(1, 9) + 0.15, t1: w(2, 0), sale: 0.2, x: 130, y: -470, texto: 'DESPUÉS DE COMER', size: 28, col: AM, pop: true, caja: [-150, -16, 300, 32] });
E.obj('bDesp', 'bloques', { t0: w(1, 9), t1: w(2, 0), sale: 0.2, x: 130, y: -385, n: 3, w: 330, h: 74, pop: true,
  hechos: [[w(1, 13), 0], [w(1, 16) + 0.3, 2, 'lin']], caja: [-165, -37, 330, 74] });
E.sfx(w(1, 13), 'fill');
E.obj('chDesp', 'chispas', { t0: w(1, 16) + 0.3, t1: w(1, 16) + 1.1, x: 130, y: -385, r0: 120, r1: 220, inspeccion: false });
E.golpe(w(1, 16) + 0.3, 0.04);
E.obj('rotAntes', 'rotulo', { t0: w(1, 18) - 0.1, t1: w(2, 0), sale: 0.2, x: 130, y: -265, texto: 'JUSTO ANTES', size: 28, col: GRIS, pop: true, caja: [-110, -16, 220, 32] });
E.obj('bAntes', 'bloques', { t0: w(1, 18) - 0.05, t1: w(2, 0), sale: 0.2, x: 130, y: -180, n: 3, w: 330, h: 74, pop: true, hechos: 0, caja: [-165, -37, 330, 74] });
E.temblor(w(1, 21), 10, 0.35);

// 2: Se(0) llama(1) fatiga(2) de(3) decisión(4) cuantas(5) más(6) decisiones(7) llevas(8) tomadas(9) peor(10) decides(11) la(12) siguiente(13)
E.figura('yo2', { t0: w(2, 0) - 0.05, t1: w(3, 0), sale: 0.2, x: -355, cara: true, talla: 380,
  poses: [[0, 'de_pie'], [w(2, 1), 'senalar'], [w(2, 5), 'escribir'], [w(2, 9), 'encoger'], [w(2, 10), 'manos_cabeza'], [w(2, 12), 'triste']],
  sonrisa: [[0, 0.4], [w(2, 2), 0.8], [w(2, 6), 0], [w(2, 9), -0.6], [w(2, 10), -1.5]] });
E.obj('rotFat', 'rotulo', { t0: w(2, 2) - 0.1, t1: w(3, 0), sale: 0.2, x: 140, y: -470, texto: 'FATIGA DE DECISIÓN', size: 34, col: AM, peso: 700, pop: true, caja: [-200, -20, 400, 40] });
E.obj('chFat', 'chispas', { t0: w(2, 4), t1: w(2, 4) + 0.8, x: 140, y: -470, r0: 120, r1: 230, inspeccion: false });
E.golpe(w(2, 4), 0.04);
E.obj('rotDec', 'rotulo', { t0: w(2, 7) - 0.1, t1: w(3, 0), sale: 0.2, x: 140, y: -385, texto: 'DECISIONES', size: 28, col: GRIS, pop: true, caja: [-100, -16, 200, 32] });
E.obj('bDec', 'bloques', { t0: w(2, 5) - 0.1, t1: w(3, 0), sale: 0.2, x: 140, y: -300, n: 5, w: 400, h: 70, pop: true,
  hechos: [[w(2, 5), 0], [w(2, 9) + 0.3, 5, 'lin']], caja: [-200, -35, 400, 70] });
E.sfx(w(2, 5), 'fill');
E.obj('maraña2', 'maraña', { t0: w(2, 10), t1: w(3, 0), sale: 0.2, x: -355, y: -445, r: 40, p: [[w(2, 10), 0], [w(2, 11) + 0.4, 1, 'out']],
  rot: [[w(2, 10), 0], [w(3, 0), 0.8, 'lin']], caja: [-55, -32, 110, 64] });
E.temblor(w(2, 11), 12, 0.4);
// «la siguiente»: una decisión más que llega con un «?»
E.obj('sig', 'moneda', { t0: w(2, 12) - 0.05, t1: w(3, 0), sale: 0.2, x: 140, y: -160, r: 40, n: '?', pop: true, caja: [-40, -40, 80, 80] });

// 3: Tres(0) reglas(1) para(2) decidir(3) mejor(4)
E.figura('yo3', { t0: w(3, 0) - 0.05, t1: fin(0), x: -355, cara: true,
  poses: [[0, 'de_pie'], [w(3, 1), 'senalar'], [w(3, 4), 'celebrar']], sonrisa: [[0, 0.3], [w(3, 1), 0.8], [w(3, 4), 1.5]] });
E.obj('reglas', 'lista', { t0: w(3, 0) - 0.05, t1: fin(0), x: 140, y: -300, n: 3, w: 300, gap: 75, pop: true, sobrevive: true, r: 70,
  p: [[w(3, 1), 0], [wf(3, -1), 3, 'lin']], brillo: [[w(3, 2), 0], [wf(3, -1) + 0.2, 3, 'lin']], caja: [-150, -95, 300, 190] });
E.sfx(w(3, 1), 'fill');

// ---------- 1 · lo importante, por la mañana ----------
// 4: La(0) primera(1) lo(2) importante(3) por(4) la(5) mañana(6)
// 5: Una(0) decisión(1) de(2) dinero(3) no(4) se(5) toma(6) a(7) las(8) once(9) de(10) la(11) noche(12)
E.numero(1, N[0].T, N[0].S, { desde: 'reglas', hacia: 'imp' });
E.figura('yoP1', { t0: N[0].S - 0.1, t1: fin(1), x: -355, cara: true,
  poses: [[0, 'de_pie'], [w(4, 2), 'coger'], [w(4, 3), 'levantar'], [w(4, 5), 'celebrar'], [w(5, 0), 'pensar'], [w(5, 2), 'senalar'], [w(5, 4), 'apartarse'], [w(5, 10), 'encoger']],
  sonrisa: [[0, 0.3], [w(4, 3), 1], [w(4, 5), 1.5], [w(5, 0), 0.3], [w(5, 4), -0.4], [w(5, 10), -0.2]] });
E.obj('sol', 'bola', { t0: w(4, 2) - 0.1, t1: w(5, 4), sale: 0.3, x: 340, r: 55, y: [[0, -100], [w(4, 4), -100], [w(4, 6) + 0.4, -400, 'out'], [w(5, 0), -400], [w(5, 2), -120, 'inout']],
  luz: [[0, 0.5], [w(4, 6), 1], [w(5, 0), 1], [w(5, 2), 0.4]], caja: [-55, -55, 110, 110] });
E.obj('rayos1', 'rayos', { t0: w(4, 5), t1: w(5, 0) + 0.3, sale: 0.2, x: 340, y: -400, r: 150, p: [[w(4, 5), 0], [w(4, 6) + 0.4, 1, 'out'], [w(5, 0), 1], [w(5, 0) + 0.3, 0]], inspeccion: false });
E.obj('imp', 'relleno', { t0: N[0].S - 0.1, t1: w(5, 0), sale: 0.2, x: 40, y: -260, w: 300, h: 50, pop: true, rotulo: 'LO IMPORTANTE', r: 50,
  f: [[w(4, 3), 0], [w(4, 6) + 0.3, 1, 'out']], caja: [-150, -59, 300, 84] });
E.sfx(w(4, 3), 'fill');
E.obj('rotMan', 'rotulo', { t0: w(4, 4) - 0.1, t1: w(5, 0), sale: 0.2, x: 40, y: -440, texto: 'POR LA MAÑANA', size: 30, col: AM, pop: true, caja: [-130, -18, 260, 36] });
E.obj('ch1', 'chispas', { t0: wf(4, -1), t1: wf(4, -1) + 0.8, x: 40, y: -260, r0: 110, r1: 210, inspeccion: false });
E.golpe(wf(4, -1), 0.04);
// «Una decisión de dinero»: el móvil con «COMPRAR»; «no se toma a las once de la noche»: se apaga el botón y el muñeco se aparta
E.obj('compra1', 'compra', { t0: w(5, 0) - 0.05, t1: fin(1), x: 60, y: -235, w: 250, h: 330, pop: true,
  espera: [[w(5, 4), 0], [w(5, 6), 1, 'out']], caja: [-125, -165, 250, 330] });
E.obj('euro', 'moneda', { t0: w(5, 2), t1: fin(1), sale: 0.2, sobrevive: true, x: 320, y: -330, r: 40, n: '€', pop: true, sfx: true, caja: [-40, -40, 80, 80] });
E.temblor(w(5, 4), 10, 0.35);
E.obj('rotNoche', 'rotulo', { t0: w(5, 9) - 0.1, t1: fin(1), sale: 0.2, x: 60, y: -460, texto: 'ONCE DE LA NOCHE', size: 28, col: GRIS, pop: true, caja: [-150, -16, 300, 32] });

// ---------- 2 · decide una vez lo que se repite ----------
// 6: La(0) segunda(1) decide(2) una(3) vez(4) lo(5) que(6) se(7) repite(8)
// 7: Qué(0) desayunas(1) o(2) qué(3) días(4) entrenas(5) Fijo(6) para(7) no(8) pensarlo(9) cada(10) día(11)
E.numero(2, N[1].T, N[1].S, { desde: 'euro', hacia: 'semana' });
E.figura('yoP2', { t0: N[1].S - 0.1, t1: fin(2), x: -355, cara: true,
  poses: [[0, 'de_pie'], [w(6, 2), 'senalar'], [w(6, 3), 'escribir'], [w(6, 8), 'senalar'], [w(7, 0), 'pensar'], [w(7, 3), 'levantar'], [w(7, 6), 'celebrar'], [w(7, 9), 'de_pie'], [w(7, 11), 'celebrar']],
  sonrisa: [[0, 0.3], [w(6, 3), 0.8], [w(7, 0), 0.4], [w(7, 6), 1.5], [w(7, 9), 1], [w(7, 11), 1.5]] });
E.obj('semana', 'bloques', { t0: N[1].S - 0.1, t1: fin(2), x: 110, y: -330, n: 7, w: 420, h: 70, pop: true, sobrevive: true, r: 60,
  hechos: [[w(6, 3), 0], [w(6, 8) + 0.4, 7, 'lin']], caja: [-210, -35, 420, 70] });
E.sfx(w(6, 3), 'fill');
E.obj('dias', 'dias', { t0: N[1].S - 0.05, t1: fin(2), x: 110, y: -440, letras: ['L', 'M', 'X', 'J', 'V', 'S', 'D'], gap: 60, pop: true,
  luz: [[w(6, 3), -1], [w(6, 8) + 0.4, 6, 'lin'], [w(7, 3), 6], [w(7, 4), 0, 'inout'], [w(7, 5), 2, 'inout'], [w(7, 5) + 0.4, 4, 'inout'], [w(7, 9), 4], [wf(7, -1), 6, 'lin']],
  caja: [-210, -32, 420, 64] });
E.obj('chSem', 'chispas', { t0: w(6, 8) + 0.4, t1: w(6, 8) + 1.2, x: 110, y: -330, r0: 140, r1: 240, inspeccion: false });
E.golpe(w(6, 8) + 0.4, 0.04);
E.obj('rotQue', 'rotulo', { t0: w(7, 0) - 0.1, t1: w(7, 6) - 0.05, sale: 0.1, x: 110, y: -220, texto: [[0, 'QUÉ DESAYUNAS'], [w(7, 3), 'QUÉ DÍAS ENTRENAS']], size: 28, col: GRIS, pop: true, caja: [-160, -16, 320, 32] });
E.obj('rotFijo', 'rotulo', { t0: w(7, 6) - 0.05, t1: fin(2), x: 110, y: -220, texto: 'FIJO', size: 46, col: AM, peso: 700, pop: true, caja: [-70, -26, 140, 52] });
E.obj('chFijo', 'chispas', { t0: w(7, 6), t1: w(7, 6) + 0.8, x: 110, y: -220, r0: 60, r1: 150, inspeccion: false });
E.golpe(w(7, 6), 0.05); E.destello(w(7, 6), 0.12);

// ---------- 3 · no decidas con hambre ni con sueño ----------
// 8: La(0) tercera(1) no(2) decidas(3) con(4) hambre(5) ni(6) con(7) sueño(8)
// 9: Come(0) duerme(1) y(2) vuelve(3) a(4) mirarlo(5) mañana(6)
E.numero(3, N[2].T, N[2].S, { desde: 'semana', hacia: 'bHambre' });
E.figura('yoP3', { t0: N[2].S - 0.1, t1: TC, x: -355, cara: true, talla: 400,
  poses: [[0, 'de_pie'], [w(8, 2), 'apartarse'], [w(8, 5), 'manos_cabeza'], [w(8, 8), 'triste'], [w(9, 0), 'coger'], [w(9, 1), 'sentado'], [w(9, 3), 'de_pie'], [w(9, 5), 'senalar'], [wf(9, -1), 'celebrar']],
  sonrisa: [[0, 0.2], [w(8, 2), -0.3], [w(8, 5), -1.2], [w(9, 0), 0.6], [w(9, 3), 1], [wf(9, -1), 1.5]] });
E.obj('maraña3', 'maraña', { t0: w(8, 5), t1: w(9, 0) + 0.3, sale: 0.2, x: -355, y: -455, r: 40, p: [[w(8, 5), 0], [w(8, 8) + 0.3, 1, 'out'], [w(9, 0), 1], [w(9, 0) + 0.3, 0]],
  rot: [[w(8, 5), 0], [w(9, 0), 0.6, 'lin']], caja: [-55, -32, 110, 64] });
E.obj('bHambre', 'relleno', { t0: N[2].S - 0.1, t1: TC, x: 100, y: -400, w: 320, h: 50, pop: true, r: 50, rotulo: [[0, 'HAMBRE'], [w(9, 0), 'COME']],
  f: [[w(8, 5), 0.6], [w(8, 5) + 0.4, 0.1, 'inout'], [w(9, 0), 0.1], [w(9, 0) + 0.5, 1, 'out']], caja: [-160, -59, 320, 84] });
E.obj('bSueno', 'relleno', { t0: w(8, 7) - 0.15, t1: TC, x: 100, y: -260, w: 320, h: 50, pop: true, rotulo: [[0, 'SUEÑO'], [w(9, 1), 'DUERME']],
  f: [[w(8, 8), 0.6], [w(8, 8) + 0.4, 0.1, 'inout'], [w(9, 1), 0.1], [w(9, 1) + 0.5, 1, 'out']], caja: [-160, -59, 320, 84] });
E.temblor(w(8, 5), 10, 0.35); E.temblor(w(8, 8), 8, 0.3);
E.sfx(w(9, 0), 'fill'); E.sfx(w(9, 1), 'fill');
E.obj('sol3', 'bola', { t0: w(9, 3) - 0.1, t1: TC, sale: 0.2, x: 100, r: 50, y: [[0, -40], [w(9, 3), -40], [w(9, 6) + 0.3, -140, 'out']], pop: true, caja: [-50, -50, 100, 100] });
E.obj('rayos3', 'rayos', { t0: w(9, 5), t1: TC, x: 100, y: -140, r: 110, p: [[w(9, 5), 0], [wf(9, -1), 1, 'out']], inspeccion: false });
E.obj('ch3', 'chispas', { t0: wf(9, -1), t1: wf(9, -1) + 0.8, x: 100, y: -140, r0: 60, r1: 150, inspeccion: false });
E.golpe(wf(9, -1), 0.04); E.destello(wf(9, -1), 0.12);

// ---------- cierre: resumen y envío ----------
// 10: No(0) siempre(1) decides(2) mal(3) por(4) no(5) saber(6) a(7) veces(8) es(9) solo(10) cansancio(11)
// 11: Mándaselo(0) a(1) ese(2) amigo(3) que(4) compra(5) por(6) internet(7) de(8) madrugada(9)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(10, 6), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, items: ['Por la mañana', 'Decide una vez', 'Come y duerme'], gap: 270,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [w(10, 7)], caja: [-400, -60, 800, 200] });
E.obj('confC', 'confeti', { t0: wf(10, -1), t1: wf(10, -1) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(wf(10, -1), 0.22); E.golpe(wf(10, -1), 0.04);
E.figura('yoF', { t0: w(11, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(11, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(11, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(11, 9)], vuelo: [[wf(11, -1), 0], [wf(11, -1) + 0.5, 1, 'in']] });
