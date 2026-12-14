// L47 · Método de la avalancha (estilo B; reglas 15, 20, 21, 24), escena hecha a mano el 14-12-2026.
// Idea visual: la deuda de la tarjeta (3.000 €) casi no baja; de cada cuota de 60 €, 50 se van en intereses y el contador
// de años llega a nueve. La avalancha es una bola que crece. Punto 1: tres deudas en fila, cada una con su interés.
// Punto 2: la más cara se enciende y se vacía más deprisa; las otras pagan el mínimo. Punto 3: la tarjeta queda liquidada,
// su cuota pasa a la siguiente y cada una cae más rápido; la bola crece. Cierre: resumen y envío.
// Regla 20: «Solo pago el mínimo.» va en bocadillo, sin voz.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
const AM = '#e6ce46', GRIS = '#9a9c9b', ROJO = '#e4574f';
const YX = -370, TALLA = 430;

// una deuda en fila: nombre a la izquierda, interés a la derecha y la barra de lo que queda (resto 0..1)
// on 0..1 la enciende (gris → amarillo); pctOn 0..1 muestra el interés; ok 0..1 dibuja el visto de liquidada
E.tipo('deuda', (c, o, t) => {
  const W = o.w || 380, H = o.h || 74, on = E.clamp(E.kf(o.on, t, 0)), r = E.clamp(E.kf(o.resto, t, 1)), po = E.clamp(E.kf(o.pctOn, t, 1)), ok = E.clamp(E.kf(o.ok, t, 0));
  c.fillStyle = C.relleno; lineaObj(c, 4, mix(C.linea, AM, on)); c.beginPath(); c.roundRect(-W / 2, -H / 2, W, H, 18); c.fill(); c.stroke();
  if (r > 0) { c.save(); c.beginPath(); c.roundRect(-W / 2 + 8, -H / 2 + 8, (W - 16) * r, H - 16, 12); c.clip();
    c.fillStyle = mix('#3a4540', '#8a7420', on); c.fillRect(-W / 2, -H / 2, W, H); c.restore(); }
  texto(c, o.nombre, -W / 2 + 26, 2, 28, mix('#c9ccca', '#fff3b8', on), 700, 'left', false, 'middle', 3);
  if (po > 0) { c.save(); c.globalAlpha *= po; texto(c, o.pct, W / 2 - 24, 2, 30, o.caro ? ROJO : mix('#c9ccca', AM, on), 700, 'right', false, 'middle', 2); c.restore(); }
  if (ok > 0) check(c, W / 2 + 40, 0, 40, ok, AM, 7);
});
// cuota partida: de 60 €, la parte roja son intereses y la amarilla, deuda (p 0..1 la dibuja)
E.tipo('cuota', (c, o, t) => {
  const W = o.w || 420, H = o.h || 56, p = E.clamp(E.kf(o.p, t, 1)), k = o.k || 50 / 60;
  c.fillStyle = C.relleno; lineaObj(c, 4, C.linea); c.beginPath(); c.roundRect(-W / 2, -H / 2, W, H, H / 2); c.fill(); c.stroke();
  const iw = (W - 16) * k * E.clamp(p * 1.4), dw = (W - 16) * (1 - k) * E.clamp(p * 1.4 - 0.4);
  c.fillStyle = ROJO; c.beginPath(); c.roundRect(-W / 2 + 8, -H / 2 + 8, Math.max(1, iw), H - 16, (H - 16) / 2); c.fill();
  if (dw > 1) { c.fillStyle = AM; c.beginPath(); c.roundRect(-W / 2 + 8 + (W - 16) * k + 4, -H / 2 + 8, dw - 4, H - 16, (H - 16) / 2); c.fill(); }
  texto(c, 'INTERESES', -W / 2 + 8 + (W - 16) * k / 2, H / 2 + 28, 22, ROJO, 700, 'center', false, 'middle', 3);
  texto(c, 'DEUDA', W / 2 - (W - 16) * (1 - k) / 2 - 8, H / 2 + 28, 22, AM, 700, 'center', false, 'middle', 3);
});

E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.2 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(4, 0), gap: 70, y: 360 } });

const N = [5, 7, 9].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(11, 0) - 0.1;
const FX = 130, FY = [-430, -320, -210];   // filas de las deudas
const FILAS = [{ n: 'TARJETA', p: '20 %', caro: true }, { n: 'COCHE', p: '7 %' }, { n: 'MÓVIL', p: '12 %' }];

E.camara([
  [0, [0, -380, 1.04]], [w(0, 7), [10, -390, 1.07]], [w(0, 15), [0, -385, 1.05]], [w(1, 0), [-5, -380, 1.03]], [w(1, 10), [5, -390, 1.06]],
  [w(2, 0), [0, -380, 1.03]], [w(2, 9), [-5, -390, 1.06]], [w(3, 0), [0, -380, 1.03]], [w(3, 7), [10, -390, 1.06]], [w(4, 0), [0, -385, 1.04]], [N[0].T, [5, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(6, 0), [10, -385, 1.04]], [w(6, 10), [-10, -385, 1.06]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(8, 0), [-10, -385, 1.04]], [w(8, 8), [10, -390, 1.07]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(10, 0), [-10, -385, 1.04]], [w(10, 14), [10, -390, 1.07]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// ---------- gancho ----------
// 0: Debes(0) 3.000(1) euros(2) en(3) la(4) tarjeta(5) al(6) 20(7) %(8) de(9) interés(10) Pagas(11) 60(12) al(13) mes(14) y(15) la(16) deuda(17) casi(18) no(19) baja(20)
// 1: De(0) esos(1) 60(2) unos(3) 50(4) son(5) intereses(6) A(7) ese(8) ritmo(9) tardas(10) nueve(11) años(12) en(13) pagarla(14)
// 2: Para(0) salir(1) de(2) ahí(3) hay(4) un(5) orden(6) se(7) llama(8) método(9) de(10) la(11) avalancha(12)
// 3: Consiste(0) en(1) pagar(2) primero(3) la(4) deuda(5) que(6) más(7) intereses(8) te(9) cobra(10)
// 4: Se(0) hace(1) en(2) tres(3) pasos(4)
E.figura('yo', { t0: 0, t1: N[0].T, sale: 0.25, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(0, 1), 'senalar'], [w(0, 11), 'ofrecer'], [w(0, 17), 'encoger'], [w(1, 0), 'pensar'], [w(1, 4), 'senalar'], [w(1, 10), 'manos_cabeza'],
    [w(2, 0), 'de_pie'], [w(2, 5), 'ofrecer'], [w(2, 12), 'celebrar'], [w(3, 0), 'senalar'], [w(4, 0), 'pensar'], [w(4, 2), 'senalar']],
  sonrisa: [[0, 0.2], [w(0, 17), -0.8], [w(1, 4), -0.6], [w(1, 10), -1.4], [w(2, 5), 0.4], [w(2, 12), 1.4], [w(3, 0), 0.6]] });
E.obj('tarj0', 'tarjeta', { t0: w(0, 3), t1: w(2, 0), sale: 0.2, x: 0, y: -230, w: 220, h: 136, pop: true, on: 1, rot: [[w(0, 3), -0.25], [w(0, 5), 0.06]], caja: [-120, -76, 240, 152] });
E.obj('deuda0', 'contador', { t0: w(0, 1), t1: w(2, 0), sale: 0.2, x: 245, y: -460, size: 80, suf: ' €', col: ROJO, pop: true,
  v: [[w(0, 1), 0], [w(0, 2) + 0.3, 3000, 'out'], [w(0, 15), 3000], [w(0, 20) + 0.6, 2990, 'inout']], caja: [-190, -46, 380, 92] });
E.obj('int0', 'rotulo', { t0: w(0, 7), t1: w(1, 0), sale: 0.2, x: 245, y: -380, texto: 'AL 20 %', size: 34, col: ROJO, peso: 700, pop: true, caja: [-80, -20, 160, 40] });
E.sfx(w(0, 1), 'fill');
E.obj('pago0', 'contador', { t0: w(0, 11), t1: w(1, 0), sale: 0.2, x: 280, y: -230, size: 50, pre: '−', suf: ' €', col: 'txt', pop: true,
  v: [[w(0, 12), 0], [w(0, 12) + 0.3, 60, 'out']], caja: [-110, -30, 220, 60] });
E.obj('boca', 'bocadillo', { t0: w(0, 15), t1: w(1, 3), sale: 0.2, x: -125, y: -480, w: 300, h: 76, texto: 'Solo pago el mínimo.', size: 27, pop: true,
  on: [[w(0, 15), 0], [w(0, 15) + 0.3, 1]], caja: [-150, -38, 300, 102] });
E.temblor(w(0, 19), 8, 0.3);
// «De esos 60, unos 50 son intereses»
E.obj('cuota1', 'cuota', { t0: w(1, 0), t1: w(2, 0), sale: 0.2, x: 120, y: -120, w: 420, h: 56, pop: true, p: [[w(1, 1), 0], [w(1, 6) + 0.3, 1, 'out']], caja: [-210, -28, 420, 100] });
E.sfx(w(1, 2), 'fill');
E.obj('anios1', 'contador', { t0: w(1, 9), t1: w(2, 0), sale: 0.2, x: 270, y: -300, size: 60, suf: ' AÑOS', miles: false, col: ROJO, pop: true,
  v: [[w(1, 10), 0], [w(1, 12) + 0.4, 9, 'out']], caja: [-140, -34, 280, 68] });
E.temblor(w(1, 12) + 0.4, 10, 0.35); E.golpe(w(1, 12) + 0.4, 0.04);
// «método de la avalancha»: una bola que crece
E.obj('rotNombre', 'rotulo', { t0: w(2, 7), t1: w(3, 0), sale: 0.2, x: 130, y: -470, texto: 'MÉTODO DE LA AVALANCHA', size: 36, col: AM, peso: 700, pop: true, caja: [-250, -22, 500, 44] });
E.obj('bola2', 'bola', { t0: w(2, 4), t1: w(3, 0), sale: 0.2, x: [[w(2, 4), -40], [w(2, 12) + 0.4, 200, 'inout']], y: [[w(2, 4), -30], [w(2, 12) + 0.4, -110, 'inout']],
  r: [[w(2, 4), 20], [w(2, 12) + 0.4, 110, 'inout']], rot: [[w(2, 4), 0], [w(2, 12) + 0.4, 6]], pop: true, caja: [-110, -110, 220, 220] });
E.obj('chNombre', 'chispas', { t0: w(2, 12), t1: w(2, 12) + 0.8, x: 130, y: -470, r0: 220, r1: 330, inspeccion: false });
E.golpe(w(2, 12), 0.05); E.destello(w(2, 12), 0.1); E.sfx(w(2, 4), 'whoosh');
// «pagar primero la que más intereses te cobra»
FILAS.forEach((f, i) => E.obj('g3' + i, 'deuda', { t0: w(3, 0) + i * 0.12, t1: w(4, 0), sale: 0.2, x: FX, y: FY[i], nombre: f.n, pct: f.p, caro: f.caro, pop: true,
  on: i === 0 ? [[w(3, 7), 0], [w(3, 8) + 0.3, 1]] : 0, caja: [-190, -37, 380, 74] }));
E.sfx(w(3, 7), 'fill');
// «Tres pasos»
[0, 1, 2].forEach(i => { const a = w(4, 0) + 0.3 + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 30 + i * 120, y: -460, r: 40, n: '€', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(4, -1), 1], [wf(4, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(4, -1), 1], [wf(4, -1) + 0.3, 0.4]], caja: [-40, -40, 80, 80] }); });
E.destello(wf(4, -1), 0.12);

// ---------- 1 · pon todas tus deudas en una lista ----------
// 5: El(0) primero(1) pon(2) todas(3) tus(4) deudas(5) en(6) una(7) lista(8)
// 6: La(0) tarjeta(1) el(2) préstamo(3) del(4) coche(5) el(6) móvil(7) a(8) plazos(9) Cada(10) una(11) con(12) su(13) interés(14) al(15) lado(16)
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'd10' });
E.figura('yo1', { t0: N[0].S - 0.1, t1: fin(1), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(5, 2), 'escribir'], [w(6, 0), 'senalar'], [w(6, 10), 'escribir'], [w(6, 14), 'celebrar']],
  sonrisa: [[0, 0.4], [w(5, 2), 0.6], [w(6, 14), 1.2]] });
const ENTRA = [w(6, 1), w(6, 5), w(6, 7)];
FILAS.forEach((f, i) => { E.obj('d1' + i, 'deuda', { t0: i === 0 ? N[0].S - 0.1 : ENTRA[i], t1: fin(1), sale: 0.2, x: FX, y: FY[i], nombre: f.n, pct: f.p, caro: f.caro, pop: true, sobrevive: i === 0,
  pctOn: [[w(6, 12) + i * 0.15, 0], [w(6, 14) + i * 0.15, 1]], resto: i === 0 ? [[0, 0], [ENTRA[0], 0], [ENTRA[0] + 0.4, 1, 'out']] : [[ENTRA[i], 0], [ENTRA[i] + 0.4, 1, 'out']], caja: [-190, -37, 380, 74] });
  E.sfx(ENTRA[i], 'fill'); });
E.obj('rotLista', 'rotulo', { t0: w(5, 6), t1: fin(1), sale: 0.2, x: FX, y: -110, texto: 'TUS DEUDAS', size: 30, col: GRIS, peso: 700, pop: true, caja: [-100, -18, 200, 36] });

// ---------- 2 · paga el mínimo en todas menos en una ----------
// 7: El(0) segundo(1) paga(2) el(3) mínimo(4) en(5) todas(6) menos(7) en(8) una(9)
// 8: Y(0) a(1) esa(2) la(3) que(4) más(5) intereses(6) tiene(7) dale(8) todo(9) lo(10) que(11) te(12) sobre(13) a(14) final(15) de(16) mes(17)
E.numero(2, N[1].T, N[1].S, { desde: 'd10', hacia: 'd20' });
E.figura('yo2', { t0: N[1].S - 0.1, t1: fin(2), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(7, 2), 'ofrecer'], [w(7, 7), 'senalar'], [w(8, 2), 'senalar'], [w(8, 8), 'meter'], [w(8, 15), 'celebrar']],
  sonrisa: [[0, 0.4], [w(7, 7), 0.8], [w(8, 8), 1], [w(8, 15), 1.5]] });
FILAS.forEach((f, i) => E.obj('d2' + i, 'deuda', { t0: N[1].S - 0.1 + i * 0.1, t1: fin(2), x: FX, y: FY[i], nombre: f.n, pct: f.p, caro: f.caro, pop: true, sobrevive: i === 0,
  on: i === 0 ? [[w(7, 7), 0], [w(7, 9) + 0.3, 1]] : 0,
  resto: i === 0 ? [[0, 1], [w(8, 8), 1], [w(8, 17) + 0.3, 0.45, 'inout']] : [[0, 1], [w(7, 3), 1], [w(7, 4) + 0.4, 0.95, 'out']], caja: [-190, -37, 380, 74] }));
['MÍNIMO', 'MÍNIMO'].forEach((s, i) => E.obj('min' + i, 'rotulo', { t0: w(7, 4) + i * 0.12, t1: fin(2), sale: 0.2, x: FX + 270, y: FY[i + 1], texto: s, size: 24, col: GRIS, peso: 700, pop: true, caja: [-60, -15, 120, 30] }));
E.obj('extra2', 'contador', { t0: w(8, 8), t1: fin(2), sale: 0.2, x: FX, y: -110, size: 54, pre: '+', suf: ' €', pop: true,
  v: [[w(8, 9), 0], [w(8, 17) + 0.3, 200, 'out']], caja: [-120, -32, 240, 64] });
E.sfx(w(8, 8), 'fill');
[0, 1, 2, 3].forEach(i => E.obj('vuela' + i, 'moneda', { t0: w(8, 9) + i * 0.35, t1: w(8, 9) + i * 0.35 + 0.55, r: 22, n: '€', inspeccion: false,
  x: [[w(8, 9) + i * 0.35, -250], [w(8, 9) + i * 0.35 + 0.5, FX, 'in']], y: [[w(8, 9) + i * 0.35, -300], [w(8, 9) + i * 0.35 + 0.5, FY[0], 'in']] }));

// ---------- 3 · cuando liquides una, pasa a la siguiente ----------
// 9: El(0) tercero(1) cuando(2) liquides(3) una(4) pasa(5) a(6) la(7) siguiente(8)
// 10: Lo(0) que(1) pagabas(2) por(3) la(4) que(5) has(6) liquidado(7) se(8) lo(9) sumas(10) a(11) la(12) siguiente(13) Cada(14) deuda(15) cae(16) más(17)
//     rápido(18) que(19) la(20) anterior(21) por(22) eso(23) se(24) llama(25) avalancha(26)
E.numero(3, N[2].T, N[2].S, { desde: 'd20', hacia: 'd3x0' });
E.figura('yo3', { t0: N[2].S - 0.1, t1: TC, sale: 0.2, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(9, 2), 'meter'], [w(9, 5), 'senalar'], [w(10, 0), 'ofrecer'], [w(10, 10), 'meter'], [w(10, 14), 'senalar'], [w(10, 24), 'celebrar']],
  sonrisa: [[0, 0.4], [w(9, 3), 1.2], [w(10, 10), 0.8], [w(10, 24), 1.6]] });
// orden de caída: tarjeta (20 %), móvil (12 %), coche (7 %)
const C0 = w(9, 3), C1 = w(10, 13), C2 = w(10, 21);
const CAE = [[C0 - 0.6, C0 + 0.3], [C1 - 0.9, C1 + 0.3], [C2 - 0.6, C2 + 0.2]];
const ORD = [0, 2, 1];
FILAS.forEach((f, i) => { const k = ORD.indexOf(i), [a, b] = CAE[k];
  E.obj('d3x' + i, 'deuda', { t0: N[2].S - 0.1 + i * 0.1, t1: TC, x: FX, y: FY[i], nombre: f.n, pct: f.p, caro: f.caro, pop: true,
    on: k === 0 ? 1 : [[a - 0.3, 0], [a, 1]], resto: k === 0 ? [[0, 0.45], [a, 0.45], [b, 0, 'in']] : [[0, 0.95], [a, 0.95], [b, 0, 'in']],
    ok: [[b, 0], [b + 0.3, 1]], caja: [-190, -37, 460, 74] });
  E.sfx(b, 'fill'); });
E.obj('liq3', 'rotulo', { t0: C0 + 0.3, t1: w(10, 0), sale: 0.2, x: FX, y: -110, texto: 'LIQUIDADA', size: 34, col: AM, peso: 700, pop: true, caja: [-110, -20, 220, 40] });
E.obj('cuota3', 'contador', { t0: w(10, 2), t1: TC, sale: 0.2, x: FX, y: -110, size: 54, suf: ' € AL MES', miles: false, pop: true,
  v: [[w(10, 2), 200], [w(10, 10), 200], [w(10, 13), 260, 'out'], [w(10, 21) - 0.3, 260], [w(10, 21), 300, 'out']], caja: [-180, -32, 360, 64] });
E.obj('bola3', 'bola', { t0: w(10, 22), t1: TC, sale: 0.2, x: 400, y: -100, r: [[w(10, 22), 20], [w(10, 26) + 0.3, 55, 'out']], rot: [[w(10, 22), 0], [w(10, 26), 3]], pop: true, caja: [-55, -55, 110, 110] });
E.obj('ch3', 'chispas', { t0: w(10, 26), t1: w(10, 26) + 0.8, x: 400, y: -100, r0: 80, r1: 160, inspeccion: false });
E.golpe(w(10, 26), 0.04);

// ---------- cierre: resumen y envío ----------
// 11: Pagar(0) solo(1) el(2) mínimo(3) es(4) justo(5) lo(6) que(7) el(8) banco(9) espera(10) que(11) hagas(12)
// 12: Mándaselo(0) a(1) ese(2) amigo(3) que(4) paga(5) el(6) mínimo(7) de(8) la(9) tarjeta(10) cada(11) mes(12)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(12, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(11, 6), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(12, 0), capa: 'pantalla', x: 540, y: 960, items: ['Lista', 'La más cara', 'Encadena'], gap: 270,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [w(11, 12)], caja: [-400, -60, 800, 200] });
E.obj('confC', 'confeti', { t0: wf(11, -1), t1: wf(11, -1) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(wf(11, -1), 0.22); E.golpe(wf(11, -1), 0.04);
E.figura('yoF', { t0: w(12, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(12, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(12, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(12, 12)], vuelo: [[wf(12, -1), 0], [wf(12, -1) + 0.5, 1, 'in']] });
