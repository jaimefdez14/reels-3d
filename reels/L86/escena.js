// L86 · La maldición del conocimiento (estilo B; reglas 15, 20, 21, 24)
// Idea visual: el muñeco amarillo explica algo a un compañero gris que no se entera. En el gancho su barra de «lo que
// sabe» se llena y al compañero se le enreda la cabeza; luego el experimento de Stanford: el muñeco tamborilea en una
// mesa, el oyente solo oye golpes, y una rejilla de 120 casillas pasa de «la mitad» a tres encendidas.
// Contador que suma: el año 1990 rueda. Algo que se rellena por punto: barras de «caso concreto» y «teoría», barra que
// sube al quitar las siglas, casillas de la lista que se marcan al repetirlo con sus palabras.
// Regla 20: «Pero si es facilísimo.» va en bocadillo del muñeco durante el gancho; la voz solo narra.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.25 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(3, 11), gap: 70, y: 360 } });

// «La primera: // …» → T en «La», S en la primera palabra del punto
const N = [4, 6, 8].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(10, 0) - 0.1;   // resumen
const ROJO = '#e4574f';
const GRIS = '#9a9c9b';
const AM = '#e6ce46';

E.camara([
  [0, [0, -380, 1.04]], [w(0, 4), [10, -385, 1.06]], [w(1, 0), [0, -380, 1.02]], [w(1, 5), [-10, -385, 1.04]], [w(1, 11), [10, -385, 1.05]],
  [w(1, 19), [0, -390, 1.06]], [w(2, 0), [0, -380, 1.02]], [w(2, 7), [10, -385, 1.05]], [w(3, 0), [0, -380, 1.02]], [w(3, 7), [-10, -385, 1.04]],
  [N[0].T, [0, -390, 1.05]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(5, 0), [15, -385, 1.04]], [w(5, 4), [-10, -385, 1.05]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(7, 0), [-15, -385, 1.04]], [w(7, 7), [15, -385, 1.05]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(9, 0), [-10, -385, 1.04]], [w(9, 3), [10, -385, 1.05]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// tamborilear con los dedos sobre la mesa (pose que oscila)
const tamborilea = d => ({ lean: 12, hf: 8, kf: 8, hb: -6, kb: 6, sf: 52 + 16 * Math.abs(Math.sin(d * 7.5)), ef: 32, sb: 40 + 14 * Math.abs(Math.cos(d * 7.5)), eb: 30, cab: 6 });

// ---------- gancho ----------
// 0: Cuanto(0) mejor(1) sabes(2) algo(3) peor(4) lo(5) explicas(6)   [bocadillo del muñeco «Pero si es facilísimo.»]
// el muñeco explica (ondas de voz desde el fotograma 0); «cuanto mejor sabes algo»: su barra se llena;
// «peor lo explicas»: al compañero se le enreda la cabeza y su barra se queda vacía
E.figura('yo', { t0: 0, t1: w(1, 0), sale: 0.25, x: -330, talla: 380, cara: true,
  poses: [[0, 'ofrecer'], [w(0, 1), 'senalar'], [w(0, 3), 'celebrar'], [w(0, 4), 'ofrecer'], [w(0, 6), 'encoger']],
  sonrisa: [[0, 1], [w(0, 3), 1.5], [w(0, 6), 0.6]] });
E.figura('comp0', { t0: 0, t1: w(1, 5) - 0.1, sale: 0.25, x: 330, talla: 380, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(0, 2), 'pensar'], [w(0, 4), 'manos_cabeza'], [w(1, 0), 'encoger']], sonrisa: [[0, 0.3], [w(0, 2), 0], [w(0, 4), -1.2], [w(1, 2), -0.6]] });
E.obj('voz0', 'ondas', { t0: 0, t1: w(1, 0), sale: 0.2, x: -60, y: -300, n: 5, gap: 24, amp: [[0, 1], [w(0, 6), 1], [wf(0, -1), 0.3]], inspeccion: false });
E.obj('sabe0', 'relleno', { t0: 0, t1: w(1, 0), sale: 0.2, x: -330, y: 60, w: 200, h: 30, f: [[0, 0.15], [wf(0, 3), 1, 'out']], caja: [-100, -15, 200, 30] });
E.obj('ent0', 'relleno', { t0: 0, t1: w(1, 0), sale: 0.2, x: 330, y: 60, w: 200, h: 30, f: [[0, 0.15], [w(0, 2), 0.35, 'out'], [w(0, 4) + 0.3, 0.04, 'inout']], caja: [-100, -15, 200, 30] });
E.sfx(0.1, 'fill');
E.obj('chSabe', 'chispas', { t0: wf(0, 3), t1: wf(0, 3) + 0.8, x: -330, y: 60, r0: 50, r1: 120, inspeccion: false });
E.obj('bocaH', 'bocadillo', { t0: 0, t1: w(1, 0), sale: 0.2, x: -190, y: -470, w: 400, h: 76, texto: 'Pero si es facilísimo.', size: 30, pop: true,
  on: [[0, 0.6], [w(0, 2), 1]], caja: [-200, -38, 400, 102] });
E.obj('maraña0', 'maraña', { t0: w(0, 4) - 0.05, t1: w(1, 0), sale: 0.25, x: 330, y: -470, r: 46, p: [[w(0, 4), 0], [wf(0, -1), 1, 'out']], rot: [[w(0, 4), 0], [w(1, 0), 0.8, 'lin']], caja: [-62, -36, 124, 72] });
E.temblor(w(0, 4), 14, 0.45); E.golpe(w(0, 4), 0.05);

// 1: Se(0) llama(1) maldición(2) del(3) conocimiento(4) En(5) 1990(6) en(7) Stanford(8) unos(9) voluntarios(10) marcaban(11) con(12)
//    los(13) dedos(14) el(15) ritmo(16) de(17) canciones(18) para(19) que(20) otros(21) las(22) adivinaran(23)
E.figura('yo1', { t0: w(1, 0) + 0.05, t1: w(2, 0), sale: 0.25, x: [[0, -360], [w(1, 9), -360], [w(1, 11) - 0.1, -300, 'inout']], talla: 380, cara: true,
  poses: [[0, 'de_pie'], [w(1, 2), 'senalar'], [w(1, 5), 'de_pie'], [w(1, 9), 'andar'], [w(1, 11) - 0.1, tamborilea], [w(1, 19), 'senalar'], [w(1, 21), tamborilea]],
  sonrisa: [[0, 0.3], [w(1, 2), 0.8], [w(1, 11), 1.2]] });
E.obj('rotMal', 'rotulo', { t0: w(1, 2) - 0.1, t1: w(1, 5) + 0.1, sale: 0.25, x: 60, y: -460, texto: 'MALDICIÓN DEL CONOCIMIENTO', size: 32, col: AM, peso: 700, pop: true, caja: [-300, -20, 600, 40] });
E.obj('chMal', 'chispas', { t0: w(1, 4), t1: w(1, 4) + 0.8, x: 60, y: -460, r0: 140, r1: 280, inspeccion: false });
E.golpe(w(1, 4), 0.04);
E.obj('anio', 'contador', { t0: w(1, 5) - 0.1, t1: w(1, 11), sale: 0.2, x: 150, y: -300, size: 120, miles: false, pop: true,
  v: [[w(1, 5), 0], [w(1, 6) + 0.5, 1990, 'out']], barrido: [w(1, 6) + 0.55], caja: [-170, -60, 340, 120] });
E.obj('chAnio', 'chispas', { t0: w(1, 6) + 0.5, t1: w(1, 6) + 1.3, x: 150, y: -300, r0: 150, r1: 250, inspeccion: false });
E.golpe(w(1, 6) + 0.5, 0.04);
E.obj('rotStan', 'rotulo', { t0: w(1, 8) - 0.1, t1: w(1, 11), sale: 0.2, x: 150, y: -440, texto: 'STANFORD', size: 34, col: GRIS, pop: true, caja: [-110, -20, 220, 40] });
// la mesa y los golpes de los dedos
E.obj('mesa1', 'bloques', { t0: w(1, 10), t1: w(2, 0), sale: 0.2, x: -150, y: -190, n: 1, w: 200, h: 26, pop: true, caja: [-100, -13, 200, 26] });
const TAPS = [11, 12, 13, 14, 15, 16, 17, 18].map(k => w(1, k));
TAPS.forEach((a, i) => { E.obj('tap1_' + i, 'pulso', { t0: a, t1: a + 0.6, x: -150, y: -205, r0: 20, r1: 90, inspeccion: false }); E.sfx(a, 'tick'); });
// el que escucha: solo oye golpes y no adivina
E.figura('oye1', { t0: w(1, 19) - 0.2, t1: w(2, 0), sale: 0.25, x: 350, talla: 360, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(1, 21), 'pensar']], sonrisa: [[0, 0.3], [w(1, 23), -0.4]] });
E.obj('bocaO1', 'bocadillo', { t0: w(1, 21), t1: w(2, 0), sale: 0.2, x: 330, y: -455, w: 130, h: 64, on: 0, pop: true, caja: [-65, -32, 130, 90] });

// 2: Creían(0) que(1) los(2) otros(3) adivinarían(4) la(5) mitad(6) Acertaron(7) tres(8) de(9) 120(10)
// rejilla de 120 casillas: «la mitad» se enciende en gris; «acertaron tres de 120»: solo quedan tres en amarillo
E.figura('yo2', { t0: w(2, 0) - 0.05, t1: w(3, 0), sale: 0.25, x: -370, talla: 380, cara: true,
  poses: [[0, 'de_pie'], [w(2, 0), 'pensar'], [w(2, 4), 'celebrar'], [w(2, 7), 'encoger'], [w(2, 10), 'manos_cabeza']],
  sonrisa: [[0, 0.5], [w(2, 4), 1.4], [w(2, 7), -0.2], [w(2, 10), -1.3]] });
const MITAD = [...Array(60).keys()];
const TRES = [17, 64, 102];
E.obj('rej1', 'cuadricula', { t0: w(2, 0), t1: w(2, 7) + 0.25, sale: 0.2, x: 120, y: -250, cols: 12, rows: 10, lado: 22, gap: 6, on: MITAD, pop: true,
  p: [[w(2, 4), 0], [wf(2, -1) - 0.2, 1, 'lin'], [w(2, 7), 1]], caja: [-168, -140, 336, 280] });
E.sfx(w(2, 4), 'fill');
E.obj('rotMitad', 'rotulo', { t0: w(2, 5) - 0.05, t1: w(2, 7), sale: 0.15, x: 120, y: -450, texto: 'LA MITAD', size: 32, col: GRIS, pop: true, caja: [-90, -20, 180, 40] });
E.obj('rej2', 'cuadricula', { t0: w(2, 7) + 0.25, t1: w(3, 0), sale: 0.2, x: 120, y: -250, cols: 12, rows: 10, lado: 22, gap: 6, on: TRES,
  p: [[w(2, 8), 0], [w(2, 8) + 0.4, 1, 'out']], caja: [-168, -140, 336, 280] });
E.temblor(w(2, 7), 12, 0.4); E.golpe(w(2, 7), 0.05);
E.obj('rotTres', 'rotulo', { t0: w(2, 8) - 0.05, t1: w(3, 0), sale: 0.2, x: 120, y: -450, texto: 'TRES DE 120', size: 34, col: AM, peso: 700, pop: true, caja: [-120, -20, 240, 40] });
E.obj('chTres', 'chispas', { t0: w(2, 10), t1: w(2, 10) + 0.8, x: 120, y: -450, r0: 120, r1: 220, inspeccion: false });

// 3: Ellos(0) oían(1) la(2) melodía(3) en(4) la(5) cabeza(6) los(7) demás(8) solo(9) golpes(10) Tres(11) reglas(12) para(13) explicar(14) mejor(15)
E.figura('yo3', { t0: w(3, 0) - 0.05, t1: fin(0), x: -330, talla: 380, cara: true,
  poses: [[0, 'de_pie'], [w(3, 1), tamborilea], [w(3, 7), 'de_pie'], [w(3, 11), 'senalar']], sonrisa: [[0, 0.8], [w(3, 3), 1.5], [w(3, 11), 0.8]] });
E.obj('melodia', 'ondas', { t0: w(3, 1) - 0.1, t1: w(3, 11), sale: 0.2, x: -330, y: -460, n: 7, gap: 24, col: AM, amp: [[0, 0], [w(3, 3), 1, 'out']], caja: [-90, -50, 180, 100] });
E.obj('mesa3', 'bloques', { t0: w(3, 0), t1: w(3, 11), sale: 0.2, x: -150, y: -190, n: 1, w: 200, h: 26, pop: true, caja: [-100, -13, 200, 26] });
E.figura('oye3', { t0: w(3, 0) - 0.05, t1: fin(0), x: 350, talla: 360, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'pensar'], [w(3, 9), 'encoger'], [w(3, 11), 'de_pie']], sonrisa: [[0, -0.3], [w(3, 9), -1]] });
E.obj('golpes3', 'ondas', { t0: w(3, 7) - 0.1, t1: w(3, 11), sale: 0.2, x: 350, y: -460, n: 7, gap: 24, amp: 0, caja: [-90, -20, 180, 40] });
[w(3, 8), w(3, 9), w(3, 10)].forEach((a, i) => { E.obj('gp3_' + i, 'pulso', { t0: a, t1: a + 0.6, x: 350, y: -460, r0: 20, r1: 80, inspeccion: false }); E.sfx(a, 'thud'); });
[0, 1, 2].forEach(i => { const a = w(3, 11) + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: -10 + i * 110, y: -440, r: 34, n: String(i + 1), pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 0.4]], caja: [-34, -34, 68, 68] }); });
E.destello(wf(3, -1), 0.12);

// ---------- 1 · empieza por un ejemplo ----------
// 4: La(0) primera(1) empieza(2) por(3) un(4) ejemplo(5)
// 5: Primero(0) el(1) caso(2) concreto(3) La(4) teoría(5) después(6)
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'barEj' });
E.figura('yoP1', { t0: N[0].S - 0.1, t1: fin(1), x: -370, talla: 400, cara: true,
  poses: [[0, 'de_pie'], [w(4, 2), 'ofrecer'], [w(5, 0), 'senalar'], [w(5, 4), 'ofrecer'], [wf(5, -1), 'celebrar']],
  sonrisa: [[0, 0.4], [w(4, 2), 1], [wf(5, -1), 1.5]] });
E.figura('compP1', { t0: N[0].S, t1: fin(1), x: 380, talla: 360, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'pensar'], [w(5, 3), 'celebrar'], [w(5, 5), 'de_pie']], sonrisa: [[0, -0.2], [w(5, 3), 1.3], [w(5, 6), 1]] });
E.obj('bocaP1', 'bocadillo', { t0: N[0].S + 0.1, t1: w(5, 3), sale: 0.2, x: 360, y: -455, w: 130, h: 64, on: 0, pop: true, caja: [-65, -32, 130, 90] });
E.obj('barEj', 'relleno', { t0: N[0].S - 0.1, t1: fin(1), x: 10, y: -400, w: 320, h: 44, pop: true,
  rotulo: [[0, 'UN EJEMPLO'], [w(5, 1), 'EL CASO CONCRETO']], f: [[w(4, 4), 0], [wf(5, 3), 1, 'out']], barrido: [wf(5, 3)], caja: [-160, -56, 320, 78] });
E.sfx(w(4, 4), 'fill');
E.obj('ch1a', 'chispas', { t0: wf(5, 3), t1: wf(5, 3) + 0.8, x: 10, y: -400, r0: 100, r1: 200, inspeccion: false });
E.obj('barTe', 'relleno', { t0: w(5, 4) - 0.1, t1: fin(1), x: 10, y: -260, w: 320, h: 44, pop: true, sobrevive: true, r: 50,
  rotulo: 'LA TEORÍA, DESPUÉS', f: [[w(5, 5), 0], [wf(5, -1), 1, 'out']], caja: [-160, -56, 320, 78] });
E.sfx(w(5, 5), 'fill');
E.obj('ch1b', 'chispas', { t0: wf(5, -1), t1: wf(5, -1) + 0.8, x: 10, y: -260, r0: 100, r1: 200, inspeccion: false });
E.golpe(wf(5, -1), 0.04); E.destello(wf(5, -1), 0.1);

// ---------- 2 · quita las siglas ----------
// 6: La(0) segunda(1) quita(2) las(3) siglas(4)
// 7: Una(0) sigla(1) que(2) para(3) ti(4) es(5) evidente(6) para(7) el(8) otro(9) es(10) una(11) palabra(12) que(13) no(14) conoce(15)
E.numero(2, N[1].T, N[1].S, { desde: 'barTe', hacia: 'barComp' });
E.figura('yoP2', { t0: N[1].S - 0.1, t1: fin(2), x: -370, talla: 400, cara: true,
  poses: [[0, 'de_pie'], [w(6, 2), 'apartarse'], [w(6, 4), 'coger'], [w(7, 0), 'senalar'], [w(7, 3), 'celebrar'], [w(7, 7), 'senalar'], [w(7, 14), 'encoger']],
  sonrisa: [[0, 0.4], [w(6, 2), 1], [w(7, 3), 1.4], [w(7, 14), -0.3]] });
E.figura('compP2', { t0: N[1].S, t1: fin(2), x: 380, talla: 360, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'pensar'], [wf(6, -1), 'de_pie'], [w(7, 9), 'pensar'], [w(7, 14), 'manos_cabeza']], sonrisa: [[0, -0.3], [wf(6, -1), 0.8], [w(7, 9), 0], [w(7, 14), -1.2]] });
E.obj('rotSiglas', 'rotulo', { t0: N[1].S - 0.05, t1: w(7, 0), sale: 0.2, x: 10, y: -460, texto: 'SIGLAS', size: 34, col: AM, peso: 700, pop: true, caja: [-80, -20, 160, 40] });
// tres siglas (fichas grises) que se quitan una a una; la barra de lo que entiende el otro sube
[0, 1, 2].forEach(i => { const a = w(6, 2) + 0.2 + i * 0.28;
  E.obj('sig' + i, 'pieza', { t0: N[1].S + 0.05 + i * 0.1, t1: a + 0.35, sale: 0.2, x: [[0, -100 + i * 110], [a, -100 + i * 110], [a + 0.35, -100 + i * 110 + 40, 'in']], y: [[0, -350], [a, -350], [a + 0.35, -400, 'out']],
    s: [[0, 1], [a, 1], [a + 0.35, 0.2, 'in']], r: 40, texto: '?', on: 0, pop: true, caja: [-40, -40, 80, 80] });
  E.obj('chS' + i, 'chispas', { t0: a + 0.3, t1: a + 0.9, x: -60 + i * 110, y: -400, r0: 30, r1: 90, inspeccion: false }); E.sfx(a, 'pop'); });
E.obj('barComp', 'relleno', { t0: N[1].S - 0.1, t1: w(7, 0) + 0.2, sale: 0.2, x: 10, y: -230, w: 320, h: 44, pop: true,
  f: [[w(6, 2) + 0.2, 0.1], [w(6, 2) + 1.2, 1, 'out']], caja: [-160, -22, 320, 44] });
E.sfx(w(6, 2) + 0.2, 'fill');
E.golpe(w(6, 2) + 1.2, 0.04);
// «Una sigla que para ti es evidente» (ficha amarilla junto al muñeco) / «para el otro es una palabra que no conoce» (ficha gris y maraña)
E.obj('rotTi', 'rotulo', { t0: w(7, 3) - 0.1, t1: fin(2), x: -150, y: -460, texto: 'PARA TI', size: 30, col: AM, pop: true, caja: [-70, -18, 140, 36] });
E.obj('sigTi', 'pieza', { t0: w(7, 1) - 0.1, t1: fin(2), x: -150, y: -330, r: 52, texto: '✓', on: [[0, 0.3], [w(7, 6), 1]], pop: true, sobrevive: true, caja: [-52, -52, 104, 104] });
E.obj('chTi', 'chispas', { t0: w(7, 6), t1: w(7, 6) + 0.8, x: -150, y: -330, r0: 60, r1: 140, inspeccion: false });
E.sfx(w(7, 6), 'ding');
E.obj('rotOtro', 'rotulo', { t0: w(7, 7) - 0.1, t1: fin(2), x: 150, y: -460, texto: 'PARA EL OTRO', size: 30, col: GRIS, pop: true, caja: [-110, -18, 220, 36] });
E.obj('sigOtro', 'pieza', { t0: w(7, 9) - 0.1, t1: fin(2), x: 150, y: -330, r: 52, texto: '?', on: 0, pop: true, caja: [-52, -52, 104, 104] });
E.obj('maraña2', 'maraña', { t0: w(7, 13), t1: fin(2), x: 150, y: -200, r: 44, p: [[w(7, 13), 0], [wf(7, -1) + 0.2, 1, 'out']], rot: [[w(7, 13), 0], [fin(2), 0.6, 'lin']], caja: [-58, -34, 116, 68] });
E.temblor(w(7, 15), 10, 0.35);

// ---------- 3 · pide que te lo repita ----------
// 8: La(0) tercera(1) pide(2) que(3) te(4) lo(5) repita(6)
// 9: Con(0) sus(1) palabras(2) Ahí(3) ves(4) lo(5) que(6) no(7) ha(8) entendido(9)
E.numero(3, N[2].T, N[2].S, { desde: 'sigTi', hacia: 'repite' });
E.figura('yoP3', { t0: N[2].S - 0.1, t1: TC, x: -370, talla: 400, cara: true,
  poses: [[0, 'de_pie'], [w(8, 2), 'senalar'], [wf(8, -1), 'pensar'], [w(9, 3), 'senalar'], [w(9, 7), 'encoger']],
  sonrisa: [[0, 0.4], [w(8, 2), 0.9], [wf(8, -1), 0.3], [w(9, 3), 1], [w(9, 9), 0.4]] });
E.figura('compP3', { t0: N[2].S, t1: TC, x: 380, talla: 360, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(8, 6), 'ofrecer'], [w(9, 7), 'encoger']], sonrisa: [[0, 0.3], [w(8, 6), 0.9], [w(9, 7), -0.6]] });
E.obj('bocaP3', 'bocadillo', { t0: w(8, 6), t1: TC, sale: 0.2, x: 360, y: -455, w: 130, h: 64, on: 1, pop: true, caja: [-65, -32, 130, 90] });
E.obj('rotPal', 'rotulo', { t0: w(9, 0) - 0.1, t1: TC, x: 0, y: -460, texto: 'CON SUS PALABRAS', size: 30, col: AM, pop: true, caja: [-150, -18, 300, 36] });
E.obj('repite', 'lista', { t0: N[2].S - 0.1, t1: TC, x: 0, y: -280, n: 3, w: 300, gap: 70, pop: true, r: 70,
  p: [[w(9, 0), 0], [w(9, 4), 2, 'lin']], brillo: [[w(8, 6), 0], [wf(8, -1) + 0.6, 3, 'lin']], caja: [-150, -88, 300, 176] });
E.sfx(w(9, 0), 'fill');
E.obj('ch3', 'chispas', { t0: w(9, 4), t1: w(9, 4) + 0.8, x: 0, y: -315, r0: 90, r1: 180, inspeccion: false });
E.obj('noEnt', 'pieza', { t0: w(9, 7) - 0.05, t1: TC, x: 0 + 150 + 45, y: -210, r: 26, texto: '✕', on: 0, pop: true, caja: [-26, -26, 52, 52] });
E.obj('rotNoEnt', 'rotulo', { t0: w(9, 7) - 0.05, t1: TC, x: 0, y: -135, texto: 'NO HA ENTENDIDO', size: 26, col: ROJO, pop: true, caja: [-130, -16, 260, 32] });
E.temblor(w(9, 9), 10, 0.35); E.golpe(w(9, 9), 0.04);
E.destello(wf(9, -1) + 0.1, 0.12);

// ---------- cierre: resumen y envío ----------
// 10: Que(0) tú(1) lo(2) tengas(3) claro(4) no(5) quiere(6) decir(7) que(8) lo(9) hayas(10) explicado(11) bien(12)
// 11: Mándaselo(0) a(1) ese(2) jefe(3) que(4) lo(5) explica(6) todo(7) una(8) sola(9) vez(10)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(10, 4), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, items: ['Un ejemplo', 'Sin siglas', 'Que lo repita'], gap: 270,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [w(10, 4), w(10, 11)], caja: [-400, -60, 800, 200] });
E.obj('confC', 'confeti', { t0: wf(10, -1), t1: wf(10, -1) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(wf(10, -1), 0.22); E.golpe(wf(10, -1), 0.04);
E.figura('yoF', { t0: w(11, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(11, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(11, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(11, 10)], vuelo: [[wf(11, -1), 0], [wf(11, -1) + 0.5, 1, 'in']] });
