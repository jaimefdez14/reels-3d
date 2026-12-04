// L105 · El efecto Mateo (estilo B; reglas 15, 20, 21, 24)
// Idea visual: las monedas (las oportunidades) vuelan siempre a la pila del compañero que ya destaca; una bola pequeña
// rueda y se hace enorme (la ventaja que crece con los años). Tres reglas: un proyecto corto que se parte y se marca
// mientras se llena la barra de «visible»; contárselo al que decide (ondas de voz) frente al proyecto callado que se
// apaga; dos victorias encadenadas con flecha mientras el contador sube a 2 y se llena la barra de «fama».
// Contador que suma: el año 1968 rueda; luego las victorias 0 → 1 → 2.
// Regla 20: «Otra vez él.» va en bocadillo del muñeco durante el gancho, sin voz.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.25 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(2, 11), gap: 70, y: 360 } });

const N = [3, 5, 7].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(9, 0) - 0.1;   // resumen
const ROJO = '#e4574f';
const GRIS = '#9a9c9b';
const AM = '#e6ce46';

E.camara([
  [0, [0, -380, 1.04]], [w(0, 5), [10, -385, 1.06]], [wf(0, -1), [-15, -390, 1.07]], [w(1, 0), [0, -380, 1.02]], [w(1, 6), [10, -385, 1.04]],
  [w(1, 10), [-10, -385, 1.05]], [wf(1, -1), [15, -390, 1.07]], [w(2, 0), [0, -380, 1.02]], [w(2, 7), [15, -385, 1.05]], [w(2, 11), [0, -385, 1.04]], [N[0].T, [10, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(4, 0), [15, -385, 1.04]], [w(4, 5), [-10, -385, 1.05]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(6, 0), [-15, -385, 1.04]], [w(6, 6), [15, -385, 1.05]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(8, 0), [-10, -385, 1.04]], [w(8, 5), [10, -385, 1.05]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// monedas que vuelan de un sitio a otro (oportunidades)
const vuela = (id, a, x0, y0, x1, y1) => E.obj(id, 'moneda', { t0: a, t1: a + 0.6, entra: 0.06, sale: 0.12, r: 22, n: '', libre: true, estela: 5, sfx: false, inspeccion: false,
  x: [[a, x0], [a + 0.5, x1, 'inout']], y: [[a, y0], [a + 0.22, Math.min(y0, y1) - 50], [a + 0.5, y1, 'in']] });

// ---------- gancho ----------
// 0: Al(0) que(1) ya(2) destaca(3) le(4) llegan(5) cada(6) vez(7) más(8) oportunidades(9)   [bocadillo del muñeco «Otra vez él.»]
// el compañero gris ya tiene una pila alta y le siguen lloviendo monedas; la tuya se queda en una
E.figura('otro0', { t0: 0, t1: w(1, 0), sale: 0.25, x: 390, talla: 340, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(0, 3), 'celebrar'], [w(0, 7), 'coger'], [w(0, 9), 'celebrar']], sonrisa: [[0, 0.8], [w(0, 3), 1.5]] });
E.obj('pilaO0', 'pila', { t0: 0, t1: w(1, 0), sale: 0.25, x: 200, n: 9, w: 140, hh: 26, refl: true,
  k: [[0, 3], [0.75, 4, 'out'], [w(0, 3) + 0.5, 5, 'out'], [w(0, 5) + 0.5, 6, 'out'], [w(0, 7) + 0.5, 7, 'out'], [w(0, 9) + 0.5, 9, 'out']], caja: [-70, -210, 140, 210] });
[0.25, w(0, 3), w(0, 5), w(0, 7), w(0, 8) + 0.05, w(0, 9)].forEach((a, i) => vuela('mv0_' + i, a, 50 + (i % 2) * 50, -430, 200, -60 - Math.min(8, 3 + i) * 22));
E.figura('yo', { t0: 0, t1: w(1, 0), sale: 0.25, x: -330, talla: 330, cara: true,
  poses: [[0, 'de_pie'], [w(0, 2), 'senalar'], [w(0, 6), 'encoger'], [w(0, 9), 'manos_cabeza'], [wf(0, -1) + 0.1, 'triste']],
  sonrisa: [[0, 0.2], [w(0, 3), -0.4], [w(0, 9), -1.4]] });
E.obj('pilaY0', 'pila', { t0: 0, t1: w(1, 0), sale: 0.25, x: -140, n: 9, w: 140, hh: 26, k: 1, refl: true, caja: [-70, -30, 140, 30] });
E.obj('bocaG', 'bocadillo', { t0: 0.3, t1: wf(0, -1) + 0.3, sale: 0.2, x: -200, y: -470, w: 280, h: 76, texto: 'Otra vez él.', size: 32, pop: true,
  on: [[0.3, 0], [0.7, 1]], caja: [-140, -38, 280, 102] });
E.destello(w(0, 3), 0.1); E.golpe(w(0, 3), 0.03);
E.obj('chO0', 'chispas', { t0: w(0, 9) + 0.5, t1: w(0, 9) + 1.3, x: 200, y: -230, r0: 50, r1: 140, inspeccion: false });
E.golpe(w(0, 9) + 0.45, 0.05); E.temblor(w(0, 9) + 0.45, 12, 0.4); E.sfx(w(0, 9) + 0.45, 'thud');

// 1: Se(0) llama(1) efecto(2) Mateo(3) Lo(4) describió(5) un(6) sociólogo(7) en(8) 1968(9) el(10) reconocimiento(11) va(12) al(13) que(14) ya(15) es(16) conocido(17)
E.figura('yo1', { t0: w(1, 0) - 0.05, t1: w(2, 0), sale: 0.25, x: -350, cara: true,
  poses: [[0, 'de_pie'], [w(1, 2), 'senalar'], [w(1, 5), 'pensar'], [w(1, 9), 'senalar'], [w(1, 11), 'encoger'], [w(1, 17), 'triste']],
  sonrisa: [[0, 0], [w(1, 2), 0.6], [w(1, 5), 0.2], [w(1, 11), -0.4], [w(1, 17), -1.2]] });
E.obj('rotMateo', 'rotulo', { t0: w(1, 1) - 0.1, t1: w(1, 6) - 0.1, sale: 0.2, x: 150, y: -470, texto: 'EFECTO MATEO', size: 40, col: AM, peso: 700, pop: true, caja: [-200, -24, 400, 48] });
E.obj('chMateo', 'chispas', { t0: w(1, 3) + 0.1, t1: w(1, 3) + 0.9, x: 150, y: -470, r0: 120, r1: 240, inspeccion: false });
E.golpe(w(1, 3) + 0.1, 0.04);
E.obj('rotSoc', 'rotulo', { t0: w(1, 6) - 0.05, t1: w(1, 10) - 0.1, sale: 0.2, x: 150, y: -470, texto: 'UN SOCIÓLOGO', size: 32, col: GRIS, pop: true, caja: [-160, -18, 320, 36] });
E.obj('anio', 'contador', { t0: w(1, 5), t1: w(1, 10) - 0.1, sale: 0.2, x: 150, y: -340, size: 120, miles: false, pop: true,
  v: [[w(1, 8), 0], [w(1, 9) + 0.6, 1968, 'out']], barrido: [w(1, 9) + 0.65], caja: [-170, -60, 340, 120] });
E.obj('libro', 'papeles', { t0: w(1, 4), t1: w(1, 10) - 0.2, sale: 0.2, x: 150, y: -14, n: 6, k: [[w(1, 4), 0], [w(1, 9), 6, 'lin']], caja: [-95, -110, 190, 125] });
E.sfx(w(1, 4), 'fill');
E.obj('chAnio', 'chispas', { t0: w(1, 9) + 0.6, t1: w(1, 9) + 1.4, x: 150, y: -340, r0: 150, r1: 250, inspeccion: false });
E.golpe(w(1, 9) + 0.6, 0.04);
// «el reconocimiento va al que ya es conocido»: aparece el conocido (gris) y todas las monedas van a su pila
E.obj('rotRec', 'rotulo', { t0: w(1, 11) - 0.1, t1: w(2, 0), sale: 0.2, x: 120, y: -470, texto: 'RECONOCIMIENTO', size: 32, col: AM, pop: true, caja: [-180, -18, 360, 36] });
E.figura('conocido', { t0: w(1, 10) - 0.1, t1: w(2, 0), sale: 0.25, x: 390, talla: 320, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(1, 12), 'coger'], [w(1, 17), 'celebrar']], sonrisa: 1.2 });
E.obj('pilaO1', 'pila', { t0: w(1, 10) - 0.05, t1: w(2, 0), sale: 0.25, x: 180, n: 8, w: 140, hh: 26, pop: true, refl: true,
  k: [[0, 4], [w(1, 12) + 0.5, 5, 'out'], [w(1, 14) + 0.5, 6, 'out'], [w(1, 16) + 0.5, 7, 'out'], [w(1, 17) + 0.6, 8, 'out']], caja: [-70, -190, 140, 190] });
[w(1, 12), w(1, 14), w(1, 16), w(1, 17)].forEach((a, i) => vuela('mv1_' + i, a, -200, -330, 180, -60 - (4 + i) * 22));
E.obj('pulsoC', 'pulso', { t0: w(1, 17) + 0.6, t1: w(1, 17) + 1.2, x: 180, y: -100, r0: 40, r1: 150, inspeccion: false });

// 2: Una(0) pequeña(1) ventaja(2) al(3) principio(4) se(5) hace(6) enorme(7) con(8) los(9) años(10) Tres(11) reglas(12) para(13) que(14) esa(15) ventaja(16) juegue(17) a(18) tu(19) favor(20)
// la bola de nieve: empieza diminuta, rueda y se hace enorme
E.figura('yo2', { t0: w(2, 0) - 0.05, t1: fin(0), x: -360, cara: true,
  poses: [[0, 'de_pie'], [w(2, 1), 'senalar'], [w(2, 5), 'pensar'], [w(2, 7), 'levantar'], [w(2, 10), 'de_pie'], [w(2, 11), 'senalar'], [w(2, 17), 'celebrar']],
  sonrisa: [[0, 0.2], [w(2, 1), 0.5], [w(2, 7), 1.2], [w(2, 11), 0.8], [w(2, 17), 1.5]] });
const B0 = w(2, 4), B1 = w(2, 10) + 0.4;
E.obj('bola', 'bola', { t0: w(2, 1) - 0.1, t1: w(2, 11) + 0.3, sale: 0.25, pop: true,
  x: [[0, -160], [B0, -160], [B1, 230, 'inout']], r: [[0, 22], [B0, 22], [B1, 150, 'inout']], y: [[0, -22], [B0, -22], [B1, -150, 'inout']],
  caja: [-150, -150, 300, 300] });
E.obj('rotPeq', 'rotulo', { t0: w(2, 1) - 0.1, t1: w(2, 7) - 0.1, sale: 0.15, x: 120, y: -470, texto: 'PEQUEÑA VENTAJA', size: 32, col: GRIS, pop: true, caja: [-190, -18, 380, 36] });
E.obj('rotEnorme', 'rotulo', { t0: w(2, 7) - 0.05, t1: w(2, 11) - 0.05, sale: 0.15, x: 120, y: -470, texto: 'ENORME', size: 48, col: AM, peso: 700, pop: true, caja: [-130, -28, 260, 56] });
E.sfx(B0, 'whoosh');
E.obj('pulsoB', 'pulso', { t0: B1, t1: B1 + 0.6, x: 230, y: -150, r0: 120, r1: 230, inspeccion: false });
E.golpe(B1, 0.05); E.sfx(B1, 'thud');
// «Tres reglas»: tres monedas
[0, 1, 2].forEach(i => { const a = w(2, 11) + i * 0.13;
  E.obj('r' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 20 + i * 110, y: -470, r: 40, n: String(i + 1), pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(2, -1), 1], [wf(2, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(2, -1), 1], [wf(2, -1) + 0.3, 0.4]], caja: [-40, -40, 80, 80] }); });
E.destello(wf(2, -1), 0.12);

// ---------- 1 · una victoria pequeña y visible ----------
// 3: La(0) primera(1) busca(2) una(3) victoria(4) pequeña(5) y(6) visible(7)
// 4: Un(0) proyecto(1) corto(2) que(3) se(4) pueda(5) enseñar(6)
E.numero(1, N[0].T, N[0].S, { desde: 'r1', hacia: 'proy' });
E.figura('yoP1', { t0: N[0].S - 0.1, t1: fin(1), x: -360, cara: true,
  poses: [[0, 'de_pie'], [w(3, 2), 'pensar'], [w(3, 4), 'senalar'], [w(4, 0), 'coger'], [w(4, 3), 'ofrecer'], [w(4, 6), 'levantar'], [wf(4, -1) + 0.2, 'celebrar']],
  sonrisa: [[0, 0.2], [w(3, 4), 0.8], [w(4, 0), 0.5], [w(4, 6), 1.5]] });
E.obj('rotVict', 'rotulo', { t0: w(3, 4) - 0.1, t1: w(4, 1) - 0.1, sale: 0.15, x: 120, y: -470, texto: 'PEQUEÑA Y VISIBLE', size: 30, col: AM, pop: true, caja: [-190, -18, 380, 36] });
E.obj('rotProy', 'rotulo', { t0: w(4, 1) - 0.05, t1: fin(1), x: 120, y: -470, texto: 'UN PROYECTO CORTO', size: 30, col: AM, pop: true, caja: [-190, -18, 380, 36] });
E.obj('proy', 'bloques', { t0: N[0].S - 0.1, t1: fin(1), x: 120, y: -330, n: 4, w: 360, h: 96, pop: true, sobrevive: true, r: 60,
  parte: [[w(4, 1), 0], [w(4, 2) + 0.3, 1, 'out']], hechos: [[w(4, 2) + 0.3, 0], [w(4, 6), 4, 'lin']], caja: [-180, -60, 360, 120] });
E.sfx(w(4, 2) + 0.3, 'fill');
E.obj('vis', 'relleno', { t0: w(3, 6) - 0.1, t1: fin(1), x: 120, y: -150, w: 340, h: 44, pop: true, rotulo: 'VISIBLE',
  f: [[w(3, 7), 0], [wf(3, -1) + 0.2, 0.25, 'out'], [w(4, 4), 0.25], [wf(4, -1) + 0.1, 1, 'out']], caja: [-170, -56, 340, 78] });
E.sfx(w(3, 7), 'fill'); E.sfx(w(4, 4), 'fill');
// «que se pueda enseñar»: un compañero se acerca a mirarlo
E.figura('mira1', { t0: w(4, 3) - 0.1, t1: fin(1), x: 405, talla: 290, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(4, 6), 'senalar']], sonrisa: [[0, 0.3], [w(4, 6), 1.2]] });
E.obj('ch1', 'chispas', { t0: wf(4, -1) + 0.1, t1: wf(4, -1) + 0.9, x: 120, y: -330, r0: 120, r1: 230, inspeccion: false });
E.golpe(wf(4, -1) + 0.1, 0.04); E.destello(wf(4, -1) + 0.1, 0.1);

// ---------- 2 · que se sepa ----------
// 5: La(0) segunda(1) que(2) se(3) sepa(4)
// 6: Cuéntalo(0) a(1) quien(2) decide(3) Lo(4) que(5) no(6) se(7) cuenta(8) no(9) existe(10)
E.numero(2, N[1].T, N[1].S, { desde: 'proy', hacia: 'sepa' });
E.figura('yoP2', { t0: N[1].S - 0.1, t1: fin(2), x: -360, cara: true,
  poses: [[0, 'de_pie'], [w(5, 2), 'senalar'], [w(6, 0), 'ofrecer'], [w(6, 4), 'senalar'], [w(6, 9), 'encoger'], [wf(6, -1) + 0.2, 'de_pie']],
  sonrisa: [[0, 0.3], [w(5, 4), 1], [w(6, 0), 1.3], [w(6, 6), 0.2], [w(6, 9), -0.4]] });
E.figura('jefe', { t0: w(6, 0) - 0.2, t1: fin(2), x: 400, talla: 340, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(6, 3), 'pensar'], [w(6, 4) - 0.1, 'senalar'], [w(6, 9), 'de_pie']], sonrisa: [[0, 0.2], [w(6, 3), 1]] });
E.obj('rotDecide', 'rotulo', { t0: w(6, 2) - 0.1, t1: w(6, 4) - 0.1, sale: 0.15, x: 330, y: -470, texto: 'QUIEN DECIDE', size: 28, col: GRIS, pop: true, caja: [-130, -16, 260, 32] });
E.obj('voz', 'ondas', { t0: w(5, 2) - 0.1, t1: w(6, 4) - 0.2, sale: 0.15, x: 0, y: -350, n: 9, gap: 26, pop: true,
  amp: [[0, 0.3], [w(6, 0), 1], [w(6, 3), 1], [w(6, 4), 0.2]], caja: [-125, -55, 250, 110] });
E.obj('sepa', 'relleno', { t0: N[1].S - 0.1, t1: fin(2), x: 20, y: -150, w: 340, h: 44, pop: true, sobrevive: true, r: 50, rotulo: 'QUE SE SEPA',
  f: [[w(5, 4), 0], [wf(5, -1) + 0.3, 0.35, 'out'], [w(6, 0), 0.35], [wf(6, 3) + 0.2, 1, 'out']], caja: [-170, -56, 340, 78] });
E.sfx(w(5, 4), 'fill'); E.sfx(w(6, 0), 'fill');
E.obj('chS', 'chispas', { t0: wf(6, 3) + 0.2, t1: wf(6, 3) + 1.0, x: 20, y: -150, r0: 100, r1: 200, inspeccion: false });
E.golpe(wf(6, 3) + 0.2, 0.04);
// «Lo que no se cuenta no existe»: el proyecto que nadie cuenta (gris) se apaga hasta desaparecer
E.obj('callado', 'bloques', { t0: w(6, 4), t1: fin(2), sale: 0.2, x: 20, y: -350, n: 3, w: 260, h: 80, pop: true, parte: 1, hechos: 0,
  a: [[0, 1], [w(6, 8), 1], [w(6, 10) + 0.3, 0.12, 'inout']], caja: [-130, -50, 260, 100] });
E.obj('noExiste', 'rotulo', { t0: w(6, 9) - 0.05, t1: fin(2), x: 20, y: -470, texto: 'NO EXISTE', size: 34, col: ROJO, pop: true, caja: [-110, -20, 220, 40] });
E.temblor(w(6, 10), 10, 0.35); E.sfx(w(6, 10), 'thud');

// ---------- 3 · encadena la siguiente ----------
// 7: La(0) tercera(1) encadena(2) la(3) siguiente(4)
// 8: Una(0) victoria(1) pide(2) otra(3) Dos(4) seguidas(5) ya(6) te(7) dan(8) fama(9)
E.numero(3, N[2].T, N[2].S, { desde: 'sepa', hacia: 'v1' });
E.figura('yoP3', { t0: N[2].S - 0.1, t1: TC, x: -360, cara: true,
  poses: [[0, 'de_pie'], [w(7, 2), 'senalar'], [w(8, 0), 'coger'], [w(8, 2), 'ofrecer'], [w(8, 4), 'levantar'], [w(8, 9), 'celebrar']],
  sonrisa: [[0, 0.3], [w(7, 2), 0.8], [w(8, 4), 1.2], [w(8, 9), 1.6]] });
E.obj('v1', 'moneda', { t0: N[2].S - 0.1, t1: TC, x: 0, y: -320, r: 56, n: '1', pop: true, sfx: false,
  s: [[0, 1], [w(8, 1), 1], [w(8, 1) + 0.15, 1.2, 'out'], [w(8, 1) + 0.4, 1, 'in']], caja: [-56, -56, 112, 112] });
E.obj('cadena', 'flecha', { t0: w(7, 3) - 0.1, t1: TC, de: [70, -350], hasta: [170, -350], curva: -0.35, w: 6, inspeccion: false,
  p: [[w(7, 3), 0], [w(7, 4) + 0.2, 1, 'out']] });
E.obj('v2', 'moneda', { t0: w(7, 4), t1: TC, x: 240, y: -320, r: 56, n: '2', pop: true,
  s: [[0, 1], [w(8, 3), 1], [w(8, 3) + 0.15, 1.2, 'out'], [w(8, 3) + 0.4, 1, 'in']], caja: [-56, -56, 112, 112] });
E.obj('pulsoV2', 'pulso', { t0: w(7, 4) + 0.1, t1: w(7, 4) + 0.7, x: 240, y: -320, r0: 50, r1: 130, inspeccion: false });
E.obj('cuenta', 'contador', { t0: w(8, 0) - 0.1, t1: TC, x: 120, y: -480, size: 100, miles: false, pop: true,
  v: [[w(8, 1), 0], [w(8, 1) + 0.4, 1, 'out'], [w(8, 4), 1], [w(8, 4) + 0.4, 2, 'out']], caja: [-60, -50, 120, 100] });
E.obj('fama', 'relleno', { t0: w(8, 4) - 0.15, t1: TC, x: 120, y: -150, w: 340, h: 44, pop: true, rotulo: 'FAMA',
  f: [[w(8, 4), 0], [wf(8, -1) + 0.2, 1, 'out']], caja: [-170, -56, 340, 78] });
E.sfx(w(8, 4), 'fill');
E.obj('chF', 'chispas', { t0: wf(8, -1) + 0.2, t1: wf(8, -1) + 1.0, x: 120, y: -150, r0: 100, r1: 220, inspeccion: false });
E.golpe(wf(8, -1) + 0.2, 0.05); E.destello(wf(8, -1) + 0.2, 0.12);

// ---------- cierre: resumen y envío ----------
// 9: Las(0) oportunidades(1) van(2) a(3) quien(4) ya(5) tiene(6) alguna(7)
// 10: Mándaselo(0) a(1) ese(2) compañero(3) que(4) siempre(5) se(6) queda(7) con(8) lo(9) que(10) nadie(11) quiere(12)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(10, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(9, 4), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(10, 0), capa: 'pantalla', x: 540, y: 960, items: ['Victoria', 'Que se sepa', 'Encadena'], gap: 270,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [w(9, 6)], caja: [-400, -60, 800, 200] });
E.obj('confC', 'confeti', { t0: wf(9, -1), t1: wf(9, -1) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(wf(9, -1), 0.22); E.golpe(wf(9, -1), 0.04);
E.figura('yoF', { t0: w(10, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(10, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(10, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(10, 11)], vuelo: [[wf(10, -1), 0], [wf(10, -1) + 0.5, 1, 'in']] });
