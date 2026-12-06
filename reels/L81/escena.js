// L81 · El Proyecto Aristóteles (estilo B; reglas 15, 20, 21, 24)
// Idea visual: un equipo pequeño (el muñeco amarillo y compañeros grises). En el gancho el muñeco se calla («Mejor no
// digo nada.») mientras el contador de Google rueda hasta 180 y la barra del talento se tacha; luego se cae un error y
// lo recoge sin miedo. Tres reglas: el jefe levanta la mano el primero y los demás le siguen (casillas que se marcan),
// cada uno habla en su turno (ondas de voz y barras que se llenan por turnos) y la reunión se cierra con una «?» y una
// barra de espera hasta que alguien contesta.
// Contador que suma: 180 equipos. Algo que se rellena por punto: casillas de errores, barras de turno, barra de espera.
// Regla 20: «Mejor no digo nada.» va en bocadillo del muñeco durante el gancho; la voz solo narra.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.25 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(2, 7), gap: 70, y: 360 } });

// «La primera: // …» → T en «La», S en la primera palabra del punto
const N = [3, 5, 7].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(9, 0) - 0.1;   // resumen
const AM = '#e6ce46';
const ROJO = '#e4574f';
const GRIS = '#9a9c9b';

E.camara([
  [0, [0, -380, 1.04]], [w(0, 2), [10, -385, 1.06]], [w(0, 9), [-15, -390, 1.07]], [w(1, 0), [0, -380, 1.02]], [w(1, 5), [-10, -385, 1.04]],
  [w(1, 9), [15, -390, 1.06]], [w(2, 0), [0, -380, 1.02]], [w(2, 6), [10, -385, 1.04]], [N[0].T, [10, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(3, 8), [-10, -385, 1.04]], [w(4, 4), [10, -385, 1.05]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(6, 0), [-15, -385, 1.04]], [w(6, 9), [15, -385, 1.05]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(8, 0), [-10, -385, 1.04]], [w(8, 6), [10, -385, 1.05]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// ---------- gancho ----------
// 0: Google(0) estudió(1) 180(2) equipos(3) y(4) lo(5) que(6) más(7) importaba(8) no(9) era(10) el(11) talento(12)   [bocadillo «Mejor no digo nada.»]
// fotograma 0: el muñeco callado con su bocadillo y el jefe gris; «180 equipos»: el contador rueda; «el talento»: la barra se llena y se tacha
E.figura('yo', { t0: 0, t1: w(2, 0), sale: 0.25, x: -320, talla: 330, cara: true,
  poses: [[0, 'encoger'], [w(0, 2), 'pensar'], [w(0, 9), 'triste'], [w(1, 2), 'de_pie'], [w(1, 4), 'ofrecer'], [w(1, 5), 'manos_cabeza'], [w(1, 7), 'coger'], [w(1, 9), 'celebrar']],
  sonrisa: [[0, -0.5], [w(0, 9), -1.2], [w(1, 2), 0], [w(1, 5), -1.3], [w(1, 7), 0.4], [w(1, 9), 1.5]] });
E.figura('jefe0', { t0: 0, t1: w(2, 0), sale: 0.25, x: 370, talla: 340, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [0.6, 'pensar'], [w(0, 8), 'encoger'], [w(1, 2), 'de_pie'], [w(1, 6), 'ofrecer']],
  sonrisa: [[0, -0.3], [w(1, 6), 1.2]] });
E.obj('bocaH', 'bocadillo', { t0: 0, t1: wf(0, -1) + 0.1, sale: 0.2, x: -220, y: -445, w: 340, h: 76, texto: 'Mejor no digo nada.', size: 30,
  on: [[0, 0.35], [w(0, 9), 0.35], [w(0, 12), 1]], caja: [-170, -38, 340, 102] });
E.obj('rotGoogle', 'rotulo', { t0: w(0, 0) - 0.1, t1: w(1, 0), sale: 0.2, x: 120, y: -460, texto: 'GOOGLE', size: 32, col: GRIS, pop: true, caja: [-75, -18, 150, 36] });
E.obj('equipos', 'contador', { t0: 0, t1: w(1, 0), sale: 0.2, x: 120, y: -335, size: 110, miles: false,
  v: [[w(0, 1), 0], [w(0, 2) + 0.6, 180, 'out']], barrido: [w(0, 2) + 0.65], caja: [-110, -60, 220, 120] });
E.obj('rotEq', 'rotulo', { t0: w(0, 3) - 0.05, t1: w(1, 0), sale: 0.2, x: 120, y: -245, texto: 'EQUIPOS', size: 28, col: AM, pop: true, caja: [-75, -16, 150, 32] });
E.obj('chEq', 'chispas', { t0: w(0, 2) + 0.6, t1: w(0, 2) + 1.3, x: 120, y: -335, r0: 110, r1: 200, inspeccion: false });
E.golpe(w(0, 2) + 0.6, 0.04);
E.obj('talento', 'relleno', { t0: w(0, 5) - 0.15, t1: w(1, 0), sale: 0.2, x: 60, y: -120, w: 260, h: 40, pop: true, rotulo: 'TALENTO',
  f: [[w(0, 5), 0], [w(0, 8) + 0.2, 1, 'out'], [w(0, 10), 1], [w(0, 12) + 0.3, 0.25, 'inout']], caja: [-130, -54, 260, 74] });
E.sfx(w(0, 5), 'fill');
E.obj('tachaT', 'flecha', { t0: w(0, 9), t1: w(1, 0), sale: 0.2, x: 60, y: -120, de: [-150, 14], hasta: [150, -14], curva: 0, punta: false, col: ROJO, w: 8, inspeccion: false,
  p: [[w(0, 9), 0], [w(0, 10) + 0.1, 1, 'out']], caja: [-150, -20, 300, 40] });
E.temblor(w(0, 12), 14, 0.45); E.golpe(w(0, 12), 0.05);

// 1: Era(0) la(1) seguridad(2) psicológica(3) poder(4) equivocarte(5) sin(6) miedo(7) a(8) quedar(9) mal(10)
// «seguridad psicológica»: rótulo con chispas; «equivocarte»: se le cae el error y se agobia; «sin miedo a quedar mal»: lo recoge, el error
// se vuelve amarillo, la maraña se deshace, el jefe sonríe y la barra se llena
E.obj('rotSeg', 'rotulo', { t0: w(1, 2) - 0.1, t1: w(2, 0), sale: 0.25, x: 30, y: -470, texto: 'SEGURIDAD PSICOLÓGICA', size: 32, col: AM, peso: 700, pop: true, caja: [-265, -20, 530, 40] });
E.obj('chSeg', 'chispas', { t0: w(1, 3), t1: w(1, 3) + 0.8, x: 30, y: -470, r0: 120, r1: 240, inspeccion: false });
E.golpe(w(1, 3), 0.04);
E.obj('fallo', 'pieza', { t0: w(1, 4), t1: w(2, 0), sale: 0.25, r: 28, texto: '!', pop: true,
  x: [[w(1, 4), -230], [w(1, 7), -230], [w(1, 7) + 0.35, -250, 'inout']], y: [[w(1, 5), -210], [w(1, 5) + 0.4, -30, 'in'], [w(1, 7), -30], [w(1, 7) + 0.4, -200, 'out']],
  on: [[0, 0], [w(1, 8), 0], [w(1, 8) + 0.3, 1]], caja: [-28, -28, 56, 56] });
E.sfx(w(1, 5) + 0.4, 'thud');
E.obj('pulsoF', 'pulso', { t0: w(1, 5) + 0.4, t1: w(1, 5) + 1.0, x: -230, y: -30, r0: 30, r1: 110, inspeccion: false });
E.obj('marana1', 'maraña', { t0: w(1, 5), t1: w(2, 0), sale: 0.2, x: -320, y: -400, r: 42, p: [[w(1, 5), 0], [w(1, 6), 1, 'out'], [w(1, 7), 1], [w(1, 10), 0, 'inout']],
  rot: [[w(1, 5), 0], [w(2, 0), 0.8, 'lin']], caja: [-56, -32, 112, 64] });
E.obj('sinMiedo', 'relleno', { t0: w(1, 6) - 0.15, t1: w(2, 0), sale: 0.2, x: 70, y: -290, w: 280, h: 40, pop: true, rotulo: 'SIN MIEDO',
  f: [[w(1, 6), 0], [wf(1, -1), 1, 'out']], caja: [-140, -54, 280, 74] });
E.sfx(w(1, 6), 'fill');
E.obj('chSin', 'chispas', { t0: wf(1, -1), t1: wf(1, -1) + 0.8, x: 70, y: -290, r0: 100, r1: 190, inspeccion: false });
E.destello(wf(1, -1), 0.1);

// 2: El(0) estudio(1) se(2) llamó(3) Proyecto(4) Aristóteles(5) Tres(6) reglas(7) para(8) tenerla(9) en(10) tu(11) equipo(12)
E.figura('yo2', { t0: w(2, 0) - 0.05, t1: fin(0), x: -340, talla: 360, cara: true,
  poses: [[0, 'de_pie'], [w(2, 1), 'senalar'], [w(2, 6), 'pensar'], [w(2, 8), 'senalar'], [w(2, 12), 'celebrar']],
  sonrisa: [[0, 0.3], [w(2, 4), 1], [w(2, 12), 1.5]] });
E.obj('estudio', 'papeles', { t0: w(2, 0), t1: w(2, 7), sale: 0.2, x: 40, y: -14, n: 6, k: [[w(2, 1), 0], [w(2, 3) + 0.2, 6, 'lin']], caja: [-95, -110, 190, 125] });
E.obj('rotAri', 'rotulo', { t0: w(2, 4) - 0.1, t1: w(2, 6) + 0.05, sale: 0.2, x: 30, y: -470, texto: 'PROYECTO ARISTÓTELES', size: 32, col: AM, peso: 700, pop: true, caja: [-260, -20, 520, 40] });
E.obj('chAri', 'chispas', { t0: w(2, 5), t1: w(2, 5) + 0.8, x: 30, y: -470, r0: 120, r1: 240, inspeccion: false });
E.golpe(w(2, 5), 0.04);
[0, 1, 2].forEach(i => { const a = w(2, 7) + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: -60 + i * 100, y: -440, r: 32, n: '?', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(2, -1), 1], [wf(2, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(2, -1), 1], [wf(2, -1) + 0.3, 0.4]], caja: [-32, -32, 64, 64] }); });
[{ id: 'eqA', x: 250 }, { id: 'eqB', x: 380 }].forEach((q, i) => E.figura(q.id, { t0: w(2, 11) + i * 0.12, t1: fin(0), x: q.x, talla: 280, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(2, 12) + 0.2 + i * 0.1, 'celebrar']], sonrisa: 1 }));
E.destello(wf(2, -1), 0.12);

// ---------- 1 · el jefe es el primero en reconocer sus errores ----------
// 3: La(0) primera(1) el(2) jefe(3) es(4) el(5) primero(6) en(7) reconocer(8) sus(9) errores(10)
// 4: Si(0) el(1) que(2) manda(3) no(4) se(5) equivoca(6) nunca(7) nadie(8) más(9) se(10) atreve(11)
// el muñeco (el jefe) levanta la mano el primero; luego la levantan los dos del equipo; cada mano marca una casilla.
// «Si el que manda no se equivoca nunca»: baja la mano y se cruza de brazos; «nadie más se atreve»: los demás se encogen
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'errores' });
E.figura('yoP1', { t0: N[0].S - 0.1, t1: fin(1), x: -340, talla: 440, cara: true,
  poses: [[0, 'de_pie'], [w(3, 3), 'senalar'], [w(3, 6), 'levantar'], [w(4, 0), 'de_pie'], [w(4, 3), 'senalar'], [w(4, 4), 'apartarse'], [w(4, 8), 'de_pie']],
  sonrisa: [[0, 0.3], [w(3, 6), 1], [w(4, 4), 0.5], [w(4, 8), -0.4]] });
[{ id: 'm1', x: 300, k: 9 }, { id: 'm2', x: 420, k: 10 }].forEach((q, i) => E.figura(q.id, { t0: N[0].S + 0.05 + i * 0.1, t1: fin(1), x: q.x, talla: 300, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(3, q.k), 'levantar'], [w(4, 8) + i * 0.12, i ? 'triste' : 'encoger']],
  sonrisa: [[0, 0.2], [w(3, q.k), 1], [w(4, 8), -1]] }));
E.obj('errores', 'lista', { t0: N[0].S - 0.1, t1: fin(1), x: 50, y: -400, n: 3, w: 260, gap: 64, pop: true, sobrevive: true, r: 70,
  p: [[w(3, 7), 0], [w(3, 8) + 0.4, 1, 'out'], [w(3, 9), 1], [w(3, 9) + 0.25, 2, 'out'], [w(3, 10), 2], [w(3, 10) + 0.3, 3, 'out']],
  brillo: [[w(3, 8), 0], [wf(3, -1), 3, 'lin'], [w(4, 8), 3], [w(4, 11) + 0.2, 0.6, 'inout']], caja: [-130, -82, 260, 164] });
E.sfx(w(3, 8), 'fill');
E.obj('rotErr', 'rotulo', { t0: w(3, 9) - 0.1, t1: w(4, 8) - 0.05, sale: 0.15, x: 50, y: -265, texto: 'SUS ERRORES', size: 28, col: AM, pop: true, caja: [-105, -16, 210, 32] });
E.obj('ch1', 'chispas', { t0: wf(3, -1), t1: wf(3, -1) + 0.8, x: 50, y: -400, r0: 120, r1: 210, inspeccion: false });
E.golpe(wf(3, -1), 0.04);
E.obj('rotNadie', 'rotulo', { t0: w(4, 8), t1: fin(1), sale: 0.2, x: 50, y: -265, texto: 'NADIE SE ATREVE', size: 28, col: ROJO, pop: true, caja: [-130, -16, 260, 32] });
E.obj('marana4', 'maraña', { t0: w(4, 9), t1: fin(1), sale: 0.2, x: 360, y: -390, r: 44, p: [[w(4, 9), 0], [wf(4, -1), 1, 'out']], rot: [[w(4, 9), 0], [fin(1), 0.6, 'lin']], caja: [-58, -34, 116, 68] });
E.temblor(w(4, 11), 12, 0.4);

// ---------- 2 · nadie interrumpe ----------
// 5: La(0) segunda(1) nadie(2) interrumpe(3)
// 6: Cada(0) uno(1) termina(2) lo(3) que(4) está(5) diciendo(6) antes(7) de(8) que(9) hable(10) el(11) siguiente(12)
// el muñeco habla (ondas) y su barra de turno se llena; el compañero gris amaga con hablar y se calla; cuando el muñeco
// termina, habla el siguiente y se llena su barra
E.numero(2, N[1].T, N[1].S, { desde: 'errores', hacia: 'ondasA' });
E.figura('yoP2', { t0: N[1].S - 0.1, t1: fin(2), x: -350, talla: 440, cara: true,
  poses: [[0, 'de_pie'], [w(5, 2), 'ofrecer'], [w(6, 0), 'senalar'], [w(6, 2), 'ofrecer'], [w(6, 7), 'de_pie'], [w(6, 10), 'pensar']],
  sonrisa: [[0, 0.6], [w(6, 7), 0.8], [w(6, 10), 1.2]] });
E.figura('otro', { t0: N[1].S, t1: fin(2), x: 360, talla: 440, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(5, 2) + 0.1, 'senalar'], [w(5, 3) + 0.1, 'pensar'], [w(6, 10), 'ofrecer'], [w(6, 12), 'senalar']],
  sonrisa: [[0, 0.3], [w(5, 3), -0.2], [w(6, 10), 1.2]] });
E.obj('ondasA', 'ondas', { t0: N[1].S - 0.1, t1: fin(2), x: -170, y: -420, n: 7, gap: 24, pop: true, r: 60,
  amp: [[0, 1], [w(6, 6) + 0.3, 1], [w(6, 7), 0]], caja: [-90, -50, 180, 100] });
E.obj('ondasB', 'ondas', { t0: N[1].S, t1: fin(2), x: 190, y: -420, n: 7, gap: 24, pop: true,
  amp: [[0, 0], [w(5, 2) + 0.1, 0], [w(5, 2) + 0.3, 0.55], [w(5, 3), 0.55], [w(5, 3) + 0.25, 0], [w(6, 10), 0], [w(6, 10) + 0.2, 1]], caja: [-90, -50, 180, 100] });
E.obj('tachaB', 'flecha', { t0: w(5, 3), t1: w(6, 0), sale: 0.2, x: 190, y: -420, de: [-95, 0], hasta: [95, 0], curva: 0, punta: false, col: ROJO, w: 8, inspeccion: false,
  p: [[w(5, 3), 0], [w(5, 3) + 0.25, 1, 'out']], caja: [-95, -10, 190, 20] });
E.golpe(w(5, 3), 0.03); E.sfx(w(5, 3), 'thud');
E.obj('turnoA', 'relleno', { t0: N[1].S + 0.1, t1: fin(2), x: -160, y: -250, w: 220, h: 40, pop: true, rotulo: [[0, ''], [w(6, 2), 'TERMINA']],
  f: [[w(6, 2), 0], [w(6, 6) + 0.3, 1, 'out']], caja: [-110, -54, 220, 74] });
E.obj('turnoB', 'relleno', { t0: N[1].S + 0.2, t1: fin(2), x: 180, y: -250, w: 220, h: 40, pop: true, sobrevive: true, r: 60, rotulo: [[0, ''], [w(6, 11), 'EL SIGUIENTE']],
  f: [[w(6, 10), 0], [wf(6, -1), 1, 'out']], caja: [-110, -54, 220, 74] });
E.sfx(w(6, 2), 'fill'); E.sfx(w(6, 10), 'fill');
E.obj('chA', 'chispas', { t0: w(6, 6) + 0.3, t1: w(6, 6) + 1.0, x: -160, y: -250, r0: 80, r1: 160, inspeccion: false });
E.obj('chB', 'chispas', { t0: wf(6, -1), t1: wf(6, -1) + 0.8, x: 180, y: -250, r0: 80, r1: 170, inspeccion: false });
E.golpe(wf(6, -1), 0.04);

// ---------- 3 · cierra cada reunión con una pregunta ----------
// 7: La(0) tercera(1) cierra(2) cada(3) reunión(4) con(5) una(6) pregunta(7)
// 8: Qué(0) se(1) nos(2) está(3) escapando(4) Y(5) espera(6) a(7) que(8) alguien(9) conteste(10)
// el reloj de la reunión se completa; «con una pregunta»: sale la «?»; el muñeco la lanza al equipo; «espera»: la barra
// de espera se llena; «alguien conteste»: un compañero levanta la mano y se enciende su bocadillo
E.numero(3, N[2].T, N[2].S, { desde: 'turnoB', hacia: 'reunion' });
E.figura('yoP3', { t0: N[2].S - 0.1, t1: TC, x: -350, talla: 440, cara: true,
  poses: [[0, 'de_pie'], [w(7, 2), 'senalar'], [w(7, 7), 'levantar'], [w(8, 0), 'ofrecer'], [w(8, 6), 'pensar'], [w(8, 10) + 0.1, 'celebrar']],
  sonrisa: [[0, 0.4], [w(7, 7), 1], [w(8, 6), 0.3], [w(8, 10), 1.5]] });
[{ id: 'c1', x: 310 }, { id: 'c2', x: 430 }].forEach((q, i) => E.figura(q.id, { t0: N[2].S + 0.05 + i * 0.1, t1: TC, x: q.x, talla: 300, color: 'gris', dir: -1, cara: true,
  poses: i === 0 ? [[0, 'de_pie'], [w(8, 0), 'pensar'], [w(8, 9), 'levantar']] : [[0, 'de_pie'], [w(8, 1), 'pensar'], [w(8, 10) + 0.1, 'celebrar']],
  sonrisa: [[0, 0.2], [w(8, 9), 1.2]] }));
E.obj('reunion', 'temporizador', { t0: N[2].S - 0.1, t1: TC, x: 40, y: -370, r: 95, texto: '', sub: 'REUNIÓN', pop: true,
  p: [[w(7, 2), 0], [w(7, 4) + 0.3, 0.995, 'out']], caja: [-110, -110, 220, 220] });
E.sfx(w(7, 2), 'fill');
E.obj('pregunta', 'moneda', { t0: w(7, 7) - 0.05, t1: w(8, 9) - 0.25, sale: 0.2, r: 38, n: '?', pop: true,
  x: [[w(8, 0), 220], [w(8, 0) + 0.45, 330, 'inout']], y: [[w(8, 0), -450], [w(8, 0) + 0.22, -470, 'out'], [w(8, 0) + 0.45, -400, 'in']],
  s: [[w(7, 7), 1], [w(7, 7) + 0.25, 1.25, 'back'], [w(7, 7) + 0.5, 1]], caja: [-38, -38, 76, 76] });
E.obj('pulsoQ', 'pulso', { t0: w(7, 7) + 0.1, t1: w(7, 7) + 0.7, x: 220, y: -450, r0: 40, r1: 140, inspeccion: false });
E.obj('chR', 'chispas', { t0: w(7, 4) + 0.3, t1: w(7, 4) + 1.0, x: 40, y: -370, r0: 120, r1: 200, inspeccion: false });
E.golpe(w(7, 7), 0.04);
E.obj('espera', 'relleno', { t0: w(8, 5), t1: TC, sale: 0.2, x: 30, y: -150, w: 260, h: 40, pop: true, rotulo: 'ESPERA',
  f: [[w(8, 6), 0], [w(8, 9), 1, 'lin']], caja: [-130, -54, 260, 74] });
E.sfx(w(8, 6), 'fill');
E.obj('bocaC', 'bocadillo', { t0: w(8, 9), t1: TC, sale: 0.2, x: 330, y: -420, w: 130, h: 64, pop: true, on: [[w(8, 9), 0], [w(8, 10), 1]], caja: [-65, -32, 130, 90] });
E.obj('ch3', 'chispas', { t0: w(8, 10), t1: w(8, 10) + 0.8, x: 330, y: -420, r0: 80, r1: 170, inspeccion: false });
E.golpe(w(8, 10), 0.04); E.destello(w(8, 10), 0.1);

// ---------- cierre: resumen y envío ----------
// 9: Un(0) equipo(1) con(2) miedo(3) esconde(4) los(5) problemas(6) hasta(7) que(8) estallan(9)
// 10: Mándaselo(0) a(1) ese(2) jefe(3) al(4) que(5) nadie(6) se(7) atreve(8) a(9) decirle(10) nada(11)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(10, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(9, 4), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(10, 0), capa: 'pantalla', x: 540, y: 960, items: ['Reconocer', 'No interrumpir', 'Preguntar'], gap: 290,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [w(9, 4)], caja: [-440, -60, 880, 200] });
E.temblor(w(9, 9), 12, 0.4);
E.obj('confC', 'confeti', { t0: wf(9, -1), t1: wf(9, -1) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(wf(9, -1), 0.22); E.golpe(wf(9, -1), 0.04);
E.figura('yoF', { t0: w(10, 0), t1: D + 1, x: -150, talla: 440, cara: true, poses: [[0, 'de_pie'], [w(10, 1), 'senalar'], [w(10, 6), 'ofrecer']], sonrisa: 1 });
E.obj('enviar', 'enviar', { t0: w(10, 1), t1: D + 1, x: 90, y: -360, r: 64, pop: true, barrido: [w(10, 11)], vuelo: [[wf(10, -1), 0], [wf(10, -1) + 0.5, 1, 'in']] });
E.figura('jefeF', { t0: w(10, 3) - 0.1, t1: D + 1, x: 370, talla: 340, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(10, 6), 'apartarse'], [w(10, 11), 'encoger']], sonrisa: [[0, 0], [w(10, 11), 0.6]] });
