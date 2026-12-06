// L108 · El sesgo del statu quo (estilo B; reglas 15, 20, 21, 24)
// Idea visual: el muñeco sentado en su mesa mira la puerta de salida; la puerta se entreabre en «cambiar» y se cierra de
// golpe en «pereza». Dos barras dan el concepto (la opción que ya tienes se llena más «solo por ser la tuya»); el año
// 1988 rueda. Puntos: la mesa del trabajo que se apaga y la barra de PEREZA que se llena; doce bloques del año que se
// marcan y se desmarcan («ese año lo has perdido»); dos entrevistadores que pagan una pila de monedas con la que el
// muñeco habla con su jefe.
// Regla 20: «Mejor lo malo conocido.» va en bocadillo del muñeco mientras la voz dice el gancho; la voz solo narra.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 680, polvo: true, gancho: { lineas: [0], escala: 1.25 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(2, 0), gap: 70, y: 360 } });

// «La primera: // …» → T en «La», S en la primera palabra del punto
const N = [3, 5, 7].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(9, 0) - 0.1;   // resumen
const AM = '#e6ce46';
const ROJO = '#e4574f';
const GRIS = '#9a9c9b';

E.camara([
  [0, [0, -380, 1.04]], [w(0, 5), [15, -385, 1.06]], [w(0, 9), [10, -390, 1.07]], [w(1, 0), [0, -380, 1.02]], [w(1, 8), [10, -385, 1.05]],
  [w(1, 17), [-15, -390, 1.07]], [w(2, 0), [0, -380, 1.02]], [w(2, 5), [10, -385, 1.04]], [N[0].T, [10, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(4, 0), [15, -385, 1.04]], [w(4, 5), [-10, -385, 1.05]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(6, 0), [-15, -385, 1.04]], [w(6, 7), [15, -385, 1.05]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(8, 0), [-10, -385, 1.04]], [w(8, 9), [10, -385, 1.05]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// ---------- gancho ----------
// 0: Te(0) quedas(1) en(2) un(3) trabajo(4) solo(5) porque(6) cambiar(7) da(8) pereza(9)   [bocadillo «Mejor lo malo conocido.»]
// el muñeco sentado a su mesa, los papeles se le amontonan; «cambiar»: la puerta de salida se entreabre y él la mira;
// «da pereza»: la puerta se cierra de golpe y vuelve a teclear
E.obj('mesa0', 'escritorio', { t0: 0, t1: w(1, 0), sale: 0.25, x: -40, brillo: [[0, 0.3], [w(0, 4), 1, 'out'], [w(0, 7), 0.3], [w(0, 9) + 0.3, 1]], refl: true, inspeccion: false, caja: [-330, -400, 500, 400] });
E.figura('yo', { t0: 0, t1: w(1, 0), sale: 0.25, x: -320, cara: true, toca: ['mesa0'],
  poses: [[0, 'escribir'], [w(0, 1), 'sentado'], [w(0, 4), 'escribir'], [w(0, 7), { lean: -4, hf: 85, kf: 85, hb: 80, kb: 80, sf: 70, ef: 10, sb: -6, eb: 10, cab: -6, sit: 0.27 }],
    [w(0, 9), 'escribir']],
  sonrisa: [[0, -0.4], [w(0, 7), 0.8], [w(0, 9), -1.2]] });
E.obj('papeles0', 'papeles', { t0: 0, t1: w(1, 0), sale: 0.25, x: 180, y: -14, n: 5, k: [[0, 1], [w(0, 9), 5, 'lin']], caja: [-90, -100, 180, 110] });
E.obj('bocaG', 'bocadillo', { t0: 0.15, t1: w(1, 0) - 0.1, sale: 0.2, x: -10, y: -470, w: 380, h: 72, texto: 'Mejor lo malo conocido.', size: 30, pop: true,
  on: [[0.15, 0], [w(0, 1) + 0.3, 1]], caja: [-190, -36, 380, 98] });
E.obj('salida', 'puerta', { t0: 0, t1: w(1, 0), sale: 0.25, x: 385, w: 180, h: 340, refl: true,
  p: [[0, 0.1], [w(0, 7), 0.1], [w(0, 7) + 0.35, 0.75, 'out'], [w(0, 9) - 0.05, 0.75], [w(0, 9) + 0.12, 0, 'in']], caja: [-90, -340, 180, 340] });
E.obj('pulsoP', 'pulso', { t0: w(0, 7) + 0.2, t1: w(0, 7) + 0.8, x: 385, y: -170, r0: 40, r1: 140, inspeccion: false });
E.obj('pereza0', 'rotulo', { t0: w(0, 9) - 0.05, t1: w(1, 0), sale: 0.2, x: 370, y: -400, texto: 'PEREZA', size: 34, col: AM, peso: 700, pop: true, caja: [-90, -20, 180, 40] });
E.temblor(w(0, 9) + 0.12, 14, 0.45); E.golpe(w(0, 9) + 0.12, 0.05); E.sfx(w(0, 9) + 0.12, 'thud');

// 1: Se(0) llama(1) sesgo(2) del(3) statu(4) quo(5) Lo(6) midieron(7) dos(8) economistas(9) en(10) 1988(11)
//    la(12) opción(13) que(14) ya(15) tienes(16) parece(17) mejor(18) solo(19) por(20) ser(21) la(22) tuya(23)
// el nombre entra con golpe; dos economistas (grises) y el año que rueda; dos barras: la que tienes se llena más
E.figura('yo1', { t0: w(1, 0) - 0.05, t1: w(2, 0), sale: 0.25, x: -360, cara: true,
  poses: [[0, 'de_pie'], [w(1, 2), 'senalar'], [w(1, 6), 'de_pie'], [w(1, 8), 'senalar'], [w(1, 12), 'pensar'], [w(1, 15), 'coger'], [w(1, 22), 'celebrar']],
  sonrisa: [[0, 0.2], [w(1, 2), 0.6], [w(1, 12), 0.2], [w(1, 17), 1], [w(1, 22), 1.5]] });
E.obj('rotSQ', 'rotulo', { t0: w(1, 2) - 0.1, t1: w(1, 6), sale: 0.25, x: 90, y: -460, texto: 'SESGO DEL STATU QUO', size: 34, col: AM, peso: 700, pop: true, caja: [-230, -20, 460, 40] });
E.obj('chSQ', 'chispas', { t0: w(1, 5), t1: w(1, 5) + 0.8, x: 90, y: -460, r0: 120, r1: 240, inspeccion: false });
E.golpe(w(1, 5), 0.04);
[{ id: 'ec1', x: 230 }, { id: 'ec2', x: 380 }].forEach((q, i) => E.figura(q.id, { t0: w(1, 8) + i * 0.12, t1: w(1, 12), sale: 0.25, x: q.x, talla: 320, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(1, 10) + i * 0.1, i ? 'escribir' : 'senalar'], [w(1, 11) + 0.4, 'ofrecer']], sonrisa: 0.6 }));
E.obj('anio', 'contador', { t0: w(1, 6), t1: w(1, 12), sale: 0.2, x: 60, y: -450, size: 110, miles: false, pop: true,
  v: [[w(1, 7), 0], [w(1, 11) + 0.45, 1988, 'out']], barrido: [w(1, 11) + 0.5], caja: [-150, -55, 300, 110] });
E.obj('chAnio', 'chispas', { t0: w(1, 11) + 0.45, t1: w(1, 11) + 1.25, x: 60, y: -450, r0: 140, r1: 240, inspeccion: false });
E.golpe(w(1, 11) + 0.45, 0.04);
E.obj('opA', 'relleno', { t0: w(1, 12) + 0.15, t1: w(2, 0), sale: 0.25, x: 110, y: -440, w: 380, h: 44, pop: true,
  rotulo: [[0, 'LA QUE YA TIENES'], [w(1, 22), 'LA TUYA']], f: [[w(1, 16), 0], [w(1, 18) + 0.4, 0.92, 'out']], caja: [-190, -56, 380, 78] });
E.obj('opB', 'relleno', { t0: w(1, 13) + 0.15, t1: w(2, 0), sale: 0.25, x: 110, y: -300, w: 380, h: 44, pop: true,
  rotulo: 'OTRA OPCIÓN', f: [[w(1, 16), 0], [w(1, 18) + 0.4, 0.5, 'out']], caja: [-190, -56, 380, 78] });
E.sfx(w(1, 16), 'fill');
E.obj('chTuya', 'chispas', { t0: w(1, 22), t1: w(1, 22) + 0.8, x: 110, y: -440, r0: 120, r1: 230, inspeccion: false });
E.destello(w(1, 22), 0.1);

// 2: Tres(0) preguntas(1) para(2) hacerte(3) cada(4) año(5)
// tres monedas con «?»; «cada año»: se dibuja un arco a su alrededor
E.figura('yo2', { t0: w(2, 0) - 0.05, t1: fin(0), x: -360, cara: true,
  poses: [[0, 'de_pie'], [w(2, 0), 'senalar'], [w(2, 3), 'pensar'], [w(2, 5), 'senalar']], sonrisa: [[0, 0.3], [w(2, 3), 0.1], [w(2, 5), 0.8]] });
[0, 1, 2].forEach(i => { const a = w(2, 0) + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: -10 + i * 130, y: -400, r: 44, n: '?', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(2, -1), 1], [wf(2, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(2, -1), 1], [wf(2, -1) + 0.3, 0.4]], caja: [-44, -44, 88, 88] }); });
E.obj('cadaAnio', 'rotulo', { t0: w(2, 4) - 0.05, t1: N[0].T, sale: 0.2, x: 120, y: -270, texto: 'CADA AÑO', size: 30, col: GRIS, pop: true, caja: [-100, -18, 200, 36] });
E.obj('ciclo', 'arcoAbierto', { t0: w(2, 4), t1: N[0].T, sale: 0.2, x: 120, y: -270, r: 120, w: 5, p: [[w(2, 4), 0], [wf(2, -1), 0.92, 'out']], inspeccion: false });
E.destello(wf(2, -1), 0.12);

// ---------- 1 · ¿volvería a elegir este trabajo hoy? ----------
// 3: La(0) primera(1) volvería(2) a(3) elegir(4) este(5) trabajo(6) hoy(7)
// 4: Si(0) no(1) te(2) quedas(3) por(4) pereza(5)
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'pereza' });
E.figura('yoP1', { t0: N[0].S - 0.1, t1: fin(1), x: -360, cara: true,
  poses: [[0, 'de_pie'], [w(3, 2), 'pensar'], [w(3, 4), 'senalar'], [w(3, 7), 'ofrecer'], [w(4, 0), 'encoger'], [w(4, 3), 'triste'], [w(4, 5), 'manos_cabeza']],
  sonrisa: [[0, 0.2], [w(3, 2), 0], [w(3, 4), 0.6], [w(4, 0), -0.4], [w(4, 3), -1], [w(4, 5), -1.4]] });
E.obj('mesa1', 'escritorio', { t0: N[0].S - 0.1, t1: fin(1), x: 250, silla: false, brillo: [[0, 0], [w(3, 6), 0], [w(3, 6) + 0.3, 1, 'out'], [w(4, 0), 1], [w(4, 1) + 0.2, 0.1]], refl: true, inspeccion: false, caja: [-150, -400, 320, 400] });
E.obj('hoy', 'rotulo', { t0: w(3, 7) - 0.05, t1: w(4, 0), sale: 0.15, x: 320, y: -460, texto: 'HOY', size: 34, col: AM, peso: 700, pop: true, caja: [-50, -20, 100, 40] });
E.obj('no1', 'rotulo', { t0: w(4, 1) - 0.05, t1: fin(1), x: 320, y: -460, texto: 'NO', size: 40, col: ROJO, peso: 700, pop: true, caja: [-45, -22, 90, 44] });
E.temblor(w(4, 1), 10, 0.35); E.sfx(w(4, 1), 'thud');
E.obj('pereza', 'relleno', { t0: N[0].S - 0.1, t1: fin(1), x: -10, y: -440, w: 260, h: 44, pop: true, sobrevive: true, r: 50,
  rotulo: [[0, ''], [w(4, 3), 'PEREZA']], f: [[w(4, 2), 0], [w(4, 5) + 0.35, 0.95, 'out']], caja: [-130, -56, 260, 78] });
E.sfx(w(4, 2), 'fill');
E.obj('papeles1', 'papeles', { t0: w(4, 2), t1: fin(1), x: 200, y: -240, n: 5, k: [[w(4, 2), 0], [wf(4, -1), 5, 'lin']], caja: [-90, -100, 180, 110] });
E.obj('ch1', 'chispas', { t0: w(4, 5) + 0.35, t1: w(4, 5) + 1.1, x: -10, y: -440, r0: 100, r1: 200, inspeccion: false });
E.golpe(w(4, 5) + 0.35, 0.04);

// ---------- 2 · ¿qué he aprendido este año? ----------
// 5: La(0) segunda(1) qué(2) he(3) aprendido(4) este(5) año(6)
// 6: Si(0) no(1) has(2) aprendido(3) nada(4) ese(5) año(6) lo(7) has(8) perdido(9)
E.numero(2, N[1].T, N[1].S, { desde: 'pereza', hacia: 'meses' });
E.figura('yoP2', { t0: N[1].S - 0.1, t1: fin(2), x: -340, cara: true,
  poses: [[0, 'de_pie'], [w(5, 2), 'pensar'], [w(5, 4), 'senalar'], [w(5, 6), 'celebrar'], [w(6, 0), 'pensar'], [w(6, 4), 'encoger'], [w(6, 9), 'manos_cabeza']],
  sonrisa: [[0, 0.2], [w(5, 4), 0.8], [w(5, 6), 1.4], [w(6, 0), 0.2], [w(6, 4), -0.6], [w(6, 9), -1.5]] });
E.obj('meses', 'bloques', { t0: N[1].S - 0.1, t1: fin(2), x: 90, y: -300, n: 12, w: 560, h: 90, parte: [[w(5, 2), 0], [w(5, 4), 1, 'out']], pop: true, sobrevive: true, r: 60,
  hechos: [[w(5, 4), 0], [wf(5, -1) + 0.3, 12, 'lin'], [w(6, 2), 12], [w(6, 4) + 0.3, 0, 'inout']],
  luz: [[0, 1], [w(6, 8), 1], [w(6, 9) + 0.3, 0.45]], caja: [-280, -60, 560, 120] });
E.sfx(w(5, 4), 'fill');
E.obj('esteAnio', 'rotulo', { t0: w(5, 5) - 0.05, t1: w(6, 4), sale: 0.15, x: 90, y: -440, texto: 'ESTE AÑO', size: 32, col: AM, peso: 700, pop: true, caja: [-100, -18, 200, 36] });
E.obj('ch2', 'chispas', { t0: wf(5, -1) + 0.3, t1: wf(5, -1) + 1.1, x: 90, y: -300, r0: 160, r1: 300, inspeccion: false });
E.golpe(wf(5, -1) + 0.3, 0.04);
E.obj('nada', 'rotulo', { t0: w(6, 4) - 0.05, t1: w(6, 9) - 0.05, sale: 0.1, x: 90, y: -440, texto: 'NADA', size: 32, col: GRIS, peso: 700, pop: true, caja: [-70, -18, 140, 36] });
E.obj('perdido', 'rotulo', { t0: w(6, 9) - 0.05, t1: fin(2), x: 90, y: -440, texto: 'PERDIDO', size: 36, col: ROJO, peso: 700, pop: true, caja: [-100, -20, 200, 40] });
E.temblor(w(6, 9), 14, 0.45); E.golpe(w(6, 9), 0.05); E.sfx(w(6, 9), 'thud');

// ---------- 3 · ¿cuánto me pagarían fuera? ----------
// 7: La(0) tercera(1) cuánto(2) me(3) pagarían(4) fuera(5)
// 8: Haz(0) dos(1) entrevistas(2) y(3) entérate(4) de(5) cuánto(6) te(7) ofrecen(8) Con(9) esa(10) cifra(11) hablas(12) con(13) tu(14) jefe(15) de(16) otra(17) manera(18)
E.numero(3, N[2].T, N[2].S, { desde: 'meses', hacia: 'eur' });
E.figura('yoP3', { t0: N[2].S - 0.1, t1: TC, x: -360, cara: true,
  poses: [[0, 'de_pie'], [w(7, 2), 'pensar'], [w(7, 5), 'senalar'], [w(8, 0), 'de_pie'], [w(8, 2), 'senalar'], [w(8, 6), 'coger'], [w(8, 9), 'levantar'], [w(8, 12), 'ofrecer'], [w(8, 17), 'celebrar']],
  sonrisa: [[0, 0.2], [w(7, 5), 0.6], [w(8, 6), 1], [w(8, 12), 1.2], [w(8, 17), 1.6]] });
E.obj('eur', 'moneda', { t0: N[2].S - 0.1, t1: w(8, 9), sale: 0.2, x: 0, y: -430, r: 46, n: '€', pop: true, sfx: false, caja: [-46, -46, 92, 92] });
E.obj('salida3', 'puerta', { t0: N[2].S, t1: w(8, 1), sale: 0.2, x: 320, w: 180, h: 340, pop: true, refl: true, p: [[w(7, 4), 0], [w(7, 5) + 0.35, 0.8, 'out']], caja: [-90, -340, 180, 340] });
E.obj('fuera', 'rotulo', { t0: w(7, 5) - 0.05, t1: w(8, 1), sale: 0.15, x: 320, y: -400, texto: 'FUERA', size: 30, col: GRIS, pop: true, caja: [-75, -18, 150, 36] });
E.obj('pulsoF', 'pulso', { t0: w(7, 5) + 0.3, t1: w(7, 5) + 0.9, x: 320, y: -170, r0: 40, r1: 140, inspeccion: false });
// «Haz dos entrevistas»: dos entrevistadores; «cuánto te ofrecen»: sus monedas vuelan a la pila del muñeco
E.obj('dos', 'contador', { t0: w(8, 0), t1: w(8, 9), sale: 0.2, x: 330, y: -460, size: 64, miles: false, pop: true, suf: ' ENTREVISTAS',
  v: [[w(8, 0), 0], [w(8, 1) + 0.3, 2, 'out']], caja: [-160, -32, 320, 64] });
[{ id: 'ent1', x: 250 }, { id: 'ent2', x: 400 }].forEach((q, i) => E.figura(q.id, { t0: w(8, 1) + i * 0.15, t1: w(8, 10), sale: 0.25, x: q.x, talla: 300, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(8, 6) + i * 0.1, 'ofrecer']], sonrisa: 0.8 }));
E.obj('pila3', 'pila', { t0: w(8, 4), t1: TC, x: -150, n: 6, w: 140, hh: 24, pop: true, oy: -70,
  k: [[w(8, 6), 0], [w(8, 8) + 0.5, 6, 'out']], barrido: [w(8, 8) + 0.5, w(8, 17)], caja: [-70, -140, 140, 140], refl: true });
E.sfx(w(8, 6), 'fill');
for (let i = 0; i < 6; i++) { const a = w(8, 6) + i * 0.13; const x0 = i % 2 ? 400 : 250;
  E.obj('mv' + i, 'moneda', { t0: a, t1: a + 0.6, entra: 0.06, sale: 0.12, r: 20, n: '', libre: true, estela: 5, sfx: false, inspeccion: false,
    x: [[a, x0], [a + 0.5, -150, 'inout']], y: [[a, -200], [a + 0.25, -330], [a + 0.5, -110, 'in']] }); }
E.obj('chPila', 'chispas', { t0: w(8, 8) + 0.5, t1: w(8, 8) + 1.3, x: -150, y: -90, r0: 80, r1: 180, inspeccion: false });
// «Con esa cifra, hablas con tu jefe de otra manera»: entra el jefe; el muñeco le enseña la pila
E.figura('jefe3', { t0: w(8, 13), t1: TC, x: 340, talla: 380, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(8, 15), 'pensar'], [w(8, 17), 'ofrecer']], sonrisa: [[0, -0.2], [w(8, 17), 1]] });
E.obj('tuJefe', 'rotulo', { t0: w(8, 14), t1: TC, x: 340, y: -460, texto: 'TU JEFE', size: 30, col: GRIS, pop: true, caja: [-80, -18, 160, 36] });
E.obj('bocaJ', 'bocadillo', { t0: w(8, 12), t1: TC - 0.05, sale: 0.2, x: -60, y: -440, w: 130, h: 64, on: [[w(8, 12), 0], [w(8, 17), 1]], pop: true, caja: [-65, -32, 130, 90] });
E.golpe(w(8, 17), 0.04); E.destello(w(8, 17), 0.1);

// ---------- cierre: resumen y envío ----------
// 9: Quedarte(0) también(1) es(2) una(3) decisión(4)
// 10: Mándaselo(0) a(1) ese(2) amigo(3) que(4) lleva(5) años(6) diciendo(7) que(8) se(9) va(10) a(11) ir(12)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(10, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(9, 4), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(10, 0), capa: 'pantalla', x: 540, y: 960, items: ['Elegirlo hoy', 'Lo aprendido', 'Lo que pagan'], gap: 270,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [w(9, 4)], caja: [-400, -60, 800, 200] });
E.obj('confC', 'confeti', { t0: wf(9, -1), t1: wf(9, -1) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(wf(9, -1), 0.22); E.golpe(wf(9, -1), 0.04);
E.figura('yoF', { t0: w(10, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(10, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(10, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(10, 12)], vuelo: [[wf(10, -1), 0], [wf(10, -1) + 0.5, 1, 'in']] });
