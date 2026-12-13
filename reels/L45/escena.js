// L45 · Fondo de emergencia (estilo B; reglas 15, 20, 21, 24), escena hecha a mano el 13-12-2026.
// Idea visual: el coche se estropea (humo), la factura de 800 € sube con los intereses de la tarjeta y el tarro del colchón
// está vacío. Punto 1: los gastos mínimos se apuntan uno a uno y el contador suma hasta 1.500 €; gimnasio y suscripciones
// se tachan. Punto 2: tres pilas, una por mes, y el contador llega a 4.500. Punto 3: el tarro se llena poco a poco, mes a mes,
// hasta 15 meses, y se tapa. Cierre: el coche vuelve a romperse y esta vez paga el tarro: avería, no deuda.
// Regla 20: «Ya ahorraré.» va en bocadillo, sin voz.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
const AM = '#e6ce46', GRIS = '#9a9c9b', ROJO = '#e4574f';
const YX = -370, TALLA = 430;

// coche de lado; humo 0..1 saca nubes grises del capó
E.tipo('coche', (c, o, t) => {
  const W = o.w || 300, hu = E.clamp(E.kf(o.humo, t, 0));
  c.fillStyle = '#3a4540'; c.beginPath(); c.roundRect(-W / 2, -110, W, 70, 22); c.fill();
  c.beginPath(); c.moveTo(-W * 0.3, -110); c.lineTo(-W * 0.18, -170); c.lineTo(W * 0.2, -170); c.lineTo(W * 0.32, -110); c.closePath(); c.fill();
  c.fillStyle = '#121714'; c.beginPath(); c.moveTo(-W * 0.24, -114); c.lineTo(-W * 0.15, -158); c.lineTo(-W * 0.01, -158); c.lineTo(-W * 0.01, -114); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(W * 0.03, -114); c.lineTo(W * 0.03, -158); c.lineTo(W * 0.17, -158); c.lineTo(W * 0.26, -114); c.closePath(); c.fill();
  c.fillStyle = mix('#c9ccca', AM, 0.5); c.beginPath(); c.roundRect(W / 2 - 22, -96, 16, 16, 4); c.fill();
  for (const x of [-W * 0.3, W * 0.3]) { c.fillStyle = '#0b0e0c'; c.beginPath(); c.arc(x, -40, 36, 0, 7); c.fill(); lineaObj(c, 6, '#7d8a83'); c.beginPath(); c.arc(x, -40, 30, 0, 7); c.stroke(); }
  if (hu > 0) for (let i = 0; i < 4; i++) { const k = ((t * 0.9 + i * 0.25) % 1), a = hu * (1 - k);
    c.fillStyle = `rgba(150,156,155,${0.55 * a})`; c.beginPath(); c.arc(W * 0.36 + Math.sin(i * 2 + t * 2) * 10, -120 - k * 120, 18 + k * 26, 0, 7); c.fill(); }
});
// rótulo que se tacha con una línea roja (p 0..1)
E.tipo('tachon', (c, o, t) => {
  const s = o.size || 44, p = E.clamp(E.kf(o.p, t, 0)); texto(c, o.texto, 0, 0, s, o.col || GRIS, 700, 'center', false, 'middle', 4);
  if (p > 0) { const hw = (o.ancho || 200) / 2; lineaObj(c, 8, ROJO); c.beginPath(); c.moveTo(-hw, 2); c.lineTo(-hw + 2 * hw * p, -2); c.stroke(); }
});

E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.2 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(4, 0), gap: 70, y: 360 } });

const N = [5, 7, 9].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(11, 9) - 0.1;

E.camara([
  [0, [0, -380, 1.04]], [w(0, 2), [10, -390, 1.07]], [w(0, 8), [0, -385, 1.05]], [w(1, 0), [-5, -380, 1.03]], [w(1, 7), [5, -390, 1.06]],
  [w(2, 0), [0, -380, 1.03]], [w(2, 6), [-5, -390, 1.06]], [w(3, 0), [0, -380, 1.03]], [w(3, 8), [10, -390, 1.06]], [w(4, 0), [0, -385, 1.04]], [N[0].T, [5, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(6, 0), [10, -385, 1.04]], [w(6, 13), [-10, -385, 1.06]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(8, 0), [-10, -385, 1.04]], [w(8, 10), [10, -390, 1.07]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(10, 0), [-10, -385, 1.04]], [w(10, 17), [10, -390, 1.07]], [w(11, 0), [0, -380, 1.03]], [w(11, 6), [5, -390, 1.06]],
  [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// ---------- gancho ----------
// 0: Se(0) te(1) estropea(2) el(3) coche(4) un(5) martes(6) cualquiera(7) 800(8) euros(9) de(10) taller(11)
// 1: Y(0) acabas(1) pagándolo(2) a(3) plazos(4) con(5) la(6) tarjeta(7) con(8) intereses(9)
// 2: No(0) es(1) mala(2) suerte(3) es(4) que(5) no(6) tienes(7) colchón(8)
// 3: Se(0) llama(1) fondo(2) de(3) emergencia(4) el(5) dinero(6) que(7) solo(8) se(9) toca(10) cuando(11) algo(12) se(13) rompe(14)
// 4: Tres(0) pasos(1) para(2) montarlo(3)
E.figura('yo', { t0: 0, t1: N[0].T, sale: 0.25, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(0, 2), 'manos_cabeza'], [w(0, 8), 'senalar'], [w(1, 0), 'encoger'], [w(1, 2), 'ofrecer'], [w(1, 8), 'triste'],
    [w(2, 0), 'pensar'], [w(2, 4), 'senalar'], [w(3, 0), 'de_pie'], [w(3, 2), 'ofrecer'], [w(3, 11), 'senalar'], [w(4, 0), 'pensar'], [w(4, 2), 'senalar']],
  sonrisa: [[0, 0.6], [w(0, 2), -1.3], [w(1, 2), -0.4], [w(1, 8), -1.2], [w(2, 4), -0.4], [w(3, 2), 0.6], [w(4, 0), 0.6]] });
E.obj('coche0', 'coche', { t0: 0, t1: w(2, 0), sale: 0.25, x: 140, y: 0, w: 320, pop: true,
  humo: [[w(0, 2), 0], [w(0, 2) + 0.4, 1]], caja: [-160, -175, 320, 175] });
E.temblor(w(0, 2), 12, 0.4); E.golpe(w(0, 2), 0.05); E.sfx(w(0, 2), 'whoosh');
E.obj('factura', 'contador', { t0: w(0, 8), t1: w(2, 0), sale: 0.2, x: 210, y: -400, size: 84, suf: ' €', col: ROJO, pop: true,
  v: [[w(0, 8), 0], [w(0, 9) + 0.3, 800, 'out'], [w(1, 8), 800], [w(1, 9) + 0.5, 950, 'out']], caja: [-170, -48, 340, 96] });
E.obj('rotTaller', 'rotulo', { t0: w(0, 10), t1: w(1, 8), sale: 0.2, x: 210, y: -320, texto: 'TALLER', size: 30, col: GRIS, peso: 700, pop: true, caja: [-60, -18, 120, 36] });
E.obj('tarj', 'tarjeta', { t0: w(1, 5), t1: w(2, 0), sale: 0.2, x: -120, y: -250, w: 200, h: 124, pop: true, on: 1, rot: [[w(1, 5), -0.2], [w(1, 7), 0.08]], caja: [-110, -70, 220, 140] });
E.obj('rotInt', 'rotulo', { t0: w(1, 8), t1: w(2, 0), sale: 0.2, x: 210, y: -320, texto: 'CON INTERESES', size: 30, col: ROJO, peso: 700, pop: true, caja: [-120, -18, 240, 36] });
E.sfx(w(1, 8), 'fill');
E.obj('boca', 'bocadillo', { t0: w(1, 0), t1: w(1, 5) - 0.05, sale: 0.2, x: -130, y: -480, w: 240, h: 70, texto: 'Ya ahorraré.', size: 28, pop: true,
  on: [[w(1, 0), 0], [w(1, 0) + 0.3, 1]], caja: [-120, -35, 240, 96] });
// «no tienes colchón»: el tarro está vacío
E.obj('tarro0', 'tarro', { t0: w(2, 0), t1: w(4, 0), sale: 0.25, x: 140, y: 0, w: 200, h: 270, rotulo: 'COLCHÓN', pop: true,
  nivel: [[w(3, 5), 0], [w(3, 9) + 0.4, 0.55, 'out']], caja: [-100, -270, 200, 310] });
E.obj('cero0', 'contador', { t0: w(2, 6), t1: w(3, 0), sale: 0.15, x: 140, y: -360, size: 70, suf: ' €', col: ROJO, pop: true, v: 0, caja: [-90, -40, 180, 80] });
E.temblor(w(2, 8), 10, 0.35);
// «fondo de emergencia»
E.obj('rotNombre', 'rotulo', { t0: w(3, 1), t1: w(4, 0), sale: 0.25, x: 140, y: -400, texto: 'FONDO DE EMERGENCIA', size: 38, col: AM, peso: 700, pop: true, caja: [-230, -22, 460, 44] });
E.obj('chNombre', 'chispas', { t0: w(3, 4), t1: w(3, 4) + 0.8, x: 140, y: -400, r0: 200, r1: 320, inspeccion: false });
E.golpe(w(3, 4), 0.05); E.destello(w(3, 4), 0.1); E.sfx(w(3, 5), 'fill');
// «Tres pasos»
[0, 1, 2].forEach(i => { const a = w(4, 0) + 0.3 + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 30 + i * 120, y: -460, r: 40, n: '€', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(4, -1), 1], [wf(4, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(4, -1), 1], [wf(4, -1) + 0.3, 0.4]], caja: [-40, -40, 80, 80] }); });
E.destello(wf(4, -1), 0.12);

// ---------- 1 · calcula lo mínimo que gastas al mes ----------
// 5: El(0) primero(1) calcula(2) lo(3) mínimo(4) que(5) gastas(6) al(7) mes(8)
// 6: Alquiler(0) comida(1) facturas(2) y(3) transporte(4) lo(5) que(6) pagarías(7) aunque(8) te(9) quedaras(10) sin(11) trabajo(12) El(13) gimnasio(14) y(15)
//    las(16) suscripciones(17) no(18) cuentan(19)
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'minimo' });
E.figura('yo1', { t0: N[0].S - 0.1, t1: fin(1), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(5, 2), 'escribir'], [w(6, 0), 'senalar'], [w(6, 5), 'pensar'], [w(6, 13), 'apartarse'], [w(6, 18), 'senalar']],
  sonrisa: [[0, 0.4], [w(5, 2), 0.6], [w(6, 5), 0], [w(6, 13), 0.4]] });
E.obj('minimo', 'contador', { t0: N[0].S - 0.1, t1: fin(1), x: 130, y: -470, size: 76, suf: ' €', pop: true, sobrevive: true,
  v: [[w(6, 0), 0], [w(6, 0) + 0.3, 700, 'out'], [w(6, 1), 700], [w(6, 1) + 0.3, 1000, 'out'], [w(6, 2), 1000], [w(6, 2) + 0.3, 1250, 'out'], [w(6, 4), 1250], [w(6, 4) + 0.3, 1500, 'out']],
  barrido: [w(6, 7)], caja: [-190, -44, 380, 88] });
E.obj('rotMin', 'rotulo', { t0: w(5, 3), t1: fin(1), sale: 0.2, x: 130, y: -405, texto: 'MÍNIMO AL MES', size: 26, col: GRIS, peso: 700, pop: true, caja: [-110, -16, 220, 32] });
['ALQUILER', 'COMIDA', 'FACTURAS', 'TRANSPORTE'].forEach((s, i) => {
  const a = w(6, [0, 1, 2, 4][i]);
  E.obj('g' + i, 'rotulo', { t0: a, t1: fin(1), sale: 0.2, x: 130, y: -330 + i * 58, texto: s, size: 34, col: AM, peso: 700, pop: true, caja: [-120, -20, 240, 40] });
  E.sfx(a, 'fill'); });
['GIMNASIO', 'SUSCRIPCIONES'].forEach((s, i) => {
  const a = w(6, [14, 17][i]);
  E.obj('x' + i, 'tachon', { t0: a, t1: fin(1), sale: 0.2, x: 130, y: -80 + i * 58, texto: s, size: 30, ancho: 260, pop: true,
    p: [[w(6, 18), 0], [w(6, 19) + 0.3, 1, 'out']], caja: [-135, -18, 270, 36] }); });
E.temblor(w(6, 19), 8, 0.3);

// ---------- 2 · multiplícalo por tres ----------
// 7: El(0) segundo(1) multiplícalo(2) por(3) tres(4)
// 8: Si(0) lo(1) mínimo(2) que(3) gastas(4) son(5) 1.500(6) euros(7) al(8) mes(9) tu(10) colchón(11) es(12) de(13) 4.500(14)
E.numero(2, N[1].T, N[1].S, { desde: 'minimo', hacia: 'total' });
E.figura('yo2', { t0: N[1].S - 0.1, t1: fin(2), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(7, 2), 'levantar'], [w(8, 0), 'senalar'], [w(8, 10), 'ofrecer'], [w(8, 14), 'celebrar']],
  sonrisa: [[0, 0.4], [w(7, 2), 0.8], [w(8, 14), 1.5]] });
E.obj('total', 'contador', { t0: N[1].S - 0.1, t1: fin(2), x: 130, y: -470, size: 84, suf: ' €', pop: true, sobrevive: true,
  v: [[0, 1500], [w(8, 10), 1500], [w(8, 11) + 0.3, 3000, 'out'], [w(8, 12), 3000], [w(8, 14) + 0.3, 4500, 'out']], barrido: [w(8, 14) + 0.3], caja: [-200, -48, 400, 96] });
E.obj('por3', 'rotulo', { t0: w(7, 2), t1: fin(2), sale: 0.2, x: 130, y: -365, texto: '× 3', size: 50, col: AM, peso: 700, pop: true, caja: [-60, -28, 120, 56] });
[0, 1, 2].forEach(i => { const a = i === 0 ? w(8, 6) : w(8, 10 + i);
  E.obj('p' + i, 'pila', { t0: a, t1: fin(2), sale: 0.2, x: -20 + i * 150, y: 0, n: 6, w: 120, hh: 26, pop: true, k: [[a, 0], [a + 0.4, 6, 'out']], caja: [-60, -150, 120, 150] });
  E.obj('m' + i, 'rotulo', { t0: a, t1: fin(2), sale: 0.2, x: -20 + i * 150, y: 40, texto: (i + 1) + (i ? ' MESES' : ' MES'), size: 24, col: GRIS, peso: 700, pop: true, caja: [-60, -15, 120, 30] });
  E.sfx(a, 'fill'); });
E.obj('ch2', 'chispas', { t0: w(8, 14) + 0.3, t1: w(8, 14) + 1.1, x: 130, y: -470, r0: 160, r1: 260, inspeccion: false });
E.golpe(w(8, 14) + 0.3, 0.04);

// ---------- 3 · apártalo poco a poco, el día que cobras ----------
// 9: El(0) tercero(1) apártalo(2) poco(3) a(4) poco(5) el(6) día(7) que(8) cobras(9)
// 10: En(0) una(1) cuenta(2) distinta(3) que(4) no(5) veas(6) cada(7) día(8) Lo(9) que(10) no(11) ves(12) no(13) te(14) lo(15) gastas(16) Con(17) 300(18)
//     euros(19) al(20) mes(21) en(22) quince(23) meses(24) lo(25) tienes(26)
E.numero(3, N[2].T, N[2].S, { desde: 'total', hacia: 'tarro3' });
E.figura('yo3', { t0: N[2].S - 0.1, t1: w(11, 0) + 0.1, sale: 0.2, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(9, 2), 'meter'], [w(9, 6), 'celebrar'], [w(10, 0), 'senalar'], [w(10, 9), 'apartarse'], [w(10, 17), 'meter'], [w(10, 25), 'celebrar']],
  sonrisa: [[0, 0.4], [w(9, 2), 0.8], [w(10, 9), 0.4], [w(10, 17), 0.8], [w(10, 25), 1.6]] });
E.obj('tarro3', 'tarro', { t0: N[2].S - 0.1, t1: w(11, 0) + 0.1, sale: 0.2, x: 120, y: 0, w: 200, h: 270, rotulo: 'COLCHÓN', pop: true,
  nivel: [[w(9, 2), 0], [w(9, 5) + 0.3, 0.1, 'out'], [w(10, 17), 0.1], [w(10, 24) + 0.4, 1, 'lin']], tapa: [[w(10, 4), 0], [w(10, 6) + 0.3, 1, 'out']], caja: [-100, -270, 200, 310] });
E.sfx(w(9, 2), 'fill'); E.sfx(w(10, 17), 'fill');
E.obj('cobro', 'rotulo', { t0: w(9, 6), t1: w(10, 0), sale: 0.2, x: 120, y: -330, texto: 'DÍA DE COBRO', size: 32, col: AM, peso: 700, pop: true, caja: [-120, -20, 240, 40] });
E.obj('rotOtra', 'rotulo', { t0: w(10, 1), t1: w(10, 17), sale: 0.2, x: 120, y: -330, texto: 'OTRA CUENTA', size: 32, col: GRIS, peso: 700, pop: true, caja: [-120, -20, 240, 40] });
E.obj('mes3', 'contador', { t0: w(10, 17), t1: w(11, 0) + 0.1, sale: 0.2, x: 120, y: -340, size: 54, suf: ' MESES', miles: false, col: 'txt', pop: true,
  v: [[w(10, 18), 0], [w(10, 24) + 0.4, 15, 'lin']], caja: [-140, -30, 280, 60] });
E.obj('acum3', 'contador', { t0: w(10, 17), t1: w(11, 0) + 0.1, sale: 0.2, x: 120, y: -440, size: 70, suf: ' €', pop: true,
  v: [[w(10, 18), 300], [w(10, 24) + 0.4, 4500, 'lin']], barrido: [w(10, 25)], caja: [-170, -40, 340, 80] });
E.obj('ch3', 'chispas', { t0: w(10, 25), t1: w(10, 25) + 0.8, x: 120, y: -130, r0: 140, r1: 240, inspeccion: false });
E.golpe(w(10, 25), 0.04);

// ---------- cierre: el coche se rompe otra vez y paga el tarro ----------
// 11: Y(0) la(1) próxima(2) vez(3) que(4) se(5) rompa(6) el(7) coche(8) será(9) una(10) avería(11) no(12) una(13) deuda(14)
// 12: Mándaselo(0) a(1) ese(2) amigo(3) que(4) paga(5) las(6) averías(7) con(8) la(9) tarjeta(10)
E.figura('yo4', { t0: w(11, 0) + 0.15, t1: TC, sale: 0.2, x: YX, talla: TALLA, cara: true, poses: [[0, 'de_pie'], [w(11, 6), 'ofrecer']], sonrisa: [[0, 0.4], [w(11, 6), 1.2]] });
E.obj('coche4', 'coche', { t0: w(11, 0) + 0.15, t1: TC, sale: 0.2, x: 20, y: 0, w: 280, pop: true, humo: [[w(11, 6), 0], [w(11, 6) + 0.4, 1]], caja: [-140, -175, 280, 175] });
E.obj('tarro4', 'tarro', { t0: w(11, 0) + 0.15, t1: TC, sale: 0.2, x: 300, y: 0, w: 160, h: 220, pop: true, nivel: [[w(11, 7), 1], [w(11, 8) + 0.4, 0.82, 'out']], caja: [-80, -220, 160, 260] });
E.obj('pago4', 'contador', { t0: w(11, 7), t1: TC, sale: 0.15, x: 160, y: -380, size: 64, pre: '−', suf: ' €', col: 'txt', pop: true, v: [[w(11, 7), 0], [w(11, 8) + 0.3, 800, 'out']], caja: [-140, -36, 280, 72] });
E.temblor(w(11, 6), 8, 0.3); E.sfx(w(11, 7), 'fill');
E.obj('rayosC', 'rayos', { t0: TC, t1: w(12, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(11, 12), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(12, 0), capa: 'pantalla', x: 540, y: 960, items: ['Calcula', 'Por tres', 'Apártalo'], gap: 270,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [w(11, 11)], caja: [-400, -60, 800, 200] });
E.obj('confC', 'confeti', { t0: wf(11, -1), t1: wf(11, -1) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(wf(11, -1), 0.22); E.golpe(wf(11, -1), 0.04);
E.figura('yoF', { t0: w(12, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(12, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(12, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(12, 10)], vuelo: [[wf(12, -1), 0], [wf(12, -1) + 0.5, 1, 'in']] });
