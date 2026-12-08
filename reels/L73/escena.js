// L73 · La contabilidad mental (estilo B; reglas 15, 20, 21, 24), escena rehecha a mano el 08-12-2026.
// Idea visual: Hacienda te devuelve 300 € (la etiqueta rueda hasta 300) y el montón se va en una semana. Dos tarros con
// los mismos 300 €: el de la nómina se cierra y no se toca; al de «caído del cielo» le llueven monedas. Thaler y la
// medalla del Nobel. Punto 1: apuntas en la lista antes de cobrar; cuando llega, la etiqueta se vacía si no habías
// decidido. Punto 2: el dinero se parte en tres; un tercio para un gusto y el resto llena el tarro del ahorro. Punto 3:
// la moneda va primero a la tarjeta; barras del 2 % frente al 20 %, con sus contadores.
// Regla 20: «Es dinero extra.» va en bocadillo del muñeco durante el gancho; la voz solo narra.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
const DB = E.dib;
E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.15 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(4, 0), gap: 70, y: 360 } });

const N = [5, 8, 10].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(12, 0) - 0.1;   // resumen
const AM = '#e6ce46', GRIS = '#9a9c9b', ROJO = '#e4574f';
const YX = -370, TALLA = 430;

// medalla del Nobel: cinta en V y disco amarillo con la inicial
E.tipo('medalla', (c, o, t) => {
  const r = o.r || 80;
  c.fillStyle = '#8a7420'; c.beginPath(); c.moveTo(-r * 0.75, -r * 2.1); c.lineTo(-r * 0.25, -r * 2.1); c.lineTo(r * 0.15, -r * 0.7); c.lineTo(-r * 0.35, -r * 0.7); c.closePath(); c.fill();
  c.fillStyle = '#b39424'; c.beginPath(); c.moveTo(r * 0.75, -r * 2.1); c.lineTo(r * 0.25, -r * 2.1); c.lineTo(-r * 0.15, -r * 0.7); c.lineTo(r * 0.35, -r * 0.7); c.closePath(); c.fill();
  DB.disco(c, r); DB.lineaObj(c, 5, '#8a7420'); c.beginPath(); c.arc(0, 0, r * 0.78, 0, 7); c.stroke();
  DB.texto(c, 'N', 0, r * 0.04, r * 0.8, DB.C.amOsc, 800);
});

E.camara([
  [0, [0, -380, 1.04]], [w(0, 3), [-5, -385, 1.06]], [w(0, 8), [-15, -390, 1.07]], [w(1, 0), [0, -380, 1.03]], [w(1, 10), [-10, -385, 1.05]],
  [w(2, 0), [0, -380, 1.02]], [w(2, 11), [10, -385, 1.05]], [w(3, 0), [0, -380, 1.03]], [w(3, 9), [10, -385, 1.05]],
  [w(4, 0), [0, -385, 1.04]], [N[0].T, [5, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(6, 0), [10, -385, 1.04]], [w(7, 0), [-10, -385, 1.06]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(9, 0), [-10, -385, 1.04]], [w(9, 9), [10, -385, 1.06]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(11, 0), [-10, -385, 1.04]], [w(11, 9), [10, -385, 1.06]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// ---------- gancho ----------
// 0: Hacienda(0) te(1) devuelve(2) 300(3) euros(4) y(5) esa(6) misma(7) semana(8) ya(9) no(10) están(11)   [bocadillo «Es dinero extra.»]
// 1: Si(0) te(1) hubieran(2) llegado(3) con(4) la(5) nómina(6) ni(7) los(8) tocas(9) Y(10) son(11) los(12) mismos(13) 300(14) euros(15)
// 2: Es(0) que(1) no(2) los(3) ves(4) igual(5) unos(6) son(7) tu(8) sueldo(9) y(10) otros(11) dinero(12) caído(13) del(14) cielo(15)
// 3: Richard(0) Thaler(1) lo(2) llamó(3) contabilidad(4) mental(5) y(6) le(7) valió(8) el(9) Nobel(10) de(11) Economía(12)
// 4: Tres(0) reglas(1) para(2) que(3) ese(4) dinero(5) no(6) se(7) te(8) escape(9)
E.figura('yo', { t0: 0, t1: N[0].T, sale: 0.25, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'senalar'], [w(0, 3), 'celebrar'], [w(0, 6), 'ofrecer'], [w(0, 10), 'manos_cabeza'],
    [w(1, 0), 'pensar'], [w(1, 3), 'senalar'], [w(1, 8), 'encoger'], [w(1, 10), 'senalar'],
    [w(2, 0), 'pensar'], [w(2, 6), 'senalar'], [w(2, 12), 'celebrar'],
    [w(3, 0), 'senalar'], [w(3, 4), 'pensar'], [w(3, 10), 'celebrar'],
    [w(4, 0), 'pensar'], [w(4, 2), 'senalar']],
  sonrisa: [[0, 0.6], [w(0, 3), 1.6], [w(0, 10), -1.3], [w(1, 0), 0.2], [w(1, 10), 0.6], [w(2, 12), 1.4], [w(3, 0), 0.6], [w(3, 10), 1.5], [w(4, 0), 0.6]] });
E.obj('rotHac', 'rotulo', { t0: 0, t1: w(0, 6), sale: 0.2, x: 170, y: -480, texto: 'HACIENDA', size: 44, col: GRIS, peso: 700, caja: [-120, -26, 240, 52] });
E.obj('devol', 'etiqueta', { t0: 0, t1: w(1, 0), sale: 0.25, x: 170, y: -330, w: 340, h: 140, miles: true,
  on: [[0, 0.3], [w(0, 2), 0.3], [w(0, 3), 1], [w(0, 9), 1], [wf(0, -1), 0.3]], v: [[w(0, 2), 0], [w(0, 4) + 0.2, 300, 'out'], [w(0, 9), 300], [wf(0, -1) + 0.1, 0, 'inout']],
  barrido: [w(0, 4) + 0.25], caja: [-170, -70, 340, 140] });
E.sfx(w(0, 2), 'fill');
E.obj('chDev', 'chispas', { t0: w(0, 4) + 0.2, t1: w(0, 4) + 1.0, x: 170, y: -330, r0: 130, r1: 230, inspeccion: false });
E.golpe(w(0, 4) + 0.2, 0.05);
E.obj('semana', 'dias', { t0: w(0, 6) - 0.1, t1: w(1, 0), sale: 0.2, x: 170, y: -480, letras: ['L', 'M', 'X', 'J', 'V', 'S', 'D'], gap: 64, pop: true,
  luz: [[w(0, 6), 0], [wf(0, -1), 6, 'lin']], caja: [-225, -32, 450, 64] });
E.obj('monton', 'pila', { t0: w(0, 3), t1: w(1, 0), sale: 0.2, x: 170, n: 6, w: 220, hh: 30, refl: true,
  k: [[w(0, 3), 0], [w(0, 4) + 0.3, 6, 'out'], [w(0, 6), 6], [wf(0, -1), 0, 'lin']], caja: [-110, -170, 220, 170] });
E.obj('boca', 'bocadillo', { t0: w(0, 5), t1: w(1, 2), sale: 0.2, x: -140, y: -400, w: 250, h: 76, texto: 'Es dinero extra.', size: 28, pop: true,
  on: [[w(0, 5), 0], [w(0, 5) + 0.3, 1]], caja: [-125, -38, 250, 102] });
E.temblor(w(0, 11), 14, 0.45); E.golpe(w(0, 11), 0.05);
// los mismos 300 € en dos tarros: el de la nómina se cierra; el de Hacienda, abierto
const TA = [{ x: -30, id: 'nom' }, { x: 300, id: 'hac' }];
E.obj('tarroNom', 'tarro', { t0: w(1, 0) + 0.1, t1: w(3, 0), sale: 0.25, x: TA[0].x, w: 190, h: 250, pop: true, refl: true,
  nivel: [[w(1, 3), 0], [w(1, 6) + 0.3, 0.7, 'out']], tapa: [[w(1, 8), 0], [w(1, 9) + 0.2, 1, 'out']], caja: [-95, -250, 190, 250] });
E.obj('tarroHac', 'tarro', { t0: w(1, 10), t1: w(3, 0), sale: 0.25, x: TA[1].x, w: 190, h: 250, pop: true, refl: true,
  nivel: [[w(1, 12), 0], [w(1, 14) + 0.3, 0.7, 'out']], caja: [-95, -250, 190, 250] });
E.sfx(w(1, 4), 'fill'); E.sfx(w(1, 12), 'fill'); E.sfx(w(1, 9), 'thud');
E.obj('cNom', 'contador', { t0: w(1, 4), t1: w(3, 0), sale: 0.25, x: TA[0].x, y: -330, size: 50, suf: ' €', pop: true, v: [[w(1, 4), 0], [w(1, 6) + 0.3, 300, 'out']], caja: [-110, -30, 220, 60] });
E.obj('cHac', 'contador', { t0: w(1, 12), t1: w(3, 0), sale: 0.25, x: TA[1].x, y: -330, size: 50, suf: ' €', pop: true, v: [[w(1, 12), 0], [w(1, 14) + 0.3, 300, 'out']], barrido: [w(1, 15)], caja: [-110, -30, 220, 60] });
E.obj('lNom', 'rotulo', { t0: w(1, 5), t1: w(3, 0), sale: 0.25, x: TA[0].x, y: 60, texto: [[0, 'NÓMINA'], [w(2, 8), 'SUELDO']], size: 34, col: AM, peso: 700, pop: true, caja: [-110, -20, 220, 40] });
E.obj('lHac', 'rotulo', { t0: w(1, 12), t1: w(3, 0), sale: 0.25, x: TA[1].x, y: 60, texto: [[0, 'HACIENDA'], [w(2, 12), 'CAÍDO DEL CIELO']], size: 30, col: AM, peso: 700, pop: true, caja: [-150, -20, 300, 40] });
E.obj('igual', 'rotulo', { t0: w(1, 13), t1: w(2, 3), sale: 0.2, x: 135, y: -440, texto: '=', size: 80, col: AM, peso: 800, pop: true, caja: [-35, -40, 70, 80] });
E.obj('distinto', 'rotulo', { t0: w(2, 3), t1: w(3, 0), sale: 0.2, x: 135, y: -440, texto: '≠', size: 80, col: ROJO, peso: 800, pop: true, caja: [-35, -40, 70, 80] });
E.temblor(w(2, 4), 8, 0.3);
// «dinero caído del cielo»: le llueven monedas al tarro de Hacienda
for (let i = 0; i < 5; i++) { const a = w(2, 12) + i * 0.17;
  E.obj('lluvia' + i, 'moneda', { t0: a, t1: a + 0.55, entra: 0.06, sale: 0.12, r: 22, n: '', libre: true, estela: 5, sfx: i === 0, inspeccion: false,
    x: TA[1].x - 40 + (i % 3) * 40, y: [[a, -520], [a + 0.5, -200, 'in']] }); }
// «Richard Thaler lo llamó contabilidad mental, y le valió el Nobel de Economía»
E.obj('rotThaler', 'rotulo', { t0: w(3, 0), sale: 0.25, x: 170, y: -480, texto: 'RICHARD THALER', size: 38, col: GRIS, peso: 700, pop: true, t1: w(4, 0), caja: [-180, -22, 360, 44] });
E.obj('rotCM', 'rotulo', { t0: w(3, 4) - 0.1, t1: w(4, 0), sale: 0.25, x: 170, y: -395, texto: 'CONTABILIDAD MENTAL', size: 44, col: AM, peso: 700, pop: true, caja: [-260, -26, 520, 52] });
E.obj('chCM', 'chispas', { t0: w(3, 5), t1: w(3, 5) + 0.8, x: 170, y: -395, r0: 180, r1: 290, inspeccion: false });
E.golpe(w(3, 5), 0.04);
E.obj('nobel', 'medalla', { t0: w(3, 9) - 0.1, t1: w(4, 0), sale: 0.25, x: 170, y: -150, r: 80, pop: true, refl: true, barrido: [w(3, 12)],
  s: [[w(3, 10), 1], [w(3, 10) + 0.3, 1.12, 'back'], [w(3, 10) + 0.6, 1]], caja: [-80, -168, 160, 248] });
E.obj('rotNobel', 'rotulo', { t0: w(3, 10), t1: w(4, 0), sale: 0.25, x: 170, y: 70, texto: 'NOBEL DE ECONOMÍA', size: 34, col: AM, peso: 700, pop: true, caja: [-190, -20, 380, 40] });
E.obj('chNobel', 'chispas', { t0: w(3, 10) + 0.2, t1: w(3, 10) + 1.0, x: 170, y: -150, r0: 100, r1: 210, inspeccion: false });
E.destello(w(3, 10) + 0.2, 0.12); E.golpe(w(3, 10) + 0.2, 0.05);
// «Tres reglas para que ese dinero no se te escape»
[0, 1, 2].forEach(i => { const a = w(4, 0) + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 60 + i * 120, y: -330, r: 38, n: '€', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(4, -1), 1], [wf(4, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(4, -1), 1], [wf(4, -1) + 0.3, 0.4]], caja: [-38, -38, 76, 76] }); });
E.destello(wf(4, -1), 0.12);

// ---------- 1 · decide antes de que llegue ----------
// 5: La(0) primera(1) decide(2) antes(3) de(4) que(5) llegue(6)
// 6: Antes(0) de(1) cobrar(2) la(3) devolución(4) o(5) la(6) paga(7) extra(8) apunta(9) qué(10) vas(11) a(12) hacer(13) con(14) ella(15)
// 7: Cuando(0) ya(1) está(2) en(3) la(4) cuenta(5) no(6) se(7) decide(8) se(9) gasta(10)
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'plan' });
E.figura('yo1', { t0: N[0].S - 0.1, t1: fin(1), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(5, 2), 'senalar'], [w(5, 5), 'pensar'], [w(6, 2), 'senalar'], [w(6, 9), 'coger'], [w(7, 0), 'pensar'], [w(7, 6), 'encoger'], [w(7, 9), 'manos_cabeza']],
  sonrisa: [[0, 0.4], [w(5, 2), 1], [w(6, 9), 1.3], [w(7, 0), 0.4], [w(7, 9), -1.2]] });
E.obj('plan', 'lista', { t0: N[0].S - 0.1, t1: fin(1), x: 110, y: -250, n: 3, w: 340, gap: 82, pop: true, sobrevive: true, r: 80,
  p: [[w(6, 9), 0], [wf(6, -1) + 0.2, 3, 'lin']], brillo: [[w(6, 9), 0], [wf(6, -1) + 0.3, 3, 'lin']], caja: [-170, -110, 340, 220] });
E.sfx(w(6, 9), 'fill');
E.obj('rotApunta', 'rotulo', { t0: w(6, 9) - 0.1, t1: fin(1), x: 110, y: -400, texto: 'APÚNTALO ANTES', size: 36, col: AM, peso: 700, pop: true, caja: [-160, -22, 320, 44] });
// la devolución y la paga extra que llegan: etiquetas que se acercan por la derecha
E.obj('llega', 'etiqueta', { t0: w(5, 4), t1: w(6, 9) - 0.05, sale: 0.2, y: -480, w: 260, h: 90, on: 0.4, v: 300,
  x: [[w(5, 4), 520], [wf(5, -1), 320, 'out']], caja: [-130, -45, 260, 90] });
E.obj('rotCobro', 'rotulo', { t0: w(6, 3), t1: w(6, 9) - 0.05, sale: 0.2, x: 110, y: -400, texto: [[0, 'DEVOLUCIÓN'], [w(6, 6), 'PAGA EXTRA']], size: 34, col: GRIS, peso: 700, pop: true, caja: [-130, -20, 260, 40] });
// «Cuando ya está en la cuenta, no se decide: se gasta»: la etiqueta llega encendida y se vacía de golpe
E.obj('enCuenta', 'etiqueta', { t0: w(7, 0), t1: fin(1), sale: 0.2, x: 320, y: -480, w: 260, h: 90,
  on: [[0, 1], [w(7, 9), 1], [w(7, 10) + 0.3, 0.25]], v: [[w(7, 9), 300], [w(7, 10) + 0.4, 0, 'inout']], caja: [-130, -45, 260, 90] });
E.obj('rotGasta', 'rotulo', { t0: w(7, 9), t1: fin(1), x: 400, y: -330, texto: 'SE GASTA', size: 34, col: ROJO, peso: 700, pop: true, caja: [-90, -20, 180, 40] });
E.temblor(w(7, 10), 12, 0.4);

// ---------- 2 · un tercio para darte un gusto ----------
// 8: La(0) segunda(1) un(2) tercio(3) para(4) darte(5) un(6) gusto(7)
// 9: El(0) resto(1) al(2) ahorro(3) Ni(4) te(5) prohíbes(6) nada(7) ni(8) se(9) va(10) todo(11) en(12) una(13) semana(14)
E.numero(2, N[1].T, N[1].S, { desde: 'plan', hacia: 'trozos' });
E.figura('yo2', { t0: N[1].S - 0.1, t1: fin(2), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(8, 2), 'senalar'], [w(8, 5), 'celebrar'], [w(9, 0), 'senalar'], [w(9, 4), 'ofrecer'], [w(9, 8), 'senalar'], [w(9, 13), 'celebrar']],
  sonrisa: [[0, 0.5], [w(8, 5), 1.5], [w(9, 0), 0.8], [w(9, 13), 1.4]] });
E.obj('trozos', 'bloques', { t0: N[1].S - 0.1, t1: fin(2), x: 150, y: -420, n: 3, w: 480, h: 100, pop: true,
  parte: [[w(8, 2), 0], [w(8, 3) + 0.3, 1]], hechos: [[w(8, 6), 0], [w(8, 7) + 0.3, 1, 'out'], [w(9, 1), 1], [w(9, 3) + 0.2, 3, 'lin']], caja: [-240, -60, 480, 120] });
E.obj('rotTercio', 'rotulo', { t0: w(8, 3), t1: fin(2), x: -15, y: -310, texto: 'UN GUSTO', size: 30, col: AM, peso: 700, pop: true, caja: [-85, -18, 170, 36] });
E.sfx(w(8, 3), 'thud'); E.sfx(w(8, 6), 'fill');
E.obj('chGusto', 'chispas', { t0: w(8, 7) + 0.3, t1: w(8, 7) + 1.1, x: -10, y: -420, r0: 70, r1: 150, inspeccion: false });
E.obj('ahorro', 'tarro', { t0: w(9, 0) - 0.1, t1: fin(2), x: 230, w: 200, h: 250, pop: true, refl: true, sobrevive: true, r: 90,
  nivel: [[w(9, 1), 0], [w(9, 3) + 0.4, 0.66, 'out'], [w(9, 10), 0.66], [w(9, 14), 0.8, 'lin']], tapa: [[w(9, 13), 0], [wf(9, -1) + 0.1, 1, 'out']], barrido: [wf(9, -1) + 0.15], caja: [-100, -250, 200, 250] });
E.obj('rotAhorro', 'rotulo', { t0: w(9, 2), t1: fin(2), x: 230, y: 60, texto: 'AL AHORRO', size: 34, col: AM, peso: 700, pop: true, caja: [-100, -20, 200, 40] });
E.sfx(w(9, 1), 'fill');
for (let i = 0; i < 2; i++) { const a = w(9, 1) + i * 0.2;
  E.obj('vuela' + i, 'moneda', { t0: a, t1: a + 0.6, entra: 0.06, sale: 0.12, r: 24, n: '', libre: true, estela: 5, sfx: false, inspeccion: false,
    x: [[a, 150 + i * 160], [a + 0.5, 230, 'inout']], y: [[a, -420], [a + 0.25, -360], [a + 0.5, -150, 'in']] }); }

// ---------- 3 · la tarjeta, lo primero ----------
// 10: La(0) tercera(1) si(2) debes(3) dinero(4) de(5) la(6) tarjeta(7) va(8) primero(9) ahí(10)
// 11: Tus(0) ahorros(1) te(2) dan(3) un(4) 2(5) %(6) al(7) año(8) La(9) tarjeta(10) te(11) cobra(12) un(13) 20(14) %(15)
E.numero(3, N[2].T, N[2].S, { desde: 'ahorro', hacia: 'tarj' });
E.figura('yo3', { t0: N[2].S - 0.1, t1: TC, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(10, 2), 'pensar'], [w(10, 7), 'senalar'], [w(10, 8), 'ofrecer'], [w(11, 0), 'senalar'], [w(11, 9), 'pensar'], [w(11, 14), 'manos_cabeza']],
  sonrisa: [[0, 0.3], [w(10, 2), -0.3], [w(10, 8), 0.8], [w(11, 0), 0.5], [w(11, 14), -1.2]] });
E.obj('tarj', 'tarjeta', { t0: N[2].S - 0.1, t1: w(11, 0) + 0.1, sale: 0.2, x: 190, y: -300, w: 300, h: 186, pop: true, on: [[0, 0.5], [w(10, 6), 0.5], [w(10, 7) + 0.2, 1]], caja: [-150, -93, 300, 186] });
E.obj('rotDeuda', 'rotulo', { t0: w(10, 3), t1: w(11, 0) + 0.1, sale: 0.2, x: 190, y: -460, texto: 'DEUDA DE LA TARJETA', size: 34, col: ROJO, peso: 700, pop: true, caja: [-200, -20, 400, 40] });
E.obj('primero', 'moneda', { t0: w(10, 8) - 0.1, t1: w(10, 10) + 0.5, entra: 0.1, sale: 0.15, r: 36, n: '€', estela: 6, sfx: true, inspeccion: false,
  x: [[w(10, 8), -190], [w(10, 10), 190, 'inout']], y: [[w(10, 8), -300], [w(10, 9), -400], [w(10, 10), -300, 'in']] });
E.obj('chTarj', 'chispas', { t0: w(10, 10), t1: w(10, 10) + 0.8, x: 190, y: -300, r0: 120, r1: 230, inspeccion: false });
E.golpe(w(10, 10), 0.05);
E.obj('bAhorro', 'relleno', { t0: w(11, 0) + 0.15, t1: TC, x: 130, y: -400, w: 380, h: 52, pop: true, rotulo: 'TUS AHORROS',
  f: [[w(11, 3), 0], [w(11, 6) + 0.2, 0.08, 'out']], caja: [-190, -60, 380, 86] });
E.obj('cAhorro', 'contador', { t0: w(11, 3), t1: TC, x: 410, y: -400, size: 54, suf: ' %', miles: false, pop: true, v: [[w(11, 4), 0], [w(11, 6) + 0.1, 2, 'out']], caja: [-75, -32, 150, 64] });
E.obj('bTarjeta', 'relleno', { t0: w(11, 9), t1: TC, x: 130, y: -250, w: 380, h: 52, pop: true, rotulo: 'LA TARJETA',
  f: [[w(11, 11), 0], [wf(11, -1) + 0.2, 0.85, 'out']], barrido: [wf(11, -1) + 0.25], caja: [-190, -60, 380, 86] });
E.obj('cTarjeta', 'contador', { t0: w(11, 11), t1: TC, x: 410, y: -250, size: 54, suf: ' %', miles: false, pop: true, col: ROJO, v: [[w(11, 12), 0], [wf(11, -1) + 0.1, 20, 'out']], caja: [-75, -32, 150, 64] });
E.sfx(w(11, 3), 'fill'); E.sfx(w(11, 11), 'fill');
E.temblor(wf(11, -1), 12, 0.4); E.golpe(wf(11, -1), 0.05);

// ---------- cierre: resumen y envío ----------
// 12: Un(0) euro(1) de(2) Hacienda(3) vale(4) exactamente(5) lo(6) mismo(7) que(8) uno(9) de(10) tu(11) nómina(12)
// 13: Mándaselo(0) a(1) ese(2) amigo(3) que(4) ya(5) sabe(6) en(7) qué(8) se(9) va(10) a(11) gastar(12) lo(13) de(14) Hacienda(15)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(13, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(12, 5), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(13, 0), capa: 'pantalla', x: 540, y: 960, items: ['Decide antes', 'Un tercio', 'La tarjeta'], gap: 270,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [w(12, 7)], caja: [-400, -60, 800, 200] });
E.obj('confC', 'confeti', { t0: wf(12, -1), t1: wf(12, -1) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(wf(12, -1), 0.22); E.golpe(wf(12, -1), 0.04);
E.figura('yoF', { t0: w(13, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(13, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(13, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(13, 15)], vuelo: [[wf(13, -1), 0], [wf(13, -1) + 0.5, 1, 'in']] });
