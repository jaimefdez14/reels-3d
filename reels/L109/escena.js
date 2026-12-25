// L109 · Bloqueo de producción (estilo B; reglas 15, 20, 21, 24), escena hecha a mano el 25-12-2026.
// Idea visual: una idea es una bombilla. En la reunión solo se enciende una y se apaga; por separado, se enciende una
// encima de cada cabeza. Mientras uno habla, a los demás se les apaga. 1958 rueda y las barras comparan (sin cifra: las
// barras son ilustrativas). Punto 1: hojas que se rellenan y diez minutos. Punto 2: la hoja «del jefe» no se toca.
// Punto 3: solos para buscar, juntos para elegir. «Venga, ideas.» va en bocadillo (regla 20).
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
  [0, [0, -380, 1.06]], [mitad(0), [-10, -388, 1.06]], [w(1, 0), [-5, -380, 1.03]], [mitad(1), [5, -390, 1.06]], [w(2, 0), [0, -380, 1.03]], [mitad(2), [-5, -390, 1.06]],
  [w(3, 0), [0, -385, 1.04]], [N[0].T, [5, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(5, 0), [10, -385, 1.04]], [mitad(5), [-5, -385, 1.05]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(7, 0), [-10, -385, 1.04]], [mitad(7), [10, -390, 1.05]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(9, 0), [-10, -385, 1.04]], [mitad(9), [10, -390, 1.05]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// bombilla; on 0..1
E.tipo('bombilla', (c, o, t) => {
  const on = cl(E.kf(o.on, t, 1)), r = o.r || 30;
  if (on > 0.02) { const g = c.createRadialGradient(0, 0, r * 0.4, 0, 0, r * 2); g.addColorStop(0, `rgba(230,206,70,${0.45 * on})`); g.addColorStop(1, 'rgba(230,206,70,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r * 2, 0, 7); c.fill(); }
  c.fillStyle = on > 0.5 ? AM : '#2c3431'; lineaObj(c, 4, on > 0.5 ? AM : '#7d8a83'); c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.stroke();
  c.fillStyle = CLARO; c.beginPath(); c.roundRect(-r * 0.42, r * 0.95, r * 0.84, r * 0.5, 4); c.fill();
});
// hoja con líneas que se escriben (p 0..1); col: borde
E.tipo('hoja', (c, o, t) => {
  const p = cl(E.kf(o.p, t, 1)); c.fillStyle = '#eceeec'; c.beginPath(); c.roundRect(-42, -54, 84, 108, 8); c.fill();
  if (o.marca && E.kf(o.marca, t, 0) > 0) { lineaObj(c, 7 * cl(E.kf(o.marca, t, 0)), o.col || AM); c.beginPath(); c.roundRect(-46, -58, 92, 116, 10); c.stroke(); }
  for (let i = 0; i < 4; i++) { const k = cl(p * 4 - i); if (k > 0) { lineaObj(c, 6, '#6d7672'); c.beginPath(); c.moveTo(-28, -32 + i * 22); c.lineTo(-28 + 56 * k * (i === 3 ? 0.6 : 1), -32 + i * 22); c.stroke(); } }
});
const B = (id, t0, t1, x, y, on, o = {}) => E.obj(id, 'bombilla', Object.assign({ t0, t1, sale: 0.2, x, y, on, pop: true, caja: [-32, -32, 64, 78] }, o));

// ---------- gancho ----------
const tS = w(0, 7);
E.figura('yo', { t0: 0, t1: N[0].T, sale: 0.25, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'pensar'], [w(0, 3), 'encoger'], [w(0, 9), 'celebrar'], [w(1, 0), 'senalar'], [w(1, 8), 'pensar'], [w(1, 12), 'manos_cabeza'], [w(2, 0), 'senalar'], [w(2, 9), 'ofrecer'], [w(3, 0), 'senalar']],
  sonrisa: [[0, 0.2], [w(0, 3), -0.6], [w(0, 9), 1.4], [w(1, 8), 0], [w(1, 12), -1], [w(2, 0), 0.8]] });
[-110, 110, 340].forEach((x, i) => G('g0' + i, 0, w(1, 0), x, 290, [[0, i === 2 ? 'ofrecer' : 'pensar'], [w(0, 3), 'encoger'], [tS + i * 0.15, 'de_pie'], [w(0, 11), 'celebrar']], { dir: i === 2 ? -1 : 1, sonrisa: [[0, 0], [w(0, 11), 1.2]] }));
E.obj('boca0', 'bocadillo', { t0: 0.05, t1: w(0, 4), sale: 0.15, x: 270, y: -440, w: 250, h: 72, texto: 'Venga, ideas.', size: 28, pop: true, on: 1, caja: [-125, -36, 250, 98] });
B('b0u', 0, tS, 0, -400, [[0, 1], [w(0, 4), 1], [w(0, 4) + 0.25, 0]], { r: 38, caja: [-40, -40, 80, 95] });
E.sfx(w(0, 4), 'fill'); E.temblor(w(0, 4), 8, 0.3);
[-110, 110, 340].forEach((x, i) => B('b0' + i, tS + 0.1 + i * 0.28, w(1, 0), x, -390, 1));
B('b0y', tS + 0.95, w(1, 0), -230, -470, 1);
E.obj('ch0', 'chispas', { t0: tS + 1, t1: tS + 1.8, x: 110, y: -390, r0: 60, r1: 150, inspeccion: false }); E.golpe(tS + 1, 0.04);

// 1: «Se llama bloqueo de producción: mientras uno habla, los demás esperan y se les va la idea»
R('bp1', 'BLOQUEO DE PRODUCCIÓN', w(1, 1), w(2, 0), 130, -480, 34);
E.obj('chB', 'chispas', { t0: w(1, 2), t1: w(1, 2) + 0.8, x: 130, y: -480, r0: 200, r1: 290, inspeccion: false }); E.golpe(w(1, 2), 0.05); E.destello(w(1, 2), 0.1);
[-60, 150, 350].forEach((x, i) => G('g1' + i, w(1, 3) + i * 0.12, w(2, 0), x, 270, [[0, 'de_pie'], [w(1, 6), i === 0 ? 'ofrecer' : 'de_pie'], [w(1, 9), i === 0 ? 'senalar' : 'pensar'], [w(1, 14), i === 0 ? 'ofrecer' : 'encoger']], { sonrisa: i === 0 ? 1 : [[0, 0.3], [w(1, 13), -1]] }));
E.obj('boca1', 'bocadillo', { t0: w(1, 6), t1: w(2, 0), sale: 0.2, x: -60, y: -370, w: 170, h: 62, texto: 'Bla, bla…', size: 28, pop: true, on: 1, caja: [-85, -31, 170, 86] });
[150, 350].forEach((x, i) => B('b1' + i, w(1, 8) + i * 0.15, w(2, 0), x, -350, [[0, 1], [w(1, 13) + i * 0.3, 1], [w(1, 13) + i * 0.3 + 0.3, 0]]));
E.sfx(w(1, 13), 'fill'); E.sfx(w(1, 13) + 0.3, 'fill');

// 2: «En 1958 lo comprobaron en Yale: pensando por separado salieron más ideas que en grupo»
K('an2', w(2, 0), w(3, 0), 140, -460, 60, 420, [[w(2, 0), 1900], [w(2, 1) + 0.4, 1958, 'out']], { pre: 'YALE, ' });
E.golpe(w(2, 1) + 0.4, 0.03);
E.obj('sep2', 'relleno', { t0: w(2, 2), t1: w(3, 0), sale: 0.2, x: 140, y: -300, w: 440, h: 50, rotulo: 'POR SEPARADO', f: [[w(2, 6), 0], [w(2, 10) + 0.3, 0.92, 'out']], caja: [-220, -60, 440, 86] });
E.obj('gru2', 'relleno', { t0: w(2, 4), t1: w(3, 0), sale: 0.2, x: 140, y: -160, w: 440, h: 50, rotulo: 'EN GRUPO', f: [[w(2, 12), 0], [w(2, 14) + 0.2, 0.5, 'out']], caja: [-220, -60, 440, 86] });
E.sfx(w(2, 6), 'fill'); E.sfx(w(2, 12), 'fill');

[0, 1, 2].forEach(i => { const a = w(3, 0) + 0.1 + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 30 + i * 120, y: -440, r: 40, n: '!', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 0.4]], caja: [-40, -40, 80, 80] }); });
E.destello(wf(3, -1), 0.12);
R('cam3', 'TU PRÓXIMA REUNIÓN', w(3, 2), N[0].T - 0.05, 140, -270, 34, CLARO);

// ---------- 1 · cada uno por su cuenta ----------
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'preg1' });
E.figura('yo1', { t0: N[0].S - 0.1, t1: fin(1), x: YX, talla: TALLA, cara: true, poses: [[0, 'de_pie'], [w(4, 3), 'senalar'], [w(5, 0), 'pensar'], [w(5, 4), 'encoger']], sonrisa: 0.7 });
R('preg1', 'CADA UNO, POR SU CUENTA', N[0].S - 0.1, fin(1), 130, -480, 32, AM, { sobrevive: true });
[20, 180, 340].forEach((x, i) => {
  E.obj('h1' + i, 'hoja', { t0: w(4, 3) + i * 0.15, t1: fin(1), sale: 0.2, x, y: -280, pop: true, p: [[w(4, 5), 0], [w(5, 3) + i * 0.5, 1, 'lin']], caja: [-42, -54, 84, 108] });
  G('g4' + i, w(4, 3) + i * 0.15, fin(1), x, 200, [[0, 'coger'], [w(5, 7), 'de_pie']]); });
K('min5', w(5, 0), fin(1), 140, -400, 48, 220, [[w(5, 0), 0], [w(5, 3) + 0.2, 10, 'lin']], { suf: ' MIN' });
E.sfx(w(4, 3), 'fill'); E.sfx(w(4, 5), 'fill'); E.destello(wf(5, -1), 0.08);

// ---------- 2 · sin decir de quién es ----------
E.numero(2, N[1].T, N[1].S, { desde: 'preg1', hacia: 'preg2' });
E.figura('yo2', { t0: N[1].S - 0.1, t1: fin(2), x: YX, talla: TALLA, cara: true, poses: [[0, 'de_pie'], [w(6, 3), 'encoger'], [w(7, 0), 'senalar'], [w(7, 8), 'apartarse']], sonrisa: [[0, 0.6], [w(7, 8), -0.8]] });
R('preg2', 'SIN DECIR DE QUIÉN ES', N[1].S - 0.1, fin(2), 130, -480, 34, AM, { sobrevive: true });
[0, 170, 340].forEach((x, i) => {
  E.obj('h2' + i, 'hoja', { t0: w(6, 2) + i * 0.15, t1: fin(2), sale: 0.2, x, y: -370, pop: true, p: 1, col: ROJO, marca: i === 1 ? [[w(7, 5), 0], [w(7, 7) + 0.2, 1, 'out']] : 0, caja: [-46, -58, 92, 116] });
  if (i !== 1) G('g6' + i, w(6, 4) + i * 0.1, fin(2), x, 220, [[0, 'pensar'], [w(7, 8), 'apartarse'], [w(7, 11), 'encoger']], { dir: i ? 1 : -1, sonrisa: [[0, 0.3], [w(7, 8), -1]] }); });
R('jef7', 'LA DEL JEFE', w(7, 5), fin(2), 170, -285, 28, ROJO);
R('nad7', 'NADIE LA CRITICA', w(7, 8), fin(2), 170, -242, 22, CLARO);
E.sfx(w(6, 2), 'fill'); E.sfx(w(7, 5), 'fill'); E.temblor(w(7, 10), 8, 0.3);

// ---------- 3 · la reunión, solo para elegir ----------
E.numero(3, N[2].T, N[2].S, { desde: 'preg2', hacia: 'preg3' });
E.figura('yo3', { t0: N[2].S - 0.1, t1: TC, sale: 0.2, x: YX, talla: TALLA, cara: true, poses: [[0, 'de_pie'], [w(8, 2), 'senalar'], [w(9, 0), 'pensar'], [w(9, 7), 'celebrar']], sonrisa: [[0, 0.6], [w(9, 7), 1.4]] });
R('preg3', 'SOLO PARA ELEGIR', N[2].S - 0.1, TC, 140, -480, 40, AM, { sobrevive: true });
[-1, 0, 1].forEach((k, i) => {
  E.obj('h3' + i, 'hoja', { t0: w(8, 3) + i * 0.15, t1: TC, sale: 0.2, x: 150 + k * 170, y: -370, pop: true, p: 1, marca: i === 1 ? [[w(9, 8), 0], [w(9, 9), 1, 'out']] : 0, luz: i === 1 ? 1 : [[0, 1], [w(9, 8), 1], [w(9, 9), 0.35]], caja: [-46, -58, 92, 116] });
  G('g8' + i, w(8, 4) + i * 0.15, TC, [[0, 150 + k * 170], [w(9, 7) - 0.2, 150 + k * 170], [w(9, 7) + 0.4, 150 + k * 105, 'inout']], 200, [[0, 'pensar'], [w(9, 7), 'levantar']], { sonrisa: [[0, 0.3], [w(9, 7), 1.2]] }); });
R('bus9', 'BUSCAR: SOLOS', w(9, 0), w(9, 7) - 0.1, 150, -270, 32, CLARO);
R('ele9', 'ELEGIR: JUNTOS', w(9, 7) + 0.1, TC, 150, -270, 32);
E.obj('ch9', 'chispas', { t0: w(9, 9), t1: w(9, 9) + 0.8, x: 150, y: -370, r0: 70, r1: 150, inspeccion: false });
E.sfx(w(8, 3), 'fill'); E.sfx(w(9, 0), 'fill'); E.golpe(w(9, 9), 0.04);

// ---------- cierre: resumen y envío ----------
E.obj('rayosC', 'rayos', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(10, 7), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, items: ['Por su cuenta', 'Sin nombres', 'Elegir juntos'], gap: 280,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [wf(10, -1)], caja: [-410, -60, 820, 200] });
E.obj('confC', 'confeti', { t0: w(10, 7), t1: w(10, 7) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(w(10, 7), 0.22); E.golpe(w(10, 7), 0.04);
E.figura('yoF', { t0: w(11, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(11, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(11, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(11, 10)], vuelo: [[wf(11, -1), 0], [wf(11, -1) + 0.5, 1, 'in']] });
