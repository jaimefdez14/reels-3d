// L80 · La manzana podrida (estilo B; reglas 15, 20, 21, 24)
// Idea visual: un equipo de muñecos grises con el amarillo; uno de ellos lleva encima una maraña roja (lo negativo) y la
// barra del equipo se hunde. Cada regla quita fuerza a la maraña: la charla en privado tras una puerta, la reunión que
// abre y cierra el muñeco amarillo, y la persona que se va por otra puerta mientras la barra del grupo vuelve a llenarse.
// Contador que rueda: el año 2006 y el % (30 → 40). Algo que se rellena por punto: la charla, la barra de la reunión,
// la barra del grupo. Regla 20: «Esto no va a funcionar.» va en bocadillo de la persona negativa; la voz solo narra.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.25 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(2, 0), gap: 70, y: 360 } });

const N = [3, 5, 7].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(9, 0) - 0.1;   // resumen
const ROJO = '#e4574f';
const GRIS = '#9a9c9b';
const AM = '#e6ce46';

E.camara([
  [0, [0, -380, 1.04]], [w(0, 5), [10, -385, 1.06]], [wf(0, -1), [-15, -390, 1.07]], [w(1, 0), [0, -380, 1.02]], [w(1, 9), [0, -385, 1.04]],
  [w(1, 20), [15, -390, 1.06]], [w(2, 0), [0, -380, 1.02]], [w(2, 5), [10, -385, 1.04]], [N[0].T, [10, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(4, 0), [15, -385, 1.04]], [w(4, 8), [-10, -385, 1.05]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(6, 0), [-15, -385, 1.04]], [w(6, 7), [15, -385, 1.05]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(8, 0), [-10, -385, 1.04]], [w(8, 6), [10, -385, 1.05]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// ---------- gancho ----------
// 0: Una(0) sola(1) persona(2) negativa(3) puede(4) hundir(5) a(6) todo(7) un(8) equipo(9)   [bocadillo «Esto no va a funcionar.»]
// el equipo trabaja con la barra llena; la persona negativa suelta su frase, la maraña roja crece y en «hundir» la barra se desploma
E.figura('yo', { t0: 0, t1: w(1, 0), sale: 0.25, x: -360, talla: 300, cara: true,
  poses: [[0, 'coger'], [w(0, 2), 'de_pie'], [w(0, 3), 'encoger'], [w(0, 5), 'manos_cabeza'], [w(0, 9), 'triste']],
  sonrisa: [[0, 1], [w(0, 2), 0.6], [w(0, 3), -0.3], [w(0, 5), -1.4]] });
[{ id: 'c1', x: -190 }, { id: 'c2', x: -30 }].forEach((q, i) => E.figura(q.id, { t0: 0, t1: w(1, 0), sale: 0.25, x: q.x, talla: 270, color: 'gris',
  poses: [[0, 'coger'], [w(0, 5) + i * 0.1, i ? 'manos_cabeza' : 'encoger'], [w(0, 8), 'triste']] }));
E.figura('neg', { t0: 0, t1: w(1, 0), sale: 0.25, x: 330, talla: 290, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [0.3, 'senalar'], [w(0, 4), 'apartarse'], [w(0, 7), 'senalar']], sonrisa: -1.3 });
E.obj('marNeg', 'maraña', { t0: 0, t1: w(1, 0), sale: 0.25, x: 330, y: -350, r: 40, col: ROJO,
  p: [[0, 0.35], [w(0, 5), 1, 'out']], rot: [[0, 0], [w(1, 0), 1.2, 'lin']], caja: [-55, -32, 110, 64] });
E.obj('bocaN', 'bocadillo', { t0: 0.15, t1: wf(0, -1) + 0.2, sale: 0.2, x: 250, y: -470, w: 360, h: 72, texto: 'Esto no va a funcionar.', size: 28, pop: true,
  on: [[0.15, 0], [0.5, 1]], caja: [-180, -36, 360, 98] });
E.obj('equipo0', 'relleno', { t0: 0, t1: w(1, 0), sale: 0.2, x: -210, y: -470, w: 280, h: 40, rotulo: 'EL EQUIPO',
  f: [[0, 0.92], [w(0, 4), 0.85], [w(0, 5) + 0.35, 0.22, 'inout']], caja: [-140, -54, 280, 74] });
// los compañeros se contagian: marañas grises que aparecen en «todo un equipo»
[{ x: -190, a: w(0, 7) }, { x: -30, a: w(0, 8) }].forEach((q, i) => E.obj('marC0_' + i, 'maraña', { t0: q.a, t1: w(1, 0), sale: 0.2, x: q.x, y: -330, r: 30,
  p: [[q.a, 0], [q.a + 0.4, 1, 'out']], rot: [[q.a, 0], [w(1, 0), 0.6, 'lin']], caja: [-40, -24, 80, 48] }));
E.temblor(w(0, 5), 14, 0.45); E.golpe(w(0, 5), 0.05); E.sfx(w(0, 5), 'thud');
E.obj('pulsoH', 'pulso', { t0: w(0, 5), t1: w(0, 5) + 0.7, x: 330, y: -350, r0: 40, r1: 150, inspeccion: false });

// 1: Se(0) llama(1) efecto(2) manzana(3) podrida(4) En(5) un(6) experimento(7) de(8) 2006(9) un(10) solo(11) miembro(12) negativo(13)
//    bajó(14) el(15) rendimiento(16) del(17) grupo(18) entre(19) un(20) 30(21) y(22) un(23) 40(24) %(25)
E.figura('yo1', { t0: w(1, 0) + 0.05, t1: w(2, 0) + 0.05, sale: 0.2, x: -370, talla: 310, cara: true,
  poses: [[0, 'de_pie'], [w(1, 1), 'senalar'], [w(1, 5), 'pensar'], [w(1, 10), 'senalar'], [w(1, 14), 'encoger'], [w(1, 21), 'manos_cabeza']],
  sonrisa: [[0, 0.3], [w(1, 1), 0.8], [w(1, 14), -0.4], [w(1, 21), -1.3]] });
E.obj('rotMP', 'rotulo', { t0: w(1, 2) - 0.1, t1: w(1, 5) + 0.3, sale: 0.25, x: 110, y: -480, texto: 'EFECTO MANZANA PODRIDA', size: 32, col: AM, peso: 700, pop: true, caja: [-260, -20, 520, 40] });
E.obj('chMP', 'chispas', { t0: w(1, 4), t1: w(1, 4) + 0.8, x: 110, y: -480, r0: 120, r1: 240, inspeccion: false });
E.golpe(w(1, 4), 0.04);
// una manzana amarilla con una mancha roja que se extiende (bola + maraña roja)
E.obj('manzana', 'bola', { t0: w(1, 0) + 0.1, t1: w(1, 9), sale: 0.2, x: 110, y: -300, r: 80, pop: true, luz: [[0, 1], [w(1, 4), 1], [w(1, 5) + 0.4, 0.55]], caja: [-80, -80, 160, 160] });
E.obj('mancha', 'maraña', { t0: w(1, 3), t1: w(1, 9), sale: 0.2, x: 240, y: -360, r: 30, col: ROJO,
  p: [[w(1, 3), 0], [w(1, 5) + 0.3, 1, 'out']], rot: [[w(1, 3), 0], [w(1, 9), 0.8, 'lin']], caja: [-40, -24, 80, 48] });
E.obj('anio', 'contador', { t0: w(1, 6), t1: w(1, 10) + 0.1, sale: 0.2, x: 110, y: -480, size: 90, miles: false, pop: true,
  v: [[w(1, 7), 0], [w(1, 9) + 0.45, 2006, 'out']], barrido: [w(1, 9) + 0.5], caja: [-130, -50, 260, 100] });
E.obj('chAnio', 'chispas', { t0: w(1, 9) + 0.45, t1: w(1, 9) + 1.2, x: 110, y: -480, r0: 120, r1: 220, inspeccion: false });
// el grupo: tres grises y el negativo con su maraña roja
[{ id: 'g1', x: 0 }, { id: 'g2', x: 130 }].forEach((q, i) => E.figura(q.id, { t0: w(1, 9) + i * 0.1, t1: w(2, 0) + 0.05, sale: 0.2, x: q.x, talla: 240, color: 'gris',
  poses: [[0, 'de_pie'], [w(1, 14) + i * 0.1, 'encoger'], [w(1, 21) + i * 0.1, 'triste']] }));
E.figura('neg1', { t0: w(1, 10) + 0.1, t1: w(2, 0) + 0.05, sale: 0.2, x: 330, talla: 260, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(1, 13), 'senalar']], sonrisa: -1.3 });
E.obj('marNeg1', 'maraña', { t0: w(1, 11), t1: w(2, 0) + 0.05, sale: 0.2, x: 330, y: -310, r: 36, col: ROJO,
  p: [[w(1, 11), 0], [w(1, 13) + 0.3, 1, 'out']], rot: [[w(1, 11), 0], [w(2, 0), 1, 'lin']], caja: [-50, -28, 100, 56] });
E.obj('pulsoN1', 'pulso', { t0: w(1, 13), t1: w(1, 13) + 0.6, x: 330, y: -310, r0: 30, r1: 110, inspeccion: false });
E.obj('rendG', 'relleno', { t0: w(1, 10) + 0.05, t1: w(2, 0) + 0.05, sale: 0.2, x: 110, y: -470, w: 360, h: 40, pop: true, rotulo: 'RENDIMIENTO DEL GRUPO',
  f: [[w(1, 11), 0.95], [w(1, 14), 0.95], [w(1, 18), 0.7, 'inout'], [w(1, 21), 0.7], [w(1, 24) + 0.4, 0.6, 'inout']], caja: [-180, -54, 360, 74] });
E.obj('pct', 'contador', { t0: w(1, 19) - 0.1, t1: w(2, 0) + 0.05, sale: 0.2, x: 110, y: -370, size: 70, miles: false, suf: ' %', pop: true, col: ROJO,
  v: [[w(1, 20), 0], [w(1, 21) + 0.35, 30, 'out'], [w(1, 24) - 0.05, 30], [w(1, 24) + 0.35, 40, 'out']], caja: [-110, -40, 220, 80] });
E.temblor(w(1, 24) + 0.35, 12, 0.4); E.golpe(w(1, 24) + 0.35, 0.04); E.sfx(w(1, 24) + 0.35, 'thud');

// 2: Tres(0) reglas(1) para(2) que(3) no(4) contagie(5) al(6) resto(7)
E.figura('yo2', { t0: w(2, 0) - 0.05, t1: fin(0), x: -370, talla: 310, cara: true,
  poses: [[0, 'de_pie'], [w(2, 0), 'senalar'], [w(2, 4), 'apartarse'], [wf(2, -1), 'ofrecer']],
  sonrisa: [[0, 0], [w(2, 0), 0.6], [w(2, 4), -0.2], [wf(2, -1), 0.8]] });
[{ id: 'r1', x: -120 }, { id: 'r2', x: 20 }].forEach((q, i) => E.figura(q.id, { t0: w(2, 0) + i * 0.08, t1: N[0].T, sale: 0.2, x: q.x, talla: 240, color: 'gris',
  poses: [[0, 'de_pie'], [w(2, 5) + i * 0.15, 'encoger']] }));
E.figura('neg2', { t0: w(2, 0), t1: N[0].T, sale: 0.2, x: 330, talla: 260, color: 'gris', dir: -1, cara: true, poses: [[0, 'senalar']], sonrisa: -1.3 });
E.obj('marNeg2', 'maraña', { t0: w(2, 0), t1: N[0].T, sale: 0.2, x: 330, y: -310, r: 36, col: ROJO, p: 1, rot: [[w(2, 0), 0], [N[0].T, 0.8, 'lin']], caja: [-50, -28, 100, 56] });
// «contagie al resto»: la maraña salta a los compañeros, gris
[{ x: -120, a: w(2, 5) }, { x: 20, a: w(2, 6) }].forEach((q, i) => E.obj('marR_' + i, 'maraña', { t0: q.a, t1: N[0].T, sale: 0.2, x: q.x, y: -290, r: 28,
  p: [[q.a, 0], [q.a + 0.35, 1, 'out']], rot: [[q.a, 0], [N[0].T, 0.6, 'lin']], caja: [-38, -22, 76, 44] }));
[0, 1, 2].forEach(i => { const a = w(2, 0) + 0.1 + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: -10 + i * 110, y: -470, r: 34, n: String(i + 1), pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(2, -1), 1], [wf(2, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(2, -1), 1], [wf(2, -1) + 0.3, 0.4]], caja: [-34, -34, 68, 68] }); });
E.destello(wf(2, -1), 0.12);

// ---------- 1 · no lo dejes pasar ----------
// 3: La(0) primera(1) no(2) lo(3) dejes(4) pasar(5)
// 4: Habla(0) con(1) esa(2) persona(3) en(4) privado(5) en(6) cuanto(7) lo(8) notes(9) no(10) al(11) cabo(12) de(13) un(14) año(15)
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'charla' });
E.figura('yoP1', { t0: N[0].S - 0.1, t1: fin(1), x: [[0, -360], [w(4, 0), -360], [w(4, 3), -130, 'inout']], talla: 310, cara: true,
  poses: [[0, 'de_pie'], [w(3, 2), 'senalar'], [w(3, 4), 'ofrecer'], [w(4, 0), 'andar'], [w(4, 3), 'ofrecer'], [w(4, 7), 'senalar'], [w(4, 10), 'encoger'], [wf(4, -1), 'celebrar']],
  sonrisa: [[0, 0.2], [w(3, 2), 0.6], [w(4, 3), 0.8], [w(4, 10), -0.2], [wf(4, -1), 1.4]] });
E.figura('negP1', { t0: N[0].S - 0.1, t1: fin(1), x: 110, talla: 280, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'senalar'], [w(3, 4), 'encoger'], [w(4, 5), 'de_pie'], [wf(4, -1), 'ofrecer']], sonrisa: [[0, -1.3], [w(4, 5), -0.4], [wf(4, -1), 0.6]] });
E.obj('marP1', 'maraña', { t0: N[0].S - 0.1, t1: fin(1), x: 110, y: -340, r: 38, col: ROJO,
  p: [[0, 1], [w(4, 4), 1], [wf(4, -1), 0.25, 'inout']], rot: [[0, 0], [fin(1), 1.2, 'lin']], caja: [-52, -30, 104, 60] });
// «no lo dejes pasar»: el muñeco le corta el paso con la mano; temblor
E.temblor(w(3, 4), 10, 0.35); E.sfx(w(3, 4), 'thud');
// «en privado»: la puerta de la sala se cierra detrás
E.obj('puerta1', 'puerta', { t0: w(3, 5), t1: fin(1), x: 370, w: 170, h: 300, pop: true, refl: true, p: [[w(4, 2), 0.6], [w(4, 5) + 0.2, 0, 'inout']], caja: [-85, -300, 170, 300] });
E.sfx(w(4, 5) + 0.2, 'thud');
E.obj('charla', 'relleno', { t0: N[0].S - 0.1, t1: fin(1), x: 160, y: -470, w: 280, h: 40, pop: true, sobrevive: true, r: 50, rotulo: 'EN PRIVADO',
  f: [[w(4, 0), 0], [w(4, 5) + 0.3, 1, 'out']], caja: [-140, -54, 280, 74] });
E.sfx(w(4, 0), 'fill');
E.obj('chCh', 'chispas', { t0: w(4, 5) + 0.3, t1: w(4, 5) + 1.0, x: 160, y: -470, r0: 100, r1: 200, inspeccion: false });
E.obj('bocaP1', 'bocadillo', { t0: w(4, 3), t1: w(4, 10) - 0.3, sale: 0.2, x: -60, y: -400, w: 130, h: 64, on: 1, pop: true, caja: [-65, -32, 130, 90] });
// «en cuanto lo notes»: se enciende el primer día; «no al cabo de un año», en rojo
E.obj('semana', 'dias', { t0: w(4, 6) - 0.1, t1: wf(4, -1) + 0.3, sale: 0.2, x: -190, y: -500, letras: ['L', 'M', 'X', 'J', 'V'], gap: 70, pop: true,
  luz: [[w(4, 7), -1], [w(4, 9), 0, 'out']], caja: [-175, -32, 350, 64] });
E.obj('pulsoD', 'pulso', { t0: w(4, 9), t1: w(4, 9) + 0.6, x: -330, y: -500, r0: 30, r1: 90, inspeccion: false });
E.obj('anioR', 'rotulo', { t0: w(4, 10) - 0.05, t1: fin(1), sale: 0.2, x: -190, y: -420, texto: 'NO AL CABO DE UN AÑO', size: 24, col: ROJO, pop: true, caja: [-170, -14, 340, 28] });
E.golpe(wf(4, -1), 0.04); E.destello(wf(4, -1), 0.1);

// ---------- 2 · que no marque el tono ----------
// 5: La(0) segunda(1) que(2) no(3) sea(4) esa(5) persona(6) quien(7) marque(8) el(9) tono(10)
// 6: En(0) las(1) reuniones(2) habla(3) tú(4) el(5) primero(6) y(7) el(8) último(9)
E.numero(2, N[1].T, N[1].S, { desde: 'charla', hacia: 'tono' });
E.figura('yoP2', { t0: N[1].S - 0.1, t1: fin(2), x: -370, talla: 310, cara: true,
  poses: [[0, 'de_pie'], [w(5, 2), 'apartarse'], [w(5, 7), 'senalar'], [w(6, 0), 'de_pie'], [w(6, 3), 'ofrecer'], [w(6, 6), 'senalar'], [w(6, 7), 'de_pie'], [w(6, 9), 'celebrar']],
  sonrisa: [[0, 0.2], [w(5, 7), 0.8], [w(6, 3), 1], [w(6, 9), 1.5]] });
E.obj('ondYo', 'ondas', { t0: w(5, 7) - 0.1, t1: fin(2), sale: 0.2, x: -370, y: -400, n: 7, gap: 22, amp: [[0, 0.1], [w(5, 8), 1, 'out'], [w(6, 0), 0.2], [w(6, 5), 1, 'out'], [w(6, 7), 0.2], [w(6, 8), 1, 'out']],
  caja: [-80, -50, 160, 100] });
[{ id: 'm1', x: -110 }, { id: 'm2', x: 30 }].forEach((q, i) => E.figura(q.id, { t0: N[1].S + i * 0.1, t1: fin(2), x: q.x, talla: 240, color: 'gris',
  poses: [[0, 'de_pie'], [w(5, 8) + i * 0.1, 'encoger'], [w(6, 6) + i * 0.1, 'de_pie'], [w(6, 9) + i * 0.1, 'celebrar']] }));
E.figura('negP2', { t0: N[1].S, t1: fin(2), x: 340, talla: 260, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'senalar'], [w(5, 3), 'encoger'], [w(6, 6), 'triste']], sonrisa: [[0, -1.3], [w(6, 9), -0.3]] });
E.obj('marP2', 'maraña', { t0: N[1].S, t1: fin(2), x: 340, y: -320, r: 34, col: ROJO,
  p: [[0, 0.8], [w(5, 6), 0.8], [w(5, 10) + 0.3, 0.3, 'inout']], rot: [[0, 0], [fin(2), 1, 'lin']], caja: [-48, -26, 96, 52] });
E.temblor(w(5, 3), 10, 0.3);
E.obj('tono', 'relleno', { t0: N[1].S - 0.1, t1: w(6, 0) + 0.2, sale: 0.2, x: 110, y: -470, w: 320, h: 40, pop: true, rotulo: 'EL TONO',
  f: [[w(5, 7), 0], [wf(5, -1) + 0.3, 1, 'out']], caja: [-160, -54, 320, 74] });
E.sfx(w(5, 7), 'fill');
E.obj('chT', 'chispas', { t0: wf(5, -1) + 0.3, t1: wf(5, -1) + 1.0, x: 110, y: -470, r0: 100, r1: 200, inspeccion: false });
// «En las reuniones»: la barra de la reunión se rellena; el muñeco ocupa el primer y el último turno
E.obj('reunion', 'barra', { t0: w(6, 0) + 0.1, t1: fin(2), x: 110, y: -470, w: 400, h: 40, pop: true, sobrevive: true, r: 50,
  f: [[w(6, 1), 0], [wf(6, -1) + 0.2, 1, 'lin']], marcas: [[0.08, 'EL PRIMERO'], [0.92, 'EL ÚLTIMO']], caja: [-210, -20, 420, 86] });
E.sfx(w(6, 1), 'fill');
E.obj('rotReu', 'rotulo', { t0: w(6, 1), t1: fin(2), x: 110, y: -530, texto: 'LA REUNIÓN', size: 26, col: GRIS, pop: true, caja: [-90, -15, 180, 30] });
E.obj('chR1', 'chispas', { t0: w(6, 6), t1: w(6, 6) + 0.7, x: -70, y: -470, r0: 40, r1: 110, inspeccion: false });
E.obj('chR2', 'chispas', { t0: wf(6, -1) + 0.2, t1: wf(6, -1) + 0.9, x: 290, y: -470, r0: 40, r1: 110, inspeccion: false });
E.golpe(wf(6, -1) + 0.2, 0.04);

// ---------- 3 · si no cambia, sepáralo ----------
// 7: La(0) tercera(1) si(2) no(3) cambia(4) sepáralo(5)
// 8: Otro(0) proyecto(1) u(2) otro(3) equipo(4) El(5) resto(6) no(7) tiene(8) por(9) qué(10) pagarlo(11)
E.numero(3, N[2].T, N[2].S, { desde: 'reunion', hacia: 'rend3' });
E.figura('yoP3', { t0: N[2].S - 0.1, t1: TC, x: -370, talla: 310, cara: true,
  poses: [[0, 'de_pie'], [w(7, 2), 'pensar'], [w(7, 5), 'senalar'], [w(8, 0), 'ofrecer'], [w(8, 5), 'de_pie'], [wf(8, -1) + 0.1, 'celebrar']],
  sonrisa: [[0, 0], [w(7, 4), -0.3], [w(7, 5), 0.6], [wf(8, -1) + 0.1, 1.5]] });
[{ id: 's1', x: -170 }, { id: 's2', x: -40 }].forEach((q, i) => E.figura(q.id, { t0: N[2].S + i * 0.1, t1: TC, x: q.x, talla: 240, color: 'gris',
  poses: [[0, 'encoger'], [w(8, 6) + i * 0.1, 'de_pie'], [wf(8, -1) + 0.1 + i * 0.1, 'celebrar']] }));
[{ x: -170 }, { x: -40 }].forEach((q, i) => E.obj('marS_' + i, 'maraña', { t0: N[2].S, t1: TC, x: q.x, y: -290, r: 28,
  p: [[0, 1], [w(8, 6), 1], [w(8, 9) + i * 0.15, 0, 'inout']], rot: [[0, 0], [TC, 0.8, 'lin']], caja: [-38, -22, 76, 44] }));
// «sepáralo»: la persona negativa se va hacia la puerta de otro equipo y desaparece al cruzarla
const salida = [w(7, 5), w(8, 4)];
E.figura('negP3', { t0: N[2].S, t1: salida[1] + 0.1, sale: 0.3, x: [[0, 120], [salida[0], 120], [salida[1], 220, 'inout']], talla: 260, color: 'gris', dir: 1, cara: true,
  poses: [[0, 'senalar'], [w(7, 3), 'encoger'], [salida[0], 'andar']], sonrisa: -1 });
E.obj('marP3', 'maraña', { t0: N[2].S, t1: salida[1] + 0.1, sale: 0.3, x: [[0, 120], [salida[0], 120], [salida[1], 220, 'inout']], y: -320, r: 34, col: ROJO,
  p: 1, rot: [[0, 0], [salida[1], 1, 'lin']], caja: [-48, -26, 96, 52] });
E.obj('puerta3', 'puerta', { t0: N[2].S, t1: TC, x: 380, w: 170, h: 300, pop: true, refl: true, p: [[w(8, 0), 0], [w(8, 1) + 0.2, 0.8, 'out'], [salida[1] + 0.2, 0.8], [salida[1] + 0.5, 0, 'in']],
  caja: [-85, -300, 170, 300] });
E.sfx(salida[1] + 0.5, 'thud');
E.obj('rotOtro', 'rotulo', { t0: w(8, 0) - 0.05, t1: w(8, 5), sale: 0.2, x: 380, y: -400, texto: [[0, 'OTRO PROYECTO'], [w(8, 3), 'OTRO EQUIPO']], size: 22, col: GRIS, pop: true, caja: [-110, -14, 220, 28] });
E.obj('rend3', 'relleno', { t0: N[2].S - 0.1, t1: TC, x: 60, y: -470, w: 360, h: 40, pop: true, rotulo: 'RENDIMIENTO DEL GRUPO',
  f: [[0, 0.6], [w(8, 5), 0.6], [wf(8, -1) + 0.1, 0.97, 'out']], caja: [-180, -54, 360, 74] });
E.sfx(w(8, 5), 'fill');
E.obj('ch3', 'chispas', { t0: wf(8, -1) + 0.1, t1: wf(8, -1) + 0.9, x: 60, y: -470, r0: 120, r1: 230, inspeccion: false });
E.golpe(wf(8, -1) + 0.1, 0.04); E.destello(wf(8, -1) + 0.1, 0.12);

// ---------- cierre: resumen y envío ----------
// 9: Un(0) buen(1) equipo(2) se(3) estropea(4) más(5) rápido(6) de(7) lo(8) que(9) se(10) arregla(11)
// 10: Mándaselo(0) a(1) ese(2) jefe(3) que(4) tiene(5) en(6) el(7) equipo(8) a(9) alguien(10) que(11) lo(12) amarga(13) todo(14)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(10, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(9, 4), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(10, 0), capa: 'pantalla', x: 540, y: 960, items: ['No lo dejes', 'Marca el tono', 'Sepáralo'], gap: 270,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [w(9, 4)], caja: [-400, -60, 800, 200] });
E.obj('confC', 'confeti', { t0: wf(9, -1), t1: wf(9, -1) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(wf(9, -1), 0.22); E.golpe(wf(9, -1), 0.04);
E.figura('yoF', { t0: w(10, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(10, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(10, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(10, 14)], vuelo: [[wf(10, -1), 0], [wf(10, -1) + 0.5, 1, 'in']] });
