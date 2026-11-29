// L77 · La hipoteca y el sistema francés (estilo B; reglas 15, 20, 21, 24)
// Idea visual: la etiqueta de la hipoteca rueda de 200.000 € a 300.000 € mientras el banco (gris) sonríe; la barra de
// intereses se llena hasta 103.000 € y, con el sistema francés, casi todas las monedas de la cuota caen en el tarro de
// los intereses. Tres reglas: devolver cuanto antes (la barra de la hipoteca baja y «al principio» quita mucho más que
// «al final»), quitar años y no bajar la cuota (la barra de años se acorta y crece la pila de intereses ahorrados) y
// comparar por la TAE (el bloque TAE se parte en interés, comisiones y gastos).
// Regla 20: «Si solo es un 3 %.» va en bocadillo del muñeco durante el gancho; la voz solo narra.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.25 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(3, 0), gap: 70, y: 360 } });

// «La primera: // …» → T en «La», S en la primera palabra del punto
const N = [4, 6, 8].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(10, 0) - 0.1;   // resumen
const ROJO = '#e4574f';
const GRIS = '#9a9c9b';
const AM = '#e6ce46';

E.camara([
  [0, [0, -380, 1.04]], [w(0, 5), [12, -385, 1.06]], [w(0, 10), [-10, -390, 1.07]], [w(1, 0), [0, -380, 1.02]], [w(1, 7), [10, -385, 1.05]],
  [w(2, 0), [0, -380, 1.02]], [w(2, 9), [-12, -385, 1.05]], [w(3, 0), [0, -380, 1.03]], [N[0].T, [10, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(5, 0), [15, -385, 1.04]], [w(5, 8), [-10, -385, 1.05]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(7, 0), [-15, -385, 1.04]], [w(7, 7), [12, -385, 1.05]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(9, 0), [-10, -385, 1.04]], [w(9, 8), [10, -385, 1.05]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// ---------- gancho ----------
// 0: Una(0) hipoteca(1) de(2) 200.000(3) euros(4) te(5) acaba(6) costando(7) más(8) de(9) 300.000(10)   [bocadillo «Si solo es un 3 %.»]
// 1: Al(0) 3(1) %(2) y(3) a(4) treinta(5) años(6) pagas(7) unos(8) 103.000(9) euros(10) de(11) intereses(12)
// 2: Y(0) con(1) el(2) sistema(3) francés(4) el(5) habitual(6) en(7) España(8) los(9) primeros(10) años(11) pagas(12) sobre(13) todo(14) intereses(15)
// 3: Tres(0) reglas(1) para(2) pagar(3) menos(4)
E.figura('yo', { t0: 0, t1: fin(0), x: -380, cara: true,
  poses: [[0, 'celebrar'], [w(0, 3), 'senalar'], [w(0, 6), 'encoger'], [w(0, 10), 'manos_cabeza'], [w(1, 0), 'senalar'], [w(1, 7), 'encoger'], [w(1, 9), 'manos_cabeza'],
    [w(2, 0), 'de_pie'], [w(2, 3), 'senalar'], [w(2, 10), 'ofrecer'], [w(2, 15), 'triste'], [w(3, 0), 'senalar'], [w(3, 3), 'celebrar']],
  sonrisa: [[0, 1.4], [w(0, 6), 0.2], [w(0, 10), -1.3], [w(1, 0), 0], [w(1, 9), -1.4], [w(2, 3), 0.2], [w(2, 15), -1.2], [w(3, 0), 0.4], [w(3, 3), 1.5]] });
// el banco ofrece la hipoteca y sonríe mientras sube el total
E.figura('banco', { t0: 0, t1: w(3, 0), sale: 0.25, x: 420, talla: 330, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'ofrecer'], [w(0, 5), 'de_pie'], [w(1, 9), 'celebrar'], [w(2, 0), 'de_pie'], [w(2, 12), 'coger'], [wf(2, -1), 'celebrar']], sonrisa: 1.2 });
// regla 20: la duda del muñeco va en bocadillo, sin voz
E.obj('bocaH', 'bocadillo', { t0: 0.3, t1: w(0, 10), sale: 0.2, x: -170, y: -480, w: 320, h: 76, texto: 'Si solo es un 3 %.', size: 30, pop: true,
  on: [[0.3, 0], [0.8, 1]], caja: [-160, -38, 320, 102] });
// etiqueta de la hipoteca: 200.000 € que rueda a 300.000 €
E.obj('precio', 'etiqueta', { t0: 0, t1: w(1, 0), sale: 0.25, x: 110, y: -320, w: 380, h: 130, size: 58,
  v: [[0, 200000], [w(0, 6), 200000], [w(0, 10) + 0.5, 300000, 'inout']], s: [[0, 1], [w(0, 3), 1], [w(0, 3) + 0.15, 1.08], [w(0, 3) + 0.35, 1]],
  barrido: [w(0, 10) + 0.5], caja: [-190, -65, 380, 130] });
E.obj('rotHipo', 'rotulo', { t0: 0, t1: w(1, 0), sale: 0.25, x: 110, y: -215, size: 26, col: '#c9ccca',
  texto: [[0, 'HIPOTECA'], [w(0, 8), 'MÁS DE 300.000 €']], caja: [-170, -16, 340, 32] });
E.obj('pilaH', 'pila', { t0: 0, t1: w(1, 0), sale: 0.25, x: 110, n: 6, w: 150, hh: 24, k: [[0, 3], [w(0, 6), 3], [w(0, 10) + 0.5, 6, 'out']], refl: true, caja: [-75, -140, 150, 140] });
E.sfx(w(0, 6), 'fill');
E.obj('chH', 'chispas', { t0: w(0, 10) + 0.5, t1: w(0, 10) + 1.3, x: 110, y: -320, r0: 120, r1: 230, inspeccion: false });
E.temblor(w(0, 10) + 0.4, 12, 0.4); E.golpe(w(0, 10) + 0.5, 0.05); E.destello(w(0, 10) + 0.5, 0.15);

// 1: al 3 % y a treinta años; la barra de intereses se llena hasta 103.000 €
E.obj('tres', 'rotulo', { t0: w(1, 1) - 0.1, t1: w(2, 0), sale: 0.2, x: -40, y: -470, texto: '3 %', size: 56, col: AM, peso: 700, pop: true, caja: [-70, -30, 140, 60] });
E.obj('anios0', 'contador', { t0: w(1, 4) - 0.1, t1: w(2, 0), sale: 0.2, x: 210, y: -470, size: 56, col: 'txt', suf: ' AÑOS', miles: false, pop: true,
  v: [[w(1, 4), 0], [w(1, 6) + 0.2, 30, 'out']], caja: [-130, -32, 260, 64] });
E.obj('capital', 'relleno', { t0: w(1, 0) - 0.05, t1: w(2, 0), sale: 0.2, x: 80, y: -340, w: 360, h: 44, pop: true, rotulo: '200.000 €',
  f: [[w(1, 0), 0], [w(1, 3), 1, 'out']], caja: [-180, -56, 360, 78] });
E.obj('intereses', 'relleno', { t0: w(1, 7) - 0.1, t1: w(2, 0), sale: 0.2, x: 80, y: -220, w: 360, h: 44, pop: true, rotulo: 'INTERESES',
  f: [[w(1, 7), 0], [w(1, 9) + 0.5, 0.515, 'out']], caja: [-180, -56, 360, 78] });
E.obj('c103', 'contador', { t0: w(1, 8) - 0.1, t1: w(2, 0), sale: 0.2, x: 80, y: -110, size: 64, suf: ' €', pop: true,
  v: [[w(1, 8), 0], [w(1, 9) + 0.5, 103000, 'out']], barrido: [w(1, 10)], caja: [-170, -36, 340, 72] });
E.sfx(w(1, 0), 'fill'); E.sfx(w(1, 7), 'fill');
E.obj('ch103', 'chispas', { t0: w(1, 9) + 0.5, t1: w(1, 9) + 1.3, x: 80, y: -110, r0: 90, r1: 190, inspeccion: false });
E.golpe(w(1, 9) + 0.5, 0.04);

// 2: sistema francés: las monedas de la cuota caen casi todas en el tarro de los intereses
E.obj('rotFr', 'rotulo', { t0: w(2, 3) - 0.1, t1: w(3, 0) - 0.05, sale: 0.2, x: 60, y: -470, texto: 'SISTEMA FRANCÉS', size: 34, col: AM, peso: 700, pop: true, caja: [-200, -20, 400, 40] });
E.obj('chFr', 'chispas', { t0: w(2, 4), t1: w(2, 4) + 0.8, x: 60, y: -470, r0: 120, r1: 230, inspeccion: false });
E.golpe(w(2, 4), 0.04);
E.obj('rotEs', 'rotulo', { t0: w(2, 5) - 0.1, t1: w(3, 0) - 0.05, sale: 0.2, x: 60, y: -415, texto: 'EL HABITUAL EN ESPAÑA', size: 24, col: GRIS, pop: true, caja: [-180, -15, 360, 30] });
E.obj('rotPrim', 'rotulo', { t0: w(2, 9) - 0.1, t1: w(3, 0) - 0.05, sale: 0.2, x: 60, y: -340, texto: 'LOS PRIMEROS AÑOS', size: 26, col: '#c9ccca', pop: true, caja: [-160, -16, 320, 32] });
E.obj('tarroI', 'tarro', { t0: w(2, 0) + 0.1, t1: w(3, 0) - 0.05, sale: 0.25, x: 170, w: 170, h: 220, pop: true,
  nivel: [[w(2, 10), 0], [wf(2, -1) + 0.2, 0.75, 'out']], tapa: 0, caja: [-85, -220, 170, 220] });
E.obj('rotInt', 'rotulo', { t0: w(2, 12) - 0.1, t1: w(3, 0) - 0.05, sale: 0.2, x: 170, y: -260, texto: 'INTERESES', size: 26, col: AM, pop: true, caja: [-90, -16, 180, 32] });
E.sfx(w(2, 10), 'fill');
for (let i = 0; i < 5; i++) { const a = w(2, 10) + i * (w(2, 15) - w(2, 10)) / 4;
  E.obj('cuota' + i, 'moneda', { t0: a, t1: a + 0.55, entra: 0.05, sale: 0.12, r: 20, n: '', libre: true, estela: 5, sfx: false, inspeccion: false,
    x: [[a, -290], [a + 0.5, 170, 'inout']], y: [[a, -320], [a + 0.22, -380], [a + 0.5, -120, 'in']] });
  E.golpe(a + 0.5, 0.012); }
E.temblor(w(2, 15), 10, 0.35);

// 3: «Tres reglas para pagar menos»: tres monedas; la primera crece y pasa a la regla uno
E.obj('rayosH', 'rayos', { t0: w(3, 0), t1: fin(0), x: 60, y: -330, r: 300, z: -2, p: [[w(3, 0), 0], [w(3, 3), 1, 'out']], inspeccion: false });
[0, 1, 2].forEach(i => { const a = w(3, 0) + i * 0.12;
  E.obj('r' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 60 + (i - 1) * 125, y: -330, r: 40, n: i + 1, pop: true, sfx: true, inspeccion: false,
    s: i === 0 ? [[0, 1], [w(3, 3), 1], [w(3, 3) + 0.35, 1.4, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [w(3, 4), 1], [w(3, 4) + 0.3, 0.4]], barrido: i === 0 ? [wf(3, -1)] : null }); });
E.obj('chR', 'chispas', { t0: w(3, 3) + 0.3, t1: w(3, 3) + 1.1, x: -65, y: -330, r0: 60, r1: 150, inspeccion: false });
E.destello(w(3, 3), 0.12);

// ---------- 1 · devuelve cuanto antes ----------
// 4: La(0) primera(1) si(2) puedes(3) devolver(4) dinero(5) antes(6) de(7) tiempo(8) hazlo(9) cuanto(10) antes(11)
// 5: Lo(0) que(1) devuelves(2) al(3) principio(4) quita(5) muchos(6) más(7) intereses(8) que(9) al(10) final(11)
E.numero(1, N[0].T, N[0].S, { desde: 'r1', hacia: 'hipo' });
E.figura('yoP1', { t0: N[0].S - 0.1, t1: fin(1), x: -380, cara: true,
  poses: [[0, 'de_pie'], [w(4, 2), 'pensar'], [w(4, 4), 'ofrecer'], [w(4, 9), 'senalar'], [w(4, 10), 'ofrecer'], [w(5, 0), 'de_pie'], [w(5, 2), 'senalar'], [w(5, 8), 'celebrar'], [w(5, 10), 'encoger']],
  sonrisa: [[0, 0.2], [w(4, 2), 0], [w(4, 4), 0.6], [w(4, 10), 1], [w(5, 2), 0.6], [w(5, 8), 1.5], [w(5, 10), 0]] });
// la barra de la hipoteca baja cada vez que devuelve dinero
E.obj('hipo', 'relleno', { t0: N[0].S - 0.1, t1: fin(1), x: 100, y: -460, w: 380, h: 44, pop: true, rotulo: 'HIPOTECA',
  f: [[0, 1], [w(4, 5), 1], [w(4, 5) + 0.45, 0.82, 'out'], [w(4, 10), 0.82], [w(4, 11) + 0.4, 0.66, 'out']], caja: [-190, -56, 380, 78] });
E.obj('pilaP1', 'pila', { t0: N[0].S - 0.1, t1: fin(1), x: -180, n: 5, w: 110, hh: 22, pop: true, refl: true,
  k: [[0, 5], [w(4, 4), 5], [w(4, 5) + 0.3, 3, 'out'], [w(4, 10), 3], [w(4, 11) + 0.3, 1, 'out']], caja: [-55, -95, 110, 95] });
[w(4, 4), w(4, 4) + 0.2, w(4, 10), w(4, 10) + 0.2].forEach((a, i) => {
  E.obj('dev' + i, 'moneda', { t0: a, t1: a + 0.6, entra: 0.05, sale: 0.12, r: 18, n: '', libre: true, estela: 5, sfx: false, inspeccion: false,
    x: [[a, -180], [a + 0.5, 240, 'inout']], y: [[a, -100], [a + 0.25, -380], [a + 0.5, -460, 'in']] });
  E.obj('pd' + i, 'pulso', { t0: a + 0.5, t1: a + 1.1, x: 240, y: -460, r0: 30, r1: 110, inspeccion: false }); });
E.sfx(w(4, 5), 'whoosh'); E.sfx(w(4, 10), 'whoosh');
E.obj('rotAntes', 'rotulo', { t0: w(4, 6) - 0.1, t1: fin(1), sale: 0.2, x: 100, y: -375, size: 30, col: AM, peso: 700, pop: true,
  texto: [[0, 'ANTES DE TIEMPO'], [w(4, 9), 'CUANTO ANTES'], [w(5, 5), 'QUITA INTERESES']], caja: [-170, -18, 340, 36] });
E.golpe(w(4, 11) + 0.4, 0.03);
// lo que devuelves al principio quita muchos más intereses que al final
E.obj('principio', 'relleno', { t0: w(5, 3) - 0.1, t1: fin(1), x: 100, y: -270, w: 380, h: 44, pop: true, sobrevive: true, rotulo: 'AL PRINCIPIO',
  f: [[w(5, 5), 0], [w(5, 8) + 0.3, 0.95, 'out']], barrido: [w(5, 8) + 0.35], caja: [-190, -56, 380, 78] });
E.obj('final', 'relleno', { t0: w(5, 10) - 0.15, t1: fin(1), x: 100, y: -150, w: 380, h: 44, pop: true, rotulo: 'AL FINAL',
  f: [[w(5, 10), 0], [w(5, 11) + 0.3, 0.15, 'out']], luz: [[0, 1], [wf(5, -1), 1], [wf(5, -1) + 0.3, 0.55]], caja: [-190, -56, 380, 78] });
E.sfx(w(5, 5), 'fill'); E.sfx(w(5, 10), 'fill');
E.obj('ch1', 'chispas', { t0: w(5, 8) + 0.3, t1: w(5, 8) + 1.1, x: 270, y: -270, r0: 60, r1: 160, inspeccion: false });
E.golpe(w(5, 8) + 0.3, 0.04); E.destello(w(5, 8) + 0.3, 0.1);

// ---------- 2 · quitar años, no bajar la cuota ----------
// 6: La(0) segunda(1) cuando(2) devuelvas(3) dinero(4) antes(5) de(6) tiempo(7) pídele(8) al(9) banco(10) quitar(11) años(12) no(13) bajar(14) la(15) cuota(16)
// 7: Bajar(0) la(1) cuota(2) te(3) alivia(4) el(5) mes(6) Quitar(7) años(8) ahorra(9) más(10) intereses(11)
E.numero(2, N[1].T, N[1].S, { desde: 'principio', hacia: 'anios' });
E.figura('yoP2', { t0: N[1].S - 0.1, t1: fin(2), x: -380, cara: true,
  poses: [[0, 'de_pie'], [w(6, 2), 'pensar'], [w(6, 3), 'ofrecer'], [w(6, 8), 'senalar'], [w(6, 13), 'apartarse'], [w(7, 0), 'de_pie'], [w(7, 4), 'celebrar'], [w(7, 7), 'senalar'], [w(7, 9), 'celebrar']],
  sonrisa: [[0, 0.2], [w(6, 3), 0.5], [w(6, 8), 0.8], [w(6, 13), -0.3], [w(7, 4), 0.7], [w(7, 7), 0.6], [w(7, 9), 1.5]] });
E.figura('banco2', { t0: w(6, 8) - 0.2, t1: fin(2), x: 420, talla: 320, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(6, 10), 'pensar'], [w(6, 12), 'ofrecer'], [w(7, 0), 'de_pie']], sonrisa: 0.6 });
// barra de los años: se acorta cuando pide quitar años
E.obj('anios', 'relleno', { t0: N[1].S - 0.1, t1: fin(2), x: 70, y: -460, w: 360, h: 44, pop: true, rotulo: 'AÑOS',
  f: [[0, 1], [w(6, 11), 1], [w(6, 12) + 0.4, 0.72, 'out']], barrido: [w(7, 8)], caja: [-180, -56, 360, 78] });
[w(6, 3), w(6, 3) + 0.2].forEach((a, i) => {
  E.obj('dev2' + i, 'moneda', { t0: a, t1: a + 0.6, entra: 0.05, sale: 0.12, r: 18, n: '', libre: true, estela: 5, sfx: false, inspeccion: false,
    x: [[a, -300], [a + 0.5, 200, 'inout']], y: [[a, -300], [a + 0.25, -400], [a + 0.5, -460, 'in']] }); });
E.sfx(w(6, 4), 'whoosh');
E.obj('pA', 'pulso', { t0: w(6, 12) + 0.4, t1: w(6, 12) + 1.0, x: 200, y: -460, r0: 30, r1: 120, inspeccion: false });
E.sfx(w(6, 12) + 0.4, 'thud'); E.golpe(w(6, 12) + 0.4, 0.03);
// la cuota: no se baja (rótulo rojo); al bajarla alivia el mes, pero se apaga
E.obj('cuota', 'relleno', { t0: w(6, 13) - 0.15, t1: fin(2), x: 70, y: -330, w: 360, h: 44, pop: true, rotulo: 'CUOTA',
  f: [[0, 1], [w(7, 0), 1], [w(7, 2) + 0.3, 0.72, 'out']], luz: [[0, 1], [w(7, 7), 1], [w(7, 7) + 0.3, 0.45]], caja: [-180, -56, 360, 78] });
E.obj('noBajar', 'rotulo', { t0: w(6, 13), t1: w(7, 0), sale: 0.15, x: 160, y: -385, texto: 'NO BAJAR', size: 26, col: ROJO, peso: 700, pop: true, caja: [-75, -16, 150, 32] });
E.obj('rotMes', 'rotulo', { t0: w(7, 4) - 0.1, t1: w(7, 7), sale: 0.15, x: 160, y: -385, texto: 'ALIVIA EL MES', size: 24, col: GRIS, pop: true, caja: [-100, -15, 200, 30] });
E.sfx(w(7, 0), 'fill');
// quitar años ahorra más intereses: crece la pila de lo ahorrado
E.obj('ahorro', 'pila', { t0: w(7, 7) - 0.1, t1: fin(2), x: 70, n: 6, w: 150, hh: 24, pop: true, sobrevive: true, refl: true,
  k: [[w(7, 8), 0], [w(7, 11) + 0.3, 6, 'out']], barrido: [w(7, 11) + 0.3], caja: [-75, -140, 150, 140] });
E.obj('rotAh', 'rotulo', { t0: w(7, 9) - 0.1, t1: fin(2), sale: 0.2, x: 70, y: -215, texto: 'AHORRA INTERESES', size: 26, col: AM, pop: true, caja: [-140, -16, 280, 32] });
E.sfx(w(7, 8), 'fill');
E.obj('ch2', 'chispas', { t0: w(7, 11) + 0.3, t1: w(7, 11) + 1.1, x: 70, y: -80, r0: 80, r1: 180, inspeccion: false });
E.golpe(w(7, 11) + 0.3, 0.04); E.destello(w(7, 11) + 0.3, 0.12);

// ---------- 3 · compara por la TAE ----------
// 8: La(0) tercera(1) antes(2) de(3) firmar(4) compara(5) los(6) bancos(7) por(8) la(9) TAE(10) no(11) por(12) el(13) interés(14) que(15) anuncian(16)
// 9: La(0) TAE(1) es(2) el(3) coste(4) real(5) al(6) año(7) con(8) comisiones(9) y(10) gastos(11) incluidos(12)
E.numero(3, N[2].T, N[2].S, { desde: 'ahorro', hacia: 'tae' });
E.figura('yoP3', { t0: N[2].S - 0.1, t1: TC, x: -380, cara: true,
  poses: [[0, 'de_pie'], [w(8, 2), 'pensar'], [w(8, 5), 'senalar'], [w(8, 10), 'celebrar'], [w(8, 11), 'encoger'], [w(9, 0), 'senalar'], [w(9, 9), 'ofrecer'], [wf(9, -1), 'celebrar']],
  sonrisa: [[0, 0.2], [w(8, 5), 0.5], [w(8, 10), 1.2], [w(8, 11), -0.2], [w(9, 0), 0.6], [wf(9, -1), 1.5]] });
// el bloque TAE (lo que hay que mirar); luego se parte en interés, comisiones y gastos
const TX = 110, TW = 500, PW = (TW - 36) / 3;
E.obj('tae', 'bloques', { t0: N[2].S - 0.1, t1: TC, x: TX, y: -455, n: 3, w: TW, h: 76, texto: 'TAE', pop: true,
  parte: [[w(9, 7), 0], [w(9, 8) + 0.3, 1, 'inout']], hechos: [[w(9, 8), 0], [w(9, 9) + 0.3, 1, 'out'], [w(9, 9) + 0.6, 1], [w(9, 11) + 0.3, 2, 'out'], [w(9, 11) + 0.6, 2], [w(9, 12) + 0.3, 3, 'out']],
  s: [[0, 1], [w(8, 10), 1], [w(8, 10) + 0.15, 1.08], [w(8, 10) + 0.35, 1]], caja: [-TW / 2, -48, TW, 96] });
E.obj('chT', 'chispas', { t0: w(8, 10), t1: w(8, 10) + 0.8, x: TX, y: -455, r0: 130, r1: 260, inspeccion: false });
E.golpe(w(8, 10), 0.04);
// antes de firmar: el contrato; compara los bancos: tres bancos grises
E.obj('contrato', 'papeles', { t0: w(8, 2) - 0.1, t1: w(9, 0), sale: 0.2, x: -180, n: 3, pop: true, k: [[w(8, 2), 0], [w(8, 4) + 0.2, 3, 'out']], caja: [-95, -60, 190, 60] });
E.obj('rotFirmar', 'rotulo', { t0: w(8, 2) - 0.1, t1: w(8, 5), sale: 0.15, x: TX, y: -350, texto: 'ANTES DE FIRMAR', size: 26, col: GRIS, pop: true, caja: [-130, -16, 260, 32] });
[0, 1, 2].forEach(i => E.figura('bk' + i, { t0: w(8, 5) + i * 0.15, t1: w(9, 0), sale: 0.25, x: 20 + i * 160, talla: 230, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(8, 14), i === 1 ? 'ofrecer' : 'senalar']], sonrisa: 0.8 }));
E.obj('rotNoInt', 'rotulo', { t0: w(8, 11) - 0.05, t1: w(9, 0), sale: 0.2, x: TX, y: -350, texto: 'NO EL INTERÉS QUE ANUNCIAN', size: 24, col: ROJO, peso: 700, pop: true, caja: [-230, -15, 460, 30] });
E.temblor(w(8, 14), 8, 0.3);
// 9: coste real al año, con comisiones y gastos incluidos
E.obj('rotReal', 'rotulo', { t0: w(9, 4) - 0.1, t1: TC, sale: 0.2, x: TX, y: -240, texto: 'COSTE REAL AL AÑO', size: 32, col: AM, peso: 700, pop: true, caja: [-200, -19, 400, 38] });
[['INTERÉS', w(9, 8)], ['COMISIONES', w(9, 9)], ['GASTOS', w(9, 11)]].forEach(([s, a], i) =>
  E.obj('pz' + i, 'rotulo', { t0: a, t1: TC, sale: 0.2, x: TX - TW / 2 + PW / 2 + i * (PW + 18), y: -375, texto: s, size: 21, col: '#c9ccca', track: 2, pop: true, caja: [-72, -13, 144, 26] }));
E.sfx(w(9, 8), 'fill');
E.obj('lista9', 'lista', { t0: w(9, 0) - 0.1, t1: TC, sale: 0.2, x: TX, y: -120, n: 3, w: 260, gap: 56, pop: true,
  p: [[w(9, 8), 0], [w(9, 9) + 0.3, 1, 'out'], [w(9, 11) + 0.3, 2, 'out'], [w(9, 12) + 0.3, 3, 'out']], brillo: [[w(9, 8), 0], [w(9, 12) + 0.3, 3, 'lin']], caja: [-130, -74, 260, 148] });
E.obj('ch3', 'chispas', { t0: wf(9, -1), t1: wf(9, -1) + 0.8, x: TX, y: -455, r0: 130, r1: 260, inspeccion: false });
E.golpe(wf(9, -1), 0.04); E.destello(wf(9, -1), 0.12);

// ---------- cierre: resumen y envío ----------
// 10: En(0) una(1) hipoteca(2) cada(3) año(4) de(5) menos(6) son(7) intereses(8) que(9) no(10) pagas(11)
// 11: Mándaselo(0) a(1) ese(2) amigo(3) que(4) está(5) a(6) punto(7) de(8) firmar(9) una(10) hipoteca(11)
E.sfx(TC, 'cut');
E.obj('rayosC', 'rayos', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(10, 6), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, items: ['Cuanto antes', 'Quitar años', 'Por la TAE'], gap: 270,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [w(10, 6)], caja: [-400, -60, 800, 200] });
E.obj('confC', 'confeti', { t0: wf(10, -1), t1: wf(10, -1) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(wf(10, -1), 0.22); E.golpe(wf(10, -1), 0.04);
E.figura('yoF', { t0: w(11, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(11, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(11, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(11, 11)], vuelo: [[wf(11, -1), 0], [wf(11, -1) + 0.5, 1, 'in']] });
