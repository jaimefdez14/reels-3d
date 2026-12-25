// L110 · 25 o 30 años de hipoteca (estilo B; reglas 15, 20, 21, 24), escena hecha a mano el 25-12-2026.
// Idea visual: −105 € al mes en amarillo frente a +19.000 € en rojo, con la casa en medio. Dos barras, 25 y 30 años.
// Punto 1: tabla con cuota y total. Punto 2: el plazo se acorta y el margen se cuida. Punto 3: la casa se rellena al
// amortizar; «cuota» se tacha y «años» se queda. Cuentas (200.000 € al 3 % fijo): 25 años, 948,42 €/mes, 284.527 € en
// total; 30 años, 843,21 €/mes, 303.555 €. Regla 20: «Así me queda una cuota más baja.» va en bocadillo.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
const AM = '#e6ce46', ROJO = '#e4574f', CLARO = '#c9ccca', GRIS = '#8d9692';
const YX = -370, TALLA = 430;
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
// rótulo con la caja a la medida del texto
const R = (id, texto, t0, t1, x, y, size, col = AM, extra = {}) => { const W = Math.round(texto.length * size * 0.82 + 12);
  return E.obj(id, 'rotulo', Object.assign({ t0, t1, sale: 0.2, x, y, texto, size, col, peso: 800, pop: true, caja: [-W / 2, -size * 0.6, W, size * 1.2] }, extra)); };
// contador con la caja a la medida (ancho W)
const K = (id, t0, t1, x, y, size, W, v, o = {}) => E.obj(id, 'contador', Object.assign({ t0, t1, sale: 0.2, x, y, size, miles: false, pop: true, v, caja: [-W / 2, -size * 0.6, W, size * 1.2] }, o));
const G = (id, t0, t1, x, talla, poses, o = {}) => E.figura(id, Object.assign({ t0, t1, sale: 0.2, x, talla, color: 'gris', cara: true, poses, sonrisa: 0.3 }, o));

E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.2 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(3, 0), gap: 70, y: 360 } });
const N = [4, 6, 8].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(10, 0) - 0.1;
const mitad = li => (w(li, 0) + wf(li, -1)) / 2;
E.camara([
  [0, [0, -380, 1.06]], [mitad(0), [8, -390, 1.08]], [w(1, 0), [-5, -380, 1.03]], [mitad(1), [5, -390, 1.06]], [w(2, 0), [0, -380, 1.03]], [mitad(2), [-5, -390, 1.06]],
  [w(3, 0), [0, -385, 1.04]], [N[0].T, [5, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(5, 0), [10, -385, 1.04]], [mitad(5), [-5, -385, 1.05]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(7, 0), [-10, -385, 1.04]], [mitad(7), [10, -390, 1.05]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(9, 0), [-10, -385, 1.04]], [mitad(9), [10, -390, 1.05]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

E.tipo('casa', (c, o, t) => {
  const W = o.w || 240, H = o.h || 200, ll = cl(E.kf(o.llena, t, 0)), Q = W * 0.42;
  const forma = () => { c.beginPath(); c.moveTo(-W / 2, 0); c.lineTo(-W / 2, -H); c.lineTo(0, -H - Q); c.lineTo(W / 2, -H); c.lineTo(W / 2, 0); c.closePath(); };
  c.fillStyle = C.relleno; forma(); c.fill();
  if (ll > 0) { c.save(); forma(); c.clip(); const top = -(H + Q) * ll; const g = c.createLinearGradient(0, top, 0, 0); g.addColorStop(0, C.amL); g.addColorStop(1, C.amD); c.fillStyle = g; c.fillRect(-W / 2, top, W, -top); c.restore(); }
  lineaObj(c, 6, '#7d8a83'); forma(); c.stroke(); lineaObj(c, 5, '#56605a'); c.beginPath(); c.roundRect(-W * 0.12, -H * 0.5, W * 0.24, H * 0.5, 6); c.stroke();
});
E.tipo('raya', (c, o, t) => { const p = cl(E.kf(o.p, t, 0)); if (p <= 0) return; lineaObj(c, 8, ROJO); c.beginPath(); c.moveTo(-o.w / 2, 3); c.lineTo(-o.w / 2 + o.w * p, -3); c.stroke(); });
const casa = (id, t0, t1, x, llena, o = {}) => E.obj(id, 'casa', Object.assign({ t0, t1, sale: 0.2, x, y: 0, w: 200, h: 130, llena, pop: true, caja: [-103, -217, 206, 217] }, o));

// ---------- gancho ----------
E.figura('yo', { t0: 0, t1: N[0].T, sale: 0.25, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'celebrar'], [w(0, 8), 'manos_cabeza'], [w(1, 0), 'encoger'], [w(1, 5), 'senalar'], [w(2, 0), 'senalar'], [w(2, 9), 'celebrar'], [w(2, 12), 'triste'], [w(3, 0), 'senalar']],
  sonrisa: [[0, 1.4], [w(0, 8), -1.2], [w(1, 0), -0.4], [w(2, 0), 0.4], [w(2, 9), 1.2], [w(2, 12), -1], [w(3, 0), 0.6]] });
casa('casa0', 0, w(1, 0), 140, 0.25);
E.obj('boca0', 'bocadillo', { t0: 0.05, t1: w(0, 7), sale: 0.2, x: -20, y: -345, w: 440, h: 70, texto: 'Así me queda una cuota más baja.', size: 25, pop: true, on: 1, caja: [-220, -35, 440, 96] });
K('men0', 0, w(1, 0), 140, -470, 64, 460, [[0, 90], [w(0, 1) + 0.6, 105, 'out']], { pre: '−', suf: ' € AL MES' });
K('mas0', w(0, 8), w(1, 0), 140, -350, 76, 420, [[w(0, 8), 0], [w(0, 10) + 0.5, 19000, 'out']], { pre: '+', suf: ' €', miles: true, col: ROJO });
E.sfx(0.05, 'fill'); E.golpe(w(0, 10) + 0.5, 0.05); E.temblor(w(0, 10) + 0.5, 12, 0.4);

// 1: «Es la diferencia entre firmar a treinta años o a veinticinco»
E.obj('b30', 'relleno', { t0: w(1, 2), t1: w(2, 0), sale: 0.2, x: 140, y: -360, w: 460, h: 54, rotulo: '30 AÑOS', f: [[w(1, 4), 0], [w(1, 7) + 0.2, 1, 'out']], caja: [-230, -62, 460, 90] });
E.obj('b25', 'relleno', { t0: w(1, 2) + 0.15, t1: w(2, 0), sale: 0.2, x: 140, y: -200, w: 460, h: 54, rotulo: '25 AÑOS', f: [[w(1, 8), 0], [w(1, 10) + 0.3, 0.833, 'out']], caja: [-230, -62, 460, 90] });
E.sfx(w(1, 4), 'fill'); E.sfx(w(1, 8), 'fill');

// 2: «En una hipoteca de 200.000 euros al 3 %, baja la cuota, pero la pagas cinco años más»
K('hip2', w(2, 1), w(3, 0), 140, -470, 60, 360, [[w(2, 1), 0], [w(2, 4) + 0.4, 200000, 'out']], { suf: ' €', miles: true });
R('tres2', 'AL 3 % FIJO', w(2, 6), w(3, 0), 140, -400, 32, CLARO);
casa('casa2', w(2, 2), w(2, 12), 140, 0.25);
K('cuo2', w(2, 9), w(3, 0), 140, -320, 48, 400, [[w(2, 9), 948], [w(2, 11) + 0.4, 843, 'inout']], { suf: ' € AL MES' });
K('cin2', w(2, 13), w(3, 0), 140, -190, 84, 420, [[w(2, 13), 0], [w(2, 15) + 0.3, 5, 'out']], { pre: '+', suf: ' AÑOS', col: ROJO });
E.sfx(w(2, 9), 'fill'); E.golpe(w(2, 15) + 0.3, 0.05); E.temblor(w(2, 15) + 0.3, 10, 0.3);

[0, 1, 2].forEach(i => { const a = w(3, 0) + 0.1 + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 30 + i * 120, y: -440, r: 40, n: '!', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 0.4]], caja: [-40, -40, 80, 80] }); });
E.destello(wf(3, -1), 0.12);
R('fir3', 'ANTES DE FIRMAR', w(3, 3), N[0].T - 0.05, 140, -270, 38, CLARO);

// ---------- 1 · pide la cuota y el total ----------
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'preg1' });
E.figura('yo1', { t0: N[0].S - 0.1, t1: fin(1), x: YX, talla: TALLA, cara: true, poses: [[0, 'ofrecer'], [w(4, 6), 'senalar'], [w(5, 6), 'manos_cabeza']], sonrisa: [[0, 0.7], [w(5, 6), -0.8]] });
R('preg1', 'PIDE EL TOTAL', N[0].S - 0.1, fin(1), 140, -480, 42, AM, { sobrevive: true });
[[25, 948, 284527, -330], [30, 843, 303555, -200]].forEach((r, i) => {
  R('pz' + i, r[0] + ' AÑOS', w(4, 6) + i * 0.2, fin(1), -105, r[3], 26, CLARO);
  K('cu' + i, w(4, 7) + i * 0.2, fin(1), 80, r[3], 30, 140, [[w(4, 7), 0], [w(4, 7) + 0.7 + i * 0.2, r[1], 'out']], { suf: ' €' });
  K('to' + i, w(5, 5) + i * 0.2, fin(1), 335, r[3], 38, 240, [[w(5, 5), 0], [w(5, 7) + 0.6 + i * 0.3, r[2], 'out']], { suf: ' €', miles: true, col: i ? ROJO : AM }); });
R('cab1', 'AL MES', w(4, 4), fin(1), 75, -400, 22, GRIS); R('cab2', 'EN TOTAL', w(5, 3), fin(1), 335, -400, 22, GRIS);
E.sfx(w(4, 6), 'fill'); E.sfx(w(5, 5), 'fill'); E.golpe(w(5, 10), 0.03);

// ---------- 2 · el plazo más corto que puedas pagar ----------
E.numero(2, N[1].T, N[1].S, { desde: 'preg1', hacia: 'preg2' });
E.figura('yo2', { t0: N[1].S - 0.1, t1: fin(2), x: YX, talla: TALLA, cara: true, poses: [[0, 'senalar'], [w(7, 0), 'ofrecer'], [w(7, 6), 'manos_cabeza'], [w(7, 9), 'de_pie']], sonrisa: [[0, 0.7], [w(7, 6), -1.2], [w(7, 10), 0.8]] });
R('preg2', 'EL PLAZO MÁS CORTO', N[1].S - 0.1, fin(2), 130, -480, 38, AM, { sobrevive: true });
K('pla6', w(6, 3), fin(2), 140, -380, 64, 340, [[w(6, 3), 30], [w(6, 6) + 0.4, 20, 'inout'], [w(7, 11), 20], [w(7, 13), 30, 'inout']], { suf: ' AÑOS' });
E.obj('mar7', 'relleno', { t0: w(7, 0), t1: fin(2), sale: 0.2, x: 140, y: -230, w: 440, h: 54, rotulo: 'TU MARGEN', f: [[w(7, 0), 0], [w(7, 3) + 0.2, 0.6, 'out'], [w(7, 5), 0.6], [w(7, 8) + 0.2, 0.06, 'inout'], [w(7, 11), 0.06], [w(7, 13), 0.5, 'out']], caja: [-220, -62, 440, 90] });
casa('casa6', w(6, 4), w(7, 0) - 0.05, 140, 0.3);
E.sfx(w(6, 5), 'fill'); E.sfx(w(7, 3), 'fill'); E.temblor(w(7, 8), 10, 0.35); E.sfx(w(7, 11), 'fill');

// ---------- 3 · amortiza y quita años ----------
E.numero(3, N[2].T, N[2].S, { desde: 'preg2', hacia: 'preg3' });
E.figura('yo3', { t0: N[2].S - 0.1, t1: TC, sale: 0.2, x: YX, talla: TALLA, cara: true, poses: [[0, 'de_pie'], [w(8, 6), 'ofrecer'], [w(9, 1), 'senalar'], [w(9, 8), 'celebrar']], sonrisa: [[0, 0.6], [w(9, 8), 1.4]] });
R('preg3', 'AMORTIZA CUANDO PUEDAS', N[2].S - 0.1, TC, 130, -480, 32, AM, { sobrevive: true });
casa('casa8', w(8, 3), TC, 40, [[w(8, 6), 0.2], [w(8, 8) + 0.3, 0.55, 'back'], [w(9, 8), 0.55], [w(9, 11) + 0.2, 0.85, 'out']]);
E.obj('mon8', 'moneda', { t0: w(8, 6), t1: w(8, 8) + 0.1, sale: 0.1, x: 40, y: [[w(8, 6), -390], [w(8, 7), -390], [w(8, 8) + 0.1, -260, 'in']], r: 34, n: '€', pop: true, caja: [-34, -34, 68, 68], inspeccion: false });
R('ano9', 'MENOS AÑOS', w(9, 4), TC, 330, -330, 28, AM);
R('cuo9', 'MENOS CUOTA', w(9, 6), TC, 330, -260, 26, GRIS);
E.obj('ray9', 'raya', { t0: w(9, 6), t1: TC, sale: 0.2, x: 330, y: -260, w: 230, p: [[w(9, 7), 0], [w(9, 7) + 0.4, 1, 'out']], inspeccion: false });
E.obj('int9', 'relleno', { t0: w(9, 8), t1: TC, sale: 0.2, x: 320, y: -120, w: 260, h: 44, rotulo: 'INTERESES', f: [[w(9, 8), 1], [w(9, 11) + 0.3, 0.45, 'inout']], caja: [-130, -56, 260, 80] });
E.sfx(w(8, 8), 'fill'); E.sfx(w(9, 4), 'fill'); E.golpe(w(9, 7) + 0.3, 0.04); E.sfx(w(9, 8), 'fill');

// ---------- cierre: resumen y envío ----------
E.obj('rayosC', 'rayos', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(10, 9), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, items: ['Pide el total', 'Plazo corto', 'Quita años'], gap: 280,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [wf(10, -1)], caja: [-410, -60, 820, 200] });
E.obj('confC', 'confeti', { t0: w(10, 9), t1: w(10, 9) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(w(10, 9), 0.22); E.golpe(w(10, 9), 0.04);
E.figura('yoF', { t0: w(11, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(11, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(11, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(11, 7)], vuelo: [[wf(11, -1), 0], [wf(11, -1) + 0.5, 1, 'in']] });
