// L111 · El principio de Dilbert (estilo B; reglas 15, 20, 21, 24), escena hecha a mano el 25-12-2026.
// Idea visual: el muñeco, cargado de papeles; al compañero que no hace nada lo suben en una tarima hasta el despacho.
// La tira cómica es genérica (no copia a Dilbert). Punto 1: el correo con los acuerdos se rellena. Punto 2: dos
// soluciones y el jefe elige. Punto 3: cada vez más gente sabe lo que haces. «Enhorabuena, jefe.» va en bocadillo.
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

E.tipo('tarima', (c, o, t) => { const h = E.kf(o.h, t, 10), W = o.w || 170; const g = c.createLinearGradient(0, -h, 0, 0); g.addColorStop(0, '#4a5551'); g.addColorStop(1, '#1d2321'); c.fillStyle = g; c.beginPath(); c.roundRect(-W / 2, -h, W, h, 5); c.fill(); });
// viñeta de cómic genérica: mesa y monigote con corbata; p 0..1 se dibuja
E.tipo('vineta', (c, o, t) => {
  const p = cl(E.kf(o.p, t, 1)); c.fillStyle = '#eceeec'; c.beginPath(); c.roundRect(-150 * p, -100, 300 * p, 200, 8); c.fill(); if (p < 0.95) return;
  lineaObj(c, 6, '#2b302e'); c.strokeRect(-138, -88, 276, 176); c.beginPath(); c.arc(-50, -20, 24, 0, 7); c.moveTo(-50, 4); c.lineTo(-50, 70); c.moveTo(-50, 24); c.lineTo(-10, 44); c.moveTo(-6, 48); c.lineTo(110, 48); c.moveTo(20, 48); c.lineTo(20, 80); c.moveTo(96, 48); c.lineTo(96, 80); c.stroke();
  c.fillStyle = ROJO; c.beginPath(); c.moveTo(-50, 8); c.lineTo(-42, 38); c.lineTo(-50, 48); c.lineTo(-58, 38); c.closePath(); c.fill();
  c.fillStyle = '#fff'; lineaObj(c, 4, '#2b302e'); c.beginPath(); c.roundRect(0, -76, 124, 48, 20); c.fill(); c.stroke(); texto(c, 'JA, JA', 62, -51, 22, '#2b302e', 800, 'center');
});
// correo: n líneas con casilla que se rellenan
E.tipo('correo', (c, o, t) => {
  const n = E.kf(o.n, t, 0); c.fillStyle = '#eceeec'; c.beginPath(); c.roundRect(-150, -110, 300, 220, 12); c.fill(); c.fillStyle = AM; c.beginPath(); c.roundRect(-150, -110, 300, 44, [12, 12, 0, 0]); c.fill();
  texto(c, 'ACUERDOS', 0, -87, 22, '#2b302e', 800, 'center');
  for (let i = 0; i < 3; i++) { const k = cl(n - i), y = -34 + i * 50; lineaObj(c, 4, '#6d7672'); c.strokeRect(-126, y - 13, 26, 26); if (k > 0) { lineaObj(c, 8, '#6d7672'); c.beginPath(); c.moveTo(-80, y); c.lineTo(-80 + 200 * k, y); c.stroke(); } if (k >= 1) { lineaObj(c, 6, '#2f8f5b'); c.beginPath(); c.moveTo(-121, y); c.lineTo(-114, y + 8); c.lineTo(-102, y - 9); c.stroke(); } }
});
E.tipo('carta', (c, o, t) => { const on = cl(E.kf(o.on, t, 0)); c.fillStyle = on > 0.5 ? AM : '#26302c'; lineaObj(c, 5, on > 0.5 ? AM : '#7d8a83'); c.beginPath(); c.roundRect(-62, -78, 124, 156, 14); c.fill(); c.stroke(); texto(c, o.letra, 0, 2, 76, on > 0.5 ? '#2b302e' : CLARO, 800, 'center'); });

// ---------- gancho ----------
const sube = [[0, 20], [w(0, 2) - 0.1, 20], [w(0, 4) + 0.2, 170, 'inout']];
E.figura('yo', { t0: 0, t1: N[0].T, sale: 0.25, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'coger'], [w(0, 7), 'manos_cabeza'], [w(1, 0), 'senalar'], [w(1, 10), 'pensar'], [w(2, 0), 'encoger'], [w(2, 7), 'senalar'], [w(3, 0), 'senalar'], [w(3, 5), 'ofrecer']],
  sonrisa: [[0, 0], [w(0, 5), -0.8], [w(1, 0), 0.6], [w(2, 0), 1.2], [w(3, 0), 0.5]] });
E.obj('pap0', 'papeles', { t0: 0, t1: w(1, 0), sale: 0.2, x: -190, y: -20, n: 7, k: [[0, 3], [w(0, 11), 7, 'lin']], caja: [-80, -110, 160, 130] });
E.obj('tar0', 'tarima', { t0: 0, t1: w(1, 0), sale: 0.2, x: 60, y: 0, h: sube, caja: [-85, -20, 170, 20] });
G('vago', 0, w(1, 0), 60, 260, [[0, 'encoger'], [w(0, 2), 'de_pie'], [w(0, 4), 'celebrar']], { y: sube.map(k => [k[0], -k[1], k[2]]), sonrisa: [[0, 0.8], [w(0, 4), 1.5]], toca: ['tar0'] });
G('dir0', 0, w(1, 0), 380, 310, [[0, 'de_pie'], [w(0, 2), 'ofrecer'], [w(0, 9), 'encoger']], { dir: -1, color: 'claro', sonrisa: 0.8 });
E.obj('boca0', 'bocadillo', { t0: w(0, 2), t1: w(1, 0), sale: 0.2, x: 310, y: -480, w: 300, h: 70, texto: 'Enhorabuena, jefe.', size: 26, pop: true, on: 1, caja: [-150, -35, 300, 96] });
E.sfx(0.05, 'fill'); E.sfx(w(0, 2), 'fill'); E.golpe(w(0, 4) + 0.2, 0.05); E.temblor(w(0, 11), 8, 0.3);

// 1: «Se llama principio de Dilbert, por un personaje de cómic. Lo formuló su dibujante en 1995»
R('dil1', 'PRINCIPIO DE DILBERT', w(1, 1), w(2, 0), 130, -480, 36);
E.obj('chD', 'chispas', { t0: w(1, 2), t1: w(1, 2) + 0.8, x: 130, y: -480, r0: 200, r1: 290, inspeccion: false }); E.golpe(w(1, 2), 0.05); E.destello(w(1, 2), 0.1);
E.obj('vin1', 'vineta', { t0: w(1, 5), t1: w(3, 0), sale: 0.2, x: 140, y: [[0, -200], [w(2, 0), -200], [w(2, 0) + 0.4, -380, 'inout']], pop: true, p: [[w(1, 5), 0.2], [w(1, 7), 1, 'out']], caja: [-150, -100, 300, 200] });
K('an1', w(1, 10), w(2, 0), 140, -370, 72, 230, [[w(1, 10), 1950], [w(1, 15) + 0.4, 1995, 'out']]);
E.sfx(w(1, 5), 'fill'); E.golpe(w(1, 15) + 0.4, 0.03);
// 2: «Empezó como una broma, y mucha gente vio en ella a su jefe»
[-60, 90, 240, 390].forEach((x, i) => G('ge' + i, w(2, 1) + i * 0.15, w(3, 0), x, 220, [[0, 'de_pie'], [w(2, 3), 'celebrar'], [w(2, 7), i % 2 ? 'senalar' : 'manos_cabeza']], { sonrisa: [[0, 1.2], [w(2, 7), 0], [w(2, 12), -0.6]] }));
E.sfx(w(2, 1), 'fill'); E.temblor(w(2, 12), 6, 0.25);

[0, 1, 2].forEach(i => { const a = w(3, 0) + 0.1 + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 30 + i * 120, y: -440, r: 40, n: '!', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 0.4]], caja: [-40, -40, 80, 80] }); });
E.destello(wf(3, -1), 0.12);
G('jef3', w(3, 2), N[0].T - 0.05, 300, 300, [[0, 'encoger'], [w(3, 5), 'de_pie']], { dir: -1 });
R('asi3', '¿TU JEFE ES ASÍ?', w(3, 2), N[0].T - 0.05, 50, -340, 30, CLARO);

// ---------- 1 · por escrito ----------
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'preg1' });
E.figura('yo1', { t0: N[0].S - 0.1, t1: fin(1), x: YX, talla: TALLA, cara: true, poses: [[0, 'de_pie'], [w(4, 3), 'senalar'], [w(5, 4), 'ofrecer'], [w(5, 13), 'celebrar']], sonrisa: [[0, 0.6], [w(5, 13), 1.4]] });
R('preg1', 'TODO, POR ESCRITO', N[0].S - 0.1, fin(1), 140, -480, 38, AM, { sobrevive: true });
E.obj('cor1', 'correo', { t0: w(4, 3), t1: fin(1), sale: 0.2, x: [[0, 120], [w(5, 12), 120], [w(5, 13) + 0.2, 40, 'inout']], y: -310, pop: true, n: [[w(5, 0), 0], [w(5, 12) + 0.2, 3, 'lin']], caja: [-150, -110, 300, 220] });
G('jef5', w(5, 13), fin(1), 370, 300, [[0, 'senalar'], [w(5, 16), 'apartarse']], { dir: -1, sonrisa: [[0, -0.4], [w(5, 16), -1.2]] });
R('cul5', 'SIN ECHARTE LA CULPA', w(5, 15), fin(1), 50, -140, 26, CLARO);
E.sfx(w(4, 3), 'fill'); E.sfx(w(5, 4), 'fill'); E.sfx(w(5, 8), 'fill'); E.golpe(w(5, 18), 0.04);

// ---------- 2 · dos soluciones ----------
E.numero(2, N[1].T, N[1].S, { desde: 'preg1', hacia: 'preg2' });
E.figura('yo2', { t0: N[1].S - 0.1, t1: fin(2), x: YX, talla: TALLA, cara: true, poses: [[0, 'pensar'], [w(6, 6), 'ofrecer'], [w(7, 1), 'senalar'], [w(7, 12), 'celebrar']], sonrisa: [[0, 0.4], [w(7, 12), 1.4]] });
R('preg2', 'DOS SOLUCIONES', N[1].S - 0.1, fin(2), 140, -480, 42, AM, { sobrevive: true });
E.obj('caA', 'carta', { t0: w(6, 7), t1: fin(2), sale: 0.2, x: -60, y: -300, letra: 'A', pop: true, on: [[w(7, 2), 0], [w(7, 3), 1, 'out']], caja: [-65, -81, 130, 162] });
E.obj('caB', 'carta', { t0: w(6, 7) + 0.25, t1: fin(2), sale: 0.2, x: 95, y: -300, letra: 'B', pop: true, on: 0, luz: [[0, 1], [w(7, 3), 1], [w(7, 4), 0.45]], caja: [-65, -81, 130, 162] });
G('jef6', w(6, 3), fin(2), 340, 310, [[0, 'manos_cabeza'], [w(6, 7), 'pensar'], [w(7, 10), 'levantar']], { dir: -1, sonrisa: [[0, -1], [w(6, 7), 0], [w(7, 10), 1.2]] });
R('tuya7', 'LA TUYA', w(7, 3), fin(2), -60, -190, 26, AM);
E.obj('boca7', 'bocadillo', { t0: w(7, 9), t1: fin(2), sale: 0.2, x: 320, y: -400, w: 200, h: 66, texto: 'Sí, la A.', size: 28, pop: true, on: 1, caja: [-100, -33, 200, 90] });
E.sfx(w(6, 7), 'fill'); E.sfx(w(6, 7) + 0.25, 'fill'); E.golpe(w(7, 3), 0.04); E.destello(w(7, 12), 0.08);

// ---------- 3 · que más gente sepa lo que haces ----------
E.numero(3, N[2].T, N[2].S, { desde: 'preg2', hacia: 'preg3' });
E.figura('yo3', { t0: N[2].S - 0.1, t1: TC, sale: 0.2, x: YX, talla: TALLA, cara: true, poses: [[0, 'de_pie'], [w(8, 4), 'levantar'], [w(9, 0), 'encoger'], [w(9, 6), 'triste']], sonrisa: [[0, 0.8], [w(9, 0), 0], [w(9, 9), -1]] });
R('preg3', 'QUE LO SEPA MÁS GENTE', N[2].S - 0.1, TC, 130, -480, 32, AM, { sobrevive: true });
K('sab8', w(8, 3), TC, 140, -390, 52, 380, [[w(8, 3), 0], [w(8, 8) + 0.3, 5, 'lin'], [w(9, 0), 5], [w(9, 3), 1, 'inout']], { pre: 'LO SABEN: ' });
[-60, 60, 180, 300, 420].forEach((x, i) => G('sa' + i, w(8, 3) + i * 0.2, TC, x, i === 2 ? 290 : 240, [[0, 'de_pie'], [w(8, 7), 'levantar'], [w(9, 0), i === 2 ? 'pensar' : 'de_pie']],
  { luz: i === 2 ? 1 : [[0, 1], [w(9, 0), 1], [w(9, 2), 0.18]], sonrisa: [[0, 0.6], [w(9, 0), 0]] }));
R('dep9', 'DEPENDE SOLO DE ÉL', w(9, 8), TC, 180, -325, 28, ROJO);
E.sfx(w(8, 3), 'fill'); E.sfx(w(9, 1), 'fill'); E.golpe(w(9, 10), 0.04); E.temblor(w(9, 10), 6, 0.25);

// ---------- cierre: resumen y envío ----------
E.obj('rayosC', 'rayos', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(10, 5), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, items: ['Por escrito', 'Dos soluciones', 'Que se sepa'], gap: 280,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [wf(10, -1)], caja: [-410, -60, 820, 200] });
E.obj('confC', 'confeti', { t0: w(10, 5), t1: w(10, 5) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(w(10, 5), 0.22); E.golpe(w(10, 5), 0.04);
E.figura('yoF', { t0: w(11, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(11, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(11, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(11, 11)], vuelo: [[wf(11, -1), 0], [wf(11, -1) + 0.5, 1, 'in']] });
