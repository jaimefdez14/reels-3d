// L71 · El efecto halo (estilo B; reglas 15, 20, 21, 24)
// Idea visual: un compañero gris con un halo amarillo sobre la cabeza; en cuanto te cae bien, la lista de «trabaja bien»
// se marca sola. Una cualidad vista enciende todas las demás (bloques en cascada). Tres reglas: separar lo visto
// (barras llenas) de lo supuesto (barra que se queda en nada), pedir una prueba (papeles y temporizador del encargo) y
// puntuar por separado (el bloque se parte y cada barra sube por su cuenta).
// Contador que suma: el año 1920 rueda. Regla 20: «Qué majo. Seguro que es bueno.» va en bocadillo del muñeco.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.25 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(3, 0), gap: 70, y: 360 } });

const N = [4, 6, 8].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(10, 0) - 0.1;   // resumen
const ROJO = '#e4574f';
const GRIS = '#9a9c9b';

E.camara([
  [0, [0, -380, 1.04]], [w(0, 5), [10, -385, 1.06]], [w(0, 11), [-15, -390, 1.07]], [w(1, 0), [0, -380, 1.02]], [w(1, 8), [10, -385, 1.04]],
  [w(1, 16), [-15, -390, 1.06]], [w(2, 0), [0, -380, 1.02]], [w(2, 6), [10, -385, 1.05]], [w(3, 0), [0, -380, 1.03]], [N[0].T, [10, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(5, 0), [15, -385, 1.04]], [w(5, 9), [-10, -385, 1.05]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(7, 0), [-15, -385, 1.04]], [w(7, 7), [15, -385, 1.05]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(9, 0), [-10, -385, 1.04]], [w(9, 7), [10, -385, 1.05]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// compañero gris con halo (se repite en varias escenas)
const CX = 390, CT = 340;
const halo = (id, o) => E.obj(id, 'anillo', Object.assign({ x: CX, y: -CT - 34, rx: 62, ry: 15, w: 7, col: 'rgba(230,206,70,0.95)', chispa: true, caja: [-70, -20, 140, 40] }, o));

// ---------- gancho ----------
// 0: Si(0) alguien(1) te(2) cae(3) bien(4) das(5) por(6) hecho(7) que(8) también(9) trabaja(10) bien(11)   [bocadillo del muñeco]
E.figura('cand0', { t0: 0, t1: w(1, 0), sale: 0.25, x: CX, talla: CT, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(0, 2), 'ofrecer'], [w(0, 5), 'celebrar'], [w(0, 9), 'de_pie']], sonrisa: [[0, 0.6], [w(0, 3), 1.5]] });
halo('halo0', { t0: 0, t1: w(1, 0), sale: 0.25, p: [[0.05, 0], [w(0, 4) + 0.2, 1, 'out']] });
E.obj('chHalo0', 'chispas', { t0: w(0, 4) + 0.2, t1: w(0, 4) + 1.0, x: CX, y: -CT - 34, r0: 60, r1: 140, inspeccion: false });
E.figura('yo', { t0: 0, t1: w(1, 0), sale: 0.25, x: -360, talla: 420, cara: true,
  poses: [[0, 'de_pie'], [w(0, 1), 'senalar'], [w(0, 3), 'celebrar'], [w(0, 5), 'ofrecer'], [w(0, 10), 'senalar']],
  sonrisa: [[0, 0.4], [w(0, 3), 1.5], [w(0, 7), 1.2]] });
E.obj('bocaH', 'bocadillo', { t0: w(0, 3), t1: w(1, 0), sale: 0.2, x: -110, y: -480, w: 500, h: 76, texto: 'Qué majo. Seguro que es bueno.', size: 30, pop: true,
  on: [[w(0, 3), 0], [w(0, 3) + 0.3, 1]], caja: [-250, -38, 500, 102] });
// «das por hecho que también trabaja bien»: la lista se marca sola
E.obj('lista0', 'lista', { t0: 0, t1: w(1, 0), sale: 0.25, x: 30, y: -230, n: 3, w: 240, gap: 70,
  p: [[w(0, 5), 0], [w(0, 11) + 0.2, 3, 'lin']], brillo: [[w(0, 9), 0], [wf(0, -1) + 0.2, 3, 'lin']], caja: [-120, -88, 240, 176] });
E.sfx(w(0, 5), 'fill');
E.obj('rotTB', 'rotulo', { t0: w(0, 10) - 0.05, t1: w(1, 0), sale: 0.2, x: 30, y: -350, texto: 'TRABAJA BIEN', size: 28, col: '#e6ce46', pop: true, caja: [-110, -16, 220, 32] });
E.golpe(w(0, 11), 0.05); E.destello(w(0, 11), 0.12);
E.obj('ch0', 'chispas', { t0: w(0, 11) + 0.2, t1: w(0, 11) + 1.0, x: 30, y: -230, r0: 110, r1: 210, inspeccion: false });

// 1: Se(0) llama(1) efecto(2) halo(3) una(4) cualidad(5) que(6) ves(7) a(8) simple(9) vista(10) te(11) hace(12) suponer(13) todas(14) las(15) demás(16)
E.figura('cand1', { t0: w(1, 0) - 0.05, t1: w(2, 0), sale: 0.25, x: CX, talla: CT, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(1, 4), 'ofrecer'], [w(1, 11), 'celebrar']], sonrisa: 1.2 });
halo('halo1', { t0: w(1, 0), t1: w(2, 0), sale: 0.25, p: 1, rx: [[w(1, 13), 62], [wf(1, -1), 78, 'out']], ry: [[w(1, 13), 15], [wf(1, -1), 19, 'out']], caja: [-86, -24, 172, 48] });
E.figura('yo1', { t0: w(1, 0) - 0.05, t1: w(2, 0), sale: 0.25, x: -380, talla: 420, cara: true,
  poses: [[0, 'de_pie'], [w(1, 2), 'senalar'], [w(1, 5), 'pensar'], [w(1, 7), 'senalar'], [w(1, 12), 'encoger'], [w(1, 14), 'celebrar']],
  sonrisa: [[0, 0.4], [w(1, 5), 0.2], [w(1, 7), 0.8], [w(1, 14), 1.4]] });
E.obj('rotHalo', 'rotulo', { t0: w(1, 2) - 0.1, t1: w(2, 0), sale: 0.25, x: 20, y: -470, texto: 'EFECTO HALO', size: 38, col: '#e6ce46', peso: 700, pop: true, caja: [-150, -22, 300, 44] });
E.obj('chHalo', 'chispas', { t0: w(1, 3), t1: w(1, 3) + 0.8, x: 20, y: -470, r0: 100, r1: 200, inspeccion: false });
E.golpe(w(1, 3), 0.04);
E.obj('cual', 'bloques', { t0: w(1, 4) - 0.1, t1: w(2, 0), sale: 0.25, x: 20, y: -250, n: 5, w: 400, h: 80, pop: true,
  parte: [[w(1, 5), 0], [w(1, 6) + 0.2, 1, 'out']], hechos: [[w(1, 7), 0], [w(1, 10), 1, 'out'], [w(1, 13), 1], [wf(1, -1), 5, 'lin']], caja: [-200, -50, 400, 100] });
E.sfx(w(1, 7), 'fill'); E.sfx(w(1, 13), 'fill');
E.obj('rotVista', 'rotulo', { t0: w(1, 9) - 0.05, t1: w(1, 13), sale: 0.2, x: -140, y: -330, texto: 'A SIMPLE VISTA', size: 24, col: GRIS, pop: true, caja: [-110, -14, 220, 28] });
E.obj('rotDemas', 'rotulo', { t0: w(1, 14), t1: w(2, 0), sale: 0.2, x: 60, y: -330, texto: 'TODAS LAS DEMÁS', size: 24, col: '#e6ce46', pop: true, caja: [-130, -14, 260, 28] });
E.obj('ch1', 'chispas', { t0: wf(1, -1), t1: wf(1, -1) + 0.8, x: 20, y: -250, r0: 140, r1: 240, inspeccion: false });
E.golpe(wf(1, -1), 0.04);

// 2: Lo(0) describió(1) un(2) psicólogo(3) en(4) 1920(5) con(6) oficiales(7) que(8) puntuaban(9) a(10) sus(11) soldados(12)
E.figura('yo2', { t0: w(2, 0) - 0.05, t1: w(3, 0), sale: 0.25, x: -380, talla: 420, cara: true,
  poses: [[0, 'de_pie'], [w(2, 1), 'senalar'], [w(2, 6), 'pensar'], [w(2, 9), 'senalar']], sonrisa: [[0, 0.3], [w(2, 5), 0.9], [w(2, 6), 0.3], [w(2, 9), 0.7]] });
E.obj('rotPsi', 'rotulo', { t0: w(2, 2), t1: w(2, 6) + 0.2, sale: 0.2, x: 140, y: -330, texto: 'UN PSICÓLOGO', size: 30, col: GRIS, pop: true, caja: [-120, -18, 240, 36] });
E.obj('anio', 'contador', { t0: w(2, 1), t1: w(3, 0), sale: 0.2, x: 140, y: -450, size: 110, miles: false, pop: true,
  v: [[w(2, 2), 0], [w(2, 5) + 0.45, 1920, 'out']], barrido: [w(2, 5) + 0.5], caja: [-150, -56, 300, 112] });
E.obj('chAnio', 'chispas', { t0: w(2, 5) + 0.45, t1: w(2, 5) + 1.25, x: 140, y: -450, r0: 140, r1: 240, inspeccion: false });
E.golpe(w(2, 5) + 0.45, 0.04);
// «con oficiales que puntuaban a sus soldados»: un oficial (claro) y tres soldados (gris) con su nota encima
E.figura('oficial', { t0: w(2, 7) - 0.15, t1: w(3, 0), sale: 0.25, x: 410, talla: 330, color: 'claro', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(2, 9), 'senalar']], sonrisa: 0.3 });
const SX = [-40, 80, 200];
SX.forEach((x, i) => {
  E.figura('sold' + i, { t0: w(2, 6) + i * 0.1, t1: w(3, 0), sale: 0.25, x, talla: 220, color: 'gris', poses: [[0, 'de_pie']] });
  const a = w(2, 9) + i * 0.28;
  E.obj('nota' + i, 'pieza', { t0: w(2, 8), t1: w(3, 0), sale: 0.2, x, y: -280, r: 26, pop: true, on: [[a, 0], [a + 0.2, 1]], caja: [-26, -26, 52, 52] });
  E.sfx(a, 'pop');
});

// 3: Tres(0) reglas(1) para(2) que(3) no(4) te(5) engañe(6)
E.figura('cand3', { t0: w(3, 0) - 0.05, t1: fin(0), sale: 0.25, x: CX, talla: CT, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(3, 2), 'ofrecer']], sonrisa: 1.2 });
halo('halo3', { t0: w(3, 0), t1: fin(0), sale: 0.25, p: [[w(3, 0), 0], [w(3, 0) + 0.5, 1, 'out']], a: [[0, 1], [w(3, 6), 1], [w(3, 6) + 0.3, 0.3]] });
E.figura('yo3', { t0: w(3, 0) - 0.05, t1: fin(0), x: -380, talla: 420, cara: true,
  poses: [[0, 'de_pie'], [w(3, 0), 'senalar'], [w(3, 4), 'apartarse']], sonrisa: [[0, 0.6], [w(3, 4), -0.3]] });
[0, 1, 2].forEach(i => { const a = w(3, 0) + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: -100 + i * 110, y: -440, r: 34, n: '', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 0.4]], caja: [-34, -34, 68, 68] }); });
E.temblor(w(3, 6), 10, 0.35);

// ---------- 1 · separa lo que has visto de lo que supones ----------
// 4: La(0) primera(1) separa(2) lo(3) que(4) has(5) visto(6) de(7) lo(8) que(9) supones(10)
// 5: Que(0) es(1) puntual(2) y(3) habla(4) bien(5) lo(6) has(7) visto(8) Que(9) sea(10) bueno(11) en(12) lo(13) suyo(14) todavía(15) no(16)
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'barP' });
E.figura('yoP1', { t0: N[0].S - 0.1, t1: fin(1), x: -390, talla: 420, cara: true,
  poses: [[0, 'de_pie'], [w(4, 2), 'ofrecer'], [w(4, 5), 'senalar'], [w(4, 9), 'pensar'], [w(5, 2), 'senalar'], [w(5, 8), 'celebrar'], [w(5, 10), 'pensar'], [w(5, 15), 'encoger']],
  sonrisa: [[0, 0.2], [w(4, 5), 0.8], [w(4, 9), 0], [w(5, 2), 0.8], [w(5, 8), 1.4], [w(5, 10), 0.2], [w(5, 15), -0.6]] });
E.obj('rotVisto', 'rotulo', { t0: w(4, 2), t1: fin(1), x: [[w(4, 2), 20], [w(4, 4), -40, 'inout']], y: -480, texto: 'LO VISTO', size: 30, col: '#e6ce46', pop: true, caja: [-80, -18, 160, 36] });
E.obj('rotSup', 'rotulo', { t0: w(4, 9) - 0.1, t1: fin(1), x: 300, y: -480, texto: 'LO SUPUESTO', size: 30, col: GRIS, pop: true, caja: [-110, -18, 220, 36] });
E.obj('raya', 'flecha', { t0: w(4, 2), t1: fin(1), de: [130, -510], hasta: [130, -150], curva: 0, punta: false, w: 4, col: '#56605a', discontinua: true,
  p: [[w(4, 2), 0], [w(4, 4), 1, 'out']], caja: [128, -510, 4, 360] });
E.sfx(w(4, 2), 'whoosh');
E.obj('barP', 'relleno', { t0: N[0].S - 0.1, t1: fin(1), x: -40, y: -370, w: 260, h: 40, pop: true, sobrevive: true, r: 50, rotulo: [[0, ''], [w(5, 2) - 0.05, 'PUNTUAL']],
  f: [[w(5, 2), 0], [w(5, 3) + 0.2, 1, 'out']], caja: [-130, -54, 260, 74] });
E.obj('barH', 'relleno', { t0: N[0].S + 0.1, t1: fin(1), x: -40, y: -250, w: 260, h: 40, pop: true, rotulo: [[0, ''], [w(5, 4) - 0.05, 'HABLA BIEN']],
  f: [[w(5, 4), 0], [w(5, 6) + 0.2, 1, 'out']], caja: [-130, -54, 260, 74] });
E.sfx(w(5, 2), 'fill'); E.sfx(w(5, 4), 'fill');
E.obj('chV', 'chispas', { t0: w(5, 8), t1: w(5, 8) + 0.8, x: -40, y: -310, r0: 100, r1: 200, inspeccion: false });
E.golpe(w(5, 8), 0.04);
E.obj('barB', 'relleno', { t0: N[0].S + 0.25, t1: fin(1), x: 285, y: -370, w: 240, h: 40, pop: true, rotulo: [[0, ''], [w(5, 11) - 0.05, 'BUENO EN LO SUYO']],
  f: [[w(5, 11), 0], [w(5, 14), 0.7, 'out'], [w(5, 15), 0.7], [w(5, 16) + 0.25, 0, 'inout']], caja: [-120, -54, 240, 74] });
E.sfx(w(5, 11), 'fill');
E.obj('todavia', 'rotulo', { t0: w(5, 15), t1: fin(1), x: 300, y: -280, texto: 'TODAVÍA NO', size: 30, col: ROJO, peso: 700, pop: true, caja: [-95, -18, 190, 36] });
E.temblor(w(5, 16), 12, 0.4);

// ---------- 2 · pide una prueba ----------
// 6: La(0) segunda(1) pide(2) una(3) prueba(4)
// 7: Un(0) trabajo(1) anterior(2) o(3) un(4) encargo(5) corto(6) dicen(7) más(8) que(9) una(10) buena(11) conversación(12)
E.numero(2, N[1].T, N[1].S, { desde: 'barP', hacia: 'rotPrueba' });
E.figura('yoP2', { t0: N[1].S - 0.1, t1: fin(2), x: -400, talla: 400, cara: true,
  poses: [[0, 'de_pie'], [w(6, 2), 'ofrecer'], [w(7, 1), 'senalar'], [w(7, 5), 'senalar'], [w(7, 7), 'celebrar'], [w(7, 10), 'encoger']],
  sonrisa: [[0, 0.3], [w(6, 2), 0.6], [w(7, 7), 1.4], [w(7, 10), 0.2]] });
E.figura('candP2', { t0: N[1].S - 0.05, t1: fin(2), x: 420, talla: 320, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(6, 4), 'ofrecer'], [w(7, 10), 'senalar']], sonrisa: 0.8 });
E.obj('rotPrueba', 'rotulo', { t0: N[1].S - 0.1, t1: fin(2), x: 20, y: -480, texto: 'PRUEBA', size: 36, col: '#e6ce46', peso: 700, pop: true, caja: [-80, -20, 160, 40] });
E.obj('rotTA', 'rotulo', { t0: w(7, 1) - 0.05, t1: fin(2), x: -130, y: -210, texto: 'TRABAJO ANTERIOR', size: 22, col: GRIS, pop: true, caja: [-140, -14, 280, 28] });
E.obj('papelesT', 'papeles', { t0: w(7, 0), t1: fin(2), x: -120, y: -14, n: 6, k: [[w(7, 1), 0], [w(7, 3), 6, 'lin']], caja: [-95, -110, 190, 125] });
E.sfx(w(7, 1), 'fill');
E.obj('rotEC', 'rotulo', { t0: w(7, 5) - 0.05, t1: fin(2), x: 160, y: -430, texto: 'ENCARGO CORTO', size: 22, col: GRIS, pop: true, caja: [-120, -14, 240, 28] });
E.obj('encargo', 'temporizador', { t0: w(7, 4), t1: fin(2), x: 160, y: -300, r: 80, texto: '', sub: '', pop: true, sobrevive: true,
  p: [[w(7, 5), 0], [w(7, 7) + 0.1, 1, 'out']], hecho: [[w(7, 7) + 0.1, 0], [w(7, 8) + 0.2, 0.995, 'out']], caja: [-102, -102, 204, 204] });
E.sfx(w(7, 5), 'fill');
E.obj('chE', 'chispas', { t0: w(7, 8) + 0.2, t1: w(7, 8) + 1.0, x: 160, y: -300, r0: 100, r1: 190, inspeccion: false });
E.golpe(w(7, 8) + 0.2, 0.04);
E.obj('bocaC', 'bocadillo', { t0: w(7, 10) - 0.05, t1: fin(2), x: 410, y: -420, w: 130, h: 64, on: 0, pop: true, a: [[0, 1], [wf(7, -1), 1], [wf(7, -1) + 0.3, 0.45]], caja: [-65, -32, 130, 90] });

// ---------- 3 · puntúa cada cosa por separado ----------
// 8: La(0) tercera(1) puntúa(2) cada(3) cosa(4) por(5) separado(6)
// 9: Primero(0) el(1) trato(2) y(3) después(4) el(5) resultado(6) sin(7) que(8) una(9) nota(10) arrastre(11) a(12) la(13) otra(14)
E.numero(3, N[2].T, N[2].S, { desde: 'encargo', hacia: 'parte' });
E.figura('yoP3', { t0: N[2].S - 0.1, t1: TC, x: -400, talla: 400, cara: true,
  poses: [[0, 'de_pie'], [w(8, 2), 'senalar'], [w(8, 5), 'apartarse'], [w(9, 0), 'senalar'], [w(9, 4), 'senalar'], [w(9, 7), 'pensar'], [w(9, 11), 'encoger'], [wf(9, -1), 'celebrar']],
  sonrisa: [[0, 0.3], [w(8, 6), 1], [w(9, 7), 0.2], [w(9, 11), -0.4], [wf(9, -1), 1.4]] });
E.figura('candP3', { t0: N[2].S - 0.05, t1: TC, x: 430, talla: 300, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(9, 2), 'ofrecer']], sonrisa: 0.8 });
E.obj('parte', 'bloques', { t0: N[2].S - 0.1, t1: TC, x: 50, y: -460, n: 2, w: 340, h: 60, pop: true,
  parte: [[w(8, 4), 0], [w(8, 6) + 0.2, 1, 'out']], hechos: [[w(9, 2), 0], [w(9, 2) + 0.3, 1], [w(9, 6), 1], [w(9, 6) + 0.3, 2]], caja: [-170, -40, 340, 80] });
E.sfx(w(8, 6), 'pop'); E.golpe(w(8, 6) + 0.2, 0.03);
E.obj('barT', 'relleno', { t0: w(9, 0) - 0.1, t1: TC, x: 30, y: -310, w: 300, h: 40, pop: true, rotulo: 'EL TRATO',
  f: [[w(9, 1), 0], [w(9, 3), 0.9, 'out']], caja: [-150, -54, 300, 74] });
E.obj('barR', 'relleno', { t0: w(9, 4) - 0.1, t1: TC, x: 30, y: -180, w: 300, h: 40, pop: true, rotulo: 'EL RESULTADO',
  f: [[w(9, 5), 0], [w(9, 7), 0.45, 'out'], [w(9, 10), 0.45], [w(9, 11) + 0.25, 0.8, 'inout'], [w(9, 13), 0.8], [wf(9, -1) + 0.1, 0.45, 'out']], caja: [-150, -54, 300, 74] });
E.sfx(w(9, 1), 'fill'); E.sfx(w(9, 5), 'fill');
E.obj('arrastre', 'flecha', { t0: w(9, 10), t1: wf(9, -1) + 0.1, sale: 0.15, de: [275, -310], hasta: [275, -195], curva: -0.5, col: ROJO, w: 5,
  p: [[w(9, 10), 0], [w(9, 11) + 0.25, 1, 'out']], caja: [260, -315, 70, 125] });
E.temblor(w(9, 14), 10, 0.35);
E.destello(wf(9, -1) + 0.1, 0.1);

// ---------- cierre: resumen y envío ----------
// 10: Caer(0) bien(1) y(2) trabajar(3) bien(4) son(5) dos(6) cosas(7) distintas(8)
// 11: Mándaselo(0) a(1) ese(2) amigo(3) que(4) se(5) fía(6) de(7) todo(8) el(9) que(10) le(11) cae(12) bien(13)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(10, 4), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, items: ['Lo visto', 'Una prueba', 'Por separado'], gap: 270,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [w(10, 6)], caja: [-400, -60, 800, 200] });
E.obj('confC', 'confeti', { t0: wf(10, -1), t1: wf(10, -1) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(wf(10, -1), 0.22); E.golpe(wf(10, -1), 0.04);
E.figura('yoF', { t0: w(11, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(11, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(11, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(11, 13)], vuelo: [[wf(11, -1), 0], [wf(11, -1) + 0.5, 1, 'in']] });
