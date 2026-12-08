// L43 · Gastos hormiga (estilo B; reglas 15, 20, 21, 24), escena rehecha a mano el 08-12-2026.
// Idea visual: una taza de café de 3 € al día y el contador que rueda hasta 1.095 € al año; detrás llegan hormigas
// cargando la suscripción, el envío y el bollo. Punto 1: la libreta de un mes se rellena línea a línea mientras rueda
// el día; hasta la moneda del aparcamiento entra en ella. Punto 2: el café con visto, la suscripción tachada y fuera.
// Punto 3: las monedas que no gastas entran en un tarro el día de cobro; la que se queda suelta se la lleva una hormiga.
// Cierre: las hormigas se van y solo queda el café.
// Regla 20: «Es solo un café.» va en bocadillo del muñeco durante el gancho; la voz solo narra.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
const K = (v, t, d) => E.kf(v, t, d);
const cl = E.clamp;
E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.15 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(3, 0), gap: 70, y: 360 } });

// ---------- objetos propios ----------
// taza de café: w ancho del cuerpo, h alto; on 0..1 gris→amarillo; vapor 0..1; marca 0..1 visto encima
E.tipo('taza', (c, o, t) => {
  const w = o.w || 160, h = o.h || 130, on = cl(K(o.on, t, 1)), va = cl(K(o.vapor, t, 1)), mk = cl(K(o.marca, t, 0));
  c.fillStyle = mix('#3a3e3c', '#8a7420', on); c.beginPath(); c.ellipse(0, -8, w * 0.75, 12, 0, 0, 7); c.fill();
  const g = c.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, mix('#6d7270', C.amL, on)); g.addColorStop(1, mix('#3e4241', C.amD, on)); c.fillStyle = g;
  c.beginPath(); c.moveTo(-w / 2, -h - 14); c.lineTo(w / 2, -h - 14); c.lineTo(w * 0.4, -20); c.quadraticCurveTo(w * 0.38, -14, w * 0.3, -14); c.lineTo(-w * 0.3, -14); c.quadraticCurveTo(-w * 0.38, -14, -w * 0.4, -20); c.closePath(); c.fill();
  lineaObj(c, 14, mix('#6d7270', C.amD, on)); c.beginPath(); c.arc(w * 0.5, -h * 0.55, h * 0.24, -Math.PI * 0.45, Math.PI * 0.45); c.stroke();
  c.fillStyle = '#2a1d10'; c.beginPath(); c.ellipse(0, -h - 14, w / 2 - 6, 9, 0, 0, 7); c.fill();
  if (va > 0) { lineaObj(c, 6, `rgba(240,236,220,${0.45 * va})`); for (let i = -1; i <= 1; i++) { c.beginPath(); for (let k = 0; k <= 12; k++) { const yy = -h - 30 - k * 6, xx = i * w * 0.22 + Math.sin(k * 0.6 + t * 3 + i) * 8; k ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); } }
  if (mk > 0) { c.fillStyle = 'rgba(0,0,0,0.5)'; c.beginPath(); c.arc(0, -h * 0.55, w * 0.32, 0, 7); c.fill(); check(c, 0, -h * 0.55, w * 0.38, mk, C.amL, 12); }
});
// hormiga de lado cargando un paquete; anda (bool) mueve las patas; on 0..1 gris→amarillo del paquete
E.tipo('hormiga', (c, o, t) => {
  const s = o.tam || 1, on = cl(K(o.on, t, 1)), ph = o.anda ? t * 9 + (o.fase || 0) : 0, col = '#9a9c9b';
  c.save(); c.scale(s * (o.dir || 1), s);
  lineaObj(c, 4, col); for (let i = 0; i < 3; i++) { const x0 = -14 + i * 16, a = Math.sin(ph + i * 2.1) * 7; c.beginPath(); c.moveTo(x0, -22); c.lineTo(x0 - 8 + a, -12); c.lineTo(x0 - 4 + a, 0); c.stroke(); c.beginPath(); c.moveTo(x0, -22); c.lineTo(x0 + 8 - a, -12); c.lineTo(x0 + 6 - a, 0); c.stroke(); }
  c.fillStyle = col; c.beginPath(); c.ellipse(-30, -26, 18, 13, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(0, -26, 12, 9, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(24, -30, 11, 10, 0, 0, 7); c.fill();
  lineaObj(c, 3, col); c.beginPath(); c.moveTo(30, -38); c.quadraticCurveTo(38, -54, 46, -52); c.stroke(); c.beginPath(); c.moveTo(26, -39); c.quadraticCurveTo(30, -58, 38, -60); c.stroke();
  if (o.carga !== false) { c.fillStyle = mix('#5d6160', C.am, on); c.beginPath(); c.roundRect(-30, -74, 46, 36, 6); c.fill(); }
  c.restore();
});
// libreta de anillas: n renglones, p 0..n renglones escritos (amarillos)
E.tipo('libreta', (c, o, t) => {
  const w = o.w || 300, h = o.h || 380, n = o.n || 8, p = K(o.p, t, 0);
  c.fillStyle = '#141815'; lineaObj(c, 5, '#56605a'); c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 16); c.fill(); c.stroke();
  for (let i = 0; i < 6; i++) { lineaObj(c, 6, '#8d9692'); c.beginPath(); c.arc(-w / 2 + 40 + i * (w - 80) / 5, -h / 2, 12, Math.PI, 0); c.stroke(); }
  for (let i = 0; i < n; i++) { const y = -h / 2 + 60 + i * (h - 90) / n, k = cl(p - i); lineaObj(c, 3, '#2c3430'); c.beginPath(); c.moveTo(-w / 2 + 30, y); c.lineTo(w / 2 - 30, y); c.stroke();
    if (k > 0) { const L = (w - 110) * (0.55 + 0.45 * Math.abs(Math.sin(i * 2.3))) * k; lineaObj(c, 8, C.am); c.beginPath(); c.moveTo(-w / 2 + 34, y - 12); c.lineTo(-w / 2 + 34 + L * 0.72, y - 12); c.stroke();
      c.beginPath(); c.moveTo(w / 2 - 70, y - 12); c.lineTo(w / 2 - 70 + 36 * k, y - 12); c.stroke(); } }
});
// tarjeta de suscripción (pantalla con «play»); tachado 0..1 aspa roja
E.tipo('suscrip', (c, o, t) => {
  const w = o.w || 240, h = o.h || 170, tx = cl(K(o.tachado, t, 0));
  c.fillStyle = '#1b1f1d'; lineaObj(c, 5, '#7d8a83'); c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 16); c.fill(); c.stroke();
  c.fillStyle = '#7d8a83'; c.beginPath(); c.moveTo(-22, -32); c.lineTo(34, 0); c.lineTo(-22, 32); c.closePath(); c.fill();
  if (tx > 0) { lineaObj(c, 14, '#e4574f'); const a = cl(tx * 2), b = cl(tx * 2 - 1); c.beginPath(); c.moveTo(-w * 0.4, -h * 0.4); c.lineTo(-w * 0.4 + w * 0.8 * a, -h * 0.4 + h * 0.8 * a); c.stroke(); if (b > 0) { c.beginPath(); c.moveTo(w * 0.4, -h * 0.4); c.lineTo(w * 0.4 - w * 0.8 * b, -h * 0.4 + h * 0.8 * b); c.stroke(); } }
});

const N = [4, 6, 9].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TF = w(11, 7) - 0.1;   // resumen (tras «No se trata de dejar el café»)
const AM = '#e6ce46', GRIS = '#9a9c9b', ROJO = '#e4574f';
const YX = -370, TALLA = 430;

E.camara([
  [0, [0, -380, 1.04]], [w(0, 6), [-5, -385, 1.06]], [w(0, 13), [5, -390, 1.07]], [w(1, 0), [0, -380, 1.03]], [w(1, 12), [10, -385, 1.05]],
  [w(2, 0), [0, -380, 1.02]], [w(2, 5), [-10, -385, 1.05]], [w(3, 0), [0, -385, 1.04]], [N[0].T, [5, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(5, 0), [10, -385, 1.04]], [w(5, 8), [-10, -385, 1.06]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(7, 0), [-10, -385, 1.04]], [w(8, 0), [10, -385, 1.06]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(10, 0), [-10, -385, 1.04]], [w(11, 0), [0, -385, 1.05]], [TF - 0.1, [0, -385, 1.04]], [TF, [0, -390, 1.05]],
]);

// ---------- gancho ----------
// 0: Un(0) café(1) de(2) tres(3) euros(4) al(5) día(6) no(7) parece(8) nada(9) Al(10) año(11) son(12) 1.095(13) euros(14)
// 1: Y(0) no(1) es(2) solo(3) el(4) café(5) la(6) suscripción(7) que(8) no(9) usas(10) los(11) gastos(12) de(13) envío(14) el(15) bollo(16) de(17) la(18) máquina(19)
// 2: Se(0) llaman(1) gastos(2) hormiga(3) pequeños(4) diarios(5) y(6) casi(7) invisibles(8)
// 3: Tres(0) pasos(1) para(2) encontrarlos(3)
E.figura('yo', { t0: 0, t1: N[0].T, sale: 0.25, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'ofrecer'], [w(0, 7), 'encoger'], [w(0, 10), 'senalar'], [wf(0, -1), 'manos_cabeza'],
    [w(1, 0), 'senalar'], [w(1, 7), 'senalar'], [w(1, 16), 'encoger'],
    [w(2, 0), 'pensar'], [w(2, 3), 'senalar'], [w(2, 7), 'pensar'], [w(3, 0), 'senalar']],
  sonrisa: [[0, 1.2], [w(0, 7), 0.8], [w(0, 13), -1.3], [w(1, 0), 0], [w(2, 0), 0.4], [w(3, 0), 0.8]] });
const TX = [[0, 150], [w(1, 0), 150], [w(1, 0) + 0.5, -130, 'inout']];
E.obj('taza0', 'taza', { t0: 0, t1: w(3, 0), sale: 0.25, x: TX, w: 170, h: 140, pop: true, refl: true,
  on: [[0, 0.6], [w(0, 1), 1]], caja: [-110, -230, 220, 232] });
E.obj('p3', 'rotulo', { t0: w(0, 3) - 0.05, t1: w(1, 0), sale: 0.2, x: 150, y: 70, texto: '3 €', size: 56, col: AM, peso: 700, pop: true, caja: [-60, -30, 120, 60] });
E.obj('boca', 'bocadillo', { t0: 0, t1: w(0, 5), sale: 0.2, x: -140, y: -470, w: 280, h: 76, texto: 'Es solo un café.', size: 30, pop: true, caja: [-140, -38, 280, 102] });
E.obj('dias0', 'dias', { t0: w(0, 5) + 0.1, t1: w(0, 10) + 0.1, sale: 0.2, x: 80, y: -470, letras: ['L', 'M', 'X', 'J', 'V', 'S', 'D'], gap: 66, pop: true,
  luz: [[w(0, 5), -1], [w(0, 9), 6, 'lin']], caja: [-230, -32, 460, 64] });
E.obj('anual', 'contador', { t0: w(0, 10) - 0.05, t1: w(1, 0) + 0.2, sale: 0.25, x: 150, y: -360, size: 110, suf: ' €', pop: true,
  v: [[w(0, 10), 3], [w(0, 13) + 0.5, 1095, 'out']], barrido: [w(0, 13) + 0.55], caja: [-230, -62, 460, 124] });
E.sfx(w(0, 10), 'fill');
E.obj('chAnual', 'chispas', { t0: w(0, 13) + 0.5, t1: w(0, 13) + 1.3, x: 150, y: -360, r0: 180, r1: 290, inspeccion: false });
E.golpe(w(0, 13) + 0.5, 0.05); E.destello(w(0, 13) + 0.5, 0.12);
E.obj('rotAnio', 'rotulo', { t0: w(0, 11), t1: w(1, 0) + 0.2, sale: 0.25, x: 150, y: -270, texto: 'AL AÑO', size: 30, col: GRIS, pop: true, caja: [-60, -18, 120, 36] });
// las hormigas llegan cargando la suscripción, el envío y el bollo
const HX = [100, 250, 400], HL = ['SUSCRIPCIÓN', 'ENVÍO', 'BOLLO'], HW = [7, 14, 16];
HX.forEach((x, i) => { const a = w(1, HW[i]) - 0.35;
  E.obj('h' + i, 'hormiga', { t0: a, t1: w(3, 0), sale: 0.25, x: [[a, x], [w(2, 5), x], [w(2, 5), x], [w(2, 6), x - 20, 'inout'], [w(2, 7), x]], anda: true, fase: i, pop: false, refl: true,
    tam: [[0, 1.4], [w(2, 4), 1.4], [w(2, 4) + 0.4, 1.1, 'inout']], luz: [[0, 1], [w(2, 7), 1], [w(2, 8) + 0.3, 0.3]], caja: [-70, -110, 140, 110] });
  E.obj('hl' + i, 'rotulo', { t0: a + 0.3, t1: w(3, 0), sale: 0.25, x: x + (i === 0 ? 20 : 0), y: i === 1 ? -230 : -160, texto: HL[i], size: 30, col: AM, peso: 700, pop: true,
    luz: [[0, 1], [w(2, 7), 1], [w(2, 8) + 0.3, 0.3]], caja: [-HL[i].length * 11, -18, HL[i].length * 22, 36] });
  E.sfx(a + 0.3, 'pop'); });
E.obj('rotHormiga', 'rotulo', { t0: w(2, 2) - 0.1, t1: w(3, 0), sale: 0.25, x: 150, y: -440, texto: 'GASTOS HORMIGA', size: 50, col: AM, peso: 700, pop: true, caja: [-230, -28, 460, 56] });
E.obj('chH', 'chispas', { t0: w(2, 3), t1: w(2, 3) + 0.8, x: 150, y: -440, r0: 160, r1: 270, inspeccion: false });
E.golpe(w(2, 3), 0.04);
// «Tres pasos para encontrarlos»
[0, 1, 2].forEach(i => { const a = w(3, 0) + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 30 + i * 120, y: -330, r: 38, n: '?', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 0.4]], caja: [-38, -38, 76, 76] }); });
E.destello(wf(3, -1), 0.12);

// ---------- 1 · apunta todo lo que pagues durante un mes ----------
// 4: El(0) primero(1) apunta(2) todo(3) lo(4) que(5) pagues(6) durante(7) un(8) mes(9)
// 5: Todo(0) hasta(1) el(2) euro(3) del(4) aparcamiento(5) Lo(6) que(7) no(8) se(9) apunta(10) no(11) se(12) ve(13)
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'libreta' });
E.figura('yo1', { t0: N[0].S - 0.1, t1: fin(1), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(4, 2), 'coger'], [w(4, 7), 'senalar'], [w(5, 0), 'ofrecer'], [w(5, 6), 'pensar'], [w(5, 10), 'senalar']],
  sonrisa: [[0, 0.4], [w(4, 2), 1], [w(5, 0), 1.2], [w(5, 6), 0.3], [w(5, 13), 0.9]] });
E.obj('libreta', 'libreta', { t0: N[0].S - 0.1, t1: fin(1), x: 130, y: -215, w: 320, h: 400, n: 8, pop: true, sobrevive: true,
  p: [[w(4, 2), 0], [w(5, 2), 6, 'lin'], [w(5, 5), 6], [w(5, 5) + 0.4, 7, 'out'], [w(5, 10), 7], [w(5, 13), 8, 'out']], barrido: [wf(5, -1)], caja: [-160, -212, 320, 412] });
E.sfx(w(4, 2), 'fill'); E.sfx(w(5, 10), 'fill');
E.obj('dia', 'contador', { t0: w(4, 6), t1: fin(1), x: 350, y: -490, size: 54, pre: 'DÍA', miles: false, pop: true, col: AM,
  v: [[w(4, 7), 1], [w(5, 2), 30, 'lin']], caja: [-110, -32, 220, 64] });
// «hasta el euro del aparcamiento»: una moneda de 1 entra en la libreta
E.obj('euro', 'moneda', { t0: w(5, 2), t1: w(5, 5) + 0.5, sale: 0.15, r: 34, n: '1', libre: true, estela: 5, sfx: true, inspeccion: false,
  x: [[w(5, 2), -170], [w(5, 3) + 0.2, -170], [w(5, 5) + 0.4, 130, 'inout']], y: [[w(5, 2), -290], [w(5, 3) + 0.2, -290], [w(5, 4) + 0.3, -470, 'out'], [w(5, 5) + 0.4, -200, 'in']] });
E.obj('rotAparca', 'rotulo', { t0: w(5, 4) + 0.2, t1: w(5, 10), sale: 0.2, x: -110, y: -470, texto: 'APARCAMIENTO', size: 30, col: GRIS, peso: 700, pop: true, caja: [-120, -18, 240, 36] });
E.obj('pulsoL', 'pulso', { t0: w(5, 5) + 0.4, t1: w(5, 5) + 1.0, x: 130, y: -230, r0: 80, r1: 230, inspeccion: false });
E.temblor(w(5, 13), 8, 0.3);

// ---------- 2 · marca lo que de verdad disfrutas ----------
// 6: El(0) segundo(1) marca(2) lo(3) que(4) de(5) verdad(6) disfrutas(7)
// 7: El(0) café(1) con(2) tu(3) compañera(4) quizá(5) sí(6) La(7) suscripción(8) de(9) hace(10) dos(11) años(12) no(13)
// 8: Lo(0) que(1) pagas(2) por(3) costumbre(4) fuera(5)
E.numero(2, N[1].T, N[1].S, { desde: 'libreta', hacia: 'taza2' });
E.figura('yo2', { t0: N[1].S - 0.1, t1: fin(2), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(6, 2), 'senalar'], [w(6, 6), 'celebrar'], [w(7, 0), 'ofrecer'], [w(7, 5), 'celebrar'], [w(7, 7), 'pensar'], [w(7, 13), 'senalar'], [w(8, 5), 'apartarse']],
  sonrisa: [[0, 0.4], [w(6, 6), 1.5], [w(7, 7), 0], [w(7, 13), -0.6], [w(8, 5), 1]] });
E.figura('comp', { t0: w(7, 2) - 0.1, t1: fin(2), x: -150, talla: 330, color: 'gris', cara: true, dir: -1, poses: [[0, 'de_pie'], [w(7, 4), 'ofrecer']], sonrisa: 1 });
E.obj('taza2', 'taza', { t0: N[1].S - 0.1, t1: fin(2), x: 60, w: 150, h: 125, pop: true, refl: true, sobrevive: true,
  on: [[0, 0.5], [w(6, 6), 0.5], [w(6, 7), 1]], marca: [[w(7, 5), 0], [w(7, 6) + 0.3, 1, 'out']], caja: [-95, -210, 190, 212] });
E.obj('rotCafe', 'rotulo', { t0: w(7, 1) - 0.1, t1: fin(2), x: 60, y: 70, texto: 'CAFÉ', size: 44, col: AM, peso: 700, pop: true, caja: [-70, -26, 140, 52] });
E.obj('chCafe', 'chispas', { t0: w(7, 6) + 0.3, t1: w(7, 6) + 1.1, x: 60, y: -80, r0: 80, r1: 170, inspeccion: false });
E.sfx(w(7, 5), 'fill');
const SX = [[0, 330], [w(8, 4), 330], [w(8, 5) + 0.4, 470, 'in']];
E.obj('susc', 'suscrip', { t0: w(6, 2), t1: w(8, 5) + 0.45, sale: 0.15, x: SX, y: -150, w: 230, h: 160, pop: true, estela: 4,
  s: [[0, 1], [w(8, 5), 1], [w(8, 5) + 0.4, 0.4]], tachado: [[w(7, 12), 0], [wf(7, -1) + 0.2, 1]], caja: [-115, -80, 230, 160] });
E.obj('rotSusc', 'rotulo', { t0: w(7, 8) - 0.1, t1: w(8, 4), sale: 0.2, x: 330, y: 70, texto: 'HACE DOS AÑOS', size: 32, col: GRIS, peso: 700, pop: true, caja: [-130, -20, 260, 40] });
E.obj('rotFuera', 'rotulo', { t0: w(8, 4), t1: fin(2), sale: 0.2, x: 300, y: -420, texto: 'FUERA', size: 52, col: ROJO, peso: 800, pop: true, caja: [-90, -30, 180, 60] });
E.sfx(w(8, 5), 'whoosh'); E.temblor(w(8, 5), 12, 0.4);
E.obj('dis', 'relleno', { t0: w(6, 2), t1: w(7, 8), sale: 0.2, x: 150, y: -440, w: 400, h: 50, pop: true, rotulo: 'LO QUE DISFRUTAS',
  f: [[w(6, 3), 0], [wf(6, -1) + 0.3, 0.5, 'out'], [w(7, 5), 0.5], [w(7, 6) + 0.3, 1, 'out']], caja: [-200, -59, 400, 84] });
E.sfx(w(6, 3), 'fill');

// ---------- 3 · lo que dejes de gastar, apártalo el día que cobras ----------
// 9: El(0) tercero(1) lo(2) que(3) dejes(4) de(5) gastar(6) apártalo(7) el(8) día(9) que(10) cobras(11)
// 10: Si(0) no(1) se(2) lo(3) come(4) otro(5) gasto(6) hormiga(7)
E.numero(3, N[2].T, N[2].S, { desde: 'taza2', hacia: 'tarro' });
E.figura('yo3', { t0: N[2].S - 0.1, t1: w(11, 0), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(9, 2), 'ofrecer'], [w(9, 7), 'meter'], [w(9, 10), 'celebrar'], [w(10, 0), 'senalar'], [w(10, 4), 'manos_cabeza']],
  sonrisa: [[0, 0.4], [w(9, 7), 1], [w(9, 10), 1.5], [w(10, 0), 0.3], [w(10, 4), -1]] });
E.obj('tarro', 'tarro', { t0: N[2].S - 0.1, t1: w(11, 0), x: 60, w: 200, h: 260, pop: true, refl: true, rotulo: 'AHORRO',
  nivel: [[w(9, 7), 0], [w(9, 7) + 0.6, 0.25], [w(9, 9), 0.25], [w(9, 9) + 0.6, 0.55], [w(9, 11), 0.55], [w(9, 11) + 0.6, 0.85, 'out']], tapa: [[wf(9, -1) + 0.4, 0], [wf(9, -1) + 0.8, 1, 'out']], caja: [-100, -270, 200, 340] });
[w(9, 7), w(9, 9), w(9, 11)].forEach((a, i) => {
  E.obj('mon' + i, 'moneda', { t0: a - 0.3, t1: a + 0.6, entra: 0.06, sale: 0.12, r: 26, n: '€', libre: true, estela: 5, sfx: i === 0, inspeccion: false,
    x: [[a - 0.3, -180], [a + 0.5, 60, 'inout']], y: [[a - 0.3, -290], [a + 0.1, -420, 'out'], [a + 0.5, -160, 'in']] }); E.sfx(a + 0.5, 'fill'); });
E.obj('rotCobro', 'rotulo', { t0: w(9, 8) - 0.1, t1: w(10, 0), sale: 0.2, x: 160, y: -460, texto: 'DÍA DE COBRO', size: 40, col: AM, peso: 700, pop: true, caja: [-150, -24, 300, 48] });
E.obj('chT', 'chispas', { t0: wf(9, -1) + 0.8, t1: wf(9, -1) + 1.6, x: 60, y: -150, r0: 120, r1: 220, inspeccion: false });
// «Si no, se lo come otro gasto hormiga»: una moneda suelta en el suelo; llega una hormiga y se la lleva
E.obj('suelta', 'moneda', { t0: w(10, 0), t1: w(11, 0), sale: 0.2, x: [[0, 270], [w(10, 5), 270], [wf(10, -1) + 0.3, 420, 'inout']], y: [[0, -30], [w(10, 4), -30], [w(10, 5), -170, 'out']], r: 26, n: '€', pop: true, caja: [-26, -26, 52, 52] });
E.obj('hCome', 'hormiga', { t0: w(10, 1), t1: w(11, 0), sale: 0.2, x: [[w(10, 1), 430], [w(10, 4), 390, 'out'], [w(10, 5), 390], [wf(10, -1) + 0.3, 420, 'inout']], dir: [[0, -1], [w(10, 4) + 0.2, -1], [w(10, 4) + 0.3, 1]], anda: true, carga: false, tam: 1.6, refl: true, caja: [-70, -110, 140, 110] });
E.obj('rotCome', 'rotulo', { t0: w(10, 4), t1: w(11, 0), sale: 0.2, x: 300, y: -300, texto: 'OTRO GASTO HORMIGA', size: 28, col: ROJO, peso: 700, pop: true, caja: [-160, -18, 320, 36] });
E.temblor(w(10, 4), 10, 0.35);

// ---------- cierre: solo queda el café, resumen y envío ----------
// 11: No(0) se(1) trata(2) de(3) dejar(4) el(5) café(6) Se(7) trata(8) de(9) que(10) el(11) café(12) sea(13) el(14) único(15) gasto(16) hormiga(17)
// 12: Mándaselo(0) a(1) ese(2) amigo(3) que(4) no(5) sabe(6) en(7) qué(8) se(9) le(10) va(11) el(12) dinero(13)
E.figura('yo4', { t0: w(11, 0), t1: TF, x: YX, talla: TALLA, cara: true, poses: [[0, 'ofrecer'], [w(11, 4), 'celebrar']], sonrisa: 1.4 });
E.obj('tazaF', 'taza', { t0: w(11, 0), t1: TF, x: 120, w: 190, h: 160, pop: true, refl: true, barrido: [w(11, 6)], caja: [-120, -260, 240, 262] });
[0, 1].forEach(i => { const a = w(11, 0) + 0.1 + i * 0.15;
  E.obj('hf' + i, 'hormiga', { t0: a, t1: TF, sale: 0.2, x: [[a, 310 + i * 110], [w(11, 3), 310 + i * 110], [w(11, 6), 340 + i * 110, 'in']], anda: true, fase: i, refl: true, tam: 0.8,
    a: [[0, 1], [w(11, 5), 1], [w(11, 6), 0]], caja: [-48, -80, 96, 80] }); });
E.obj('rotUnico', 'rotulo', { t0: w(11, 1), t1: TF, sale: 0.2, x: 120, y: -420, texto: 'SOLO EL CAFÉ', size: 46, col: AM, peso: 700, pop: true, caja: [-170, -26, 340, 52] });
E.obj('rayosC', 'rayos', { t0: TF, t1: w(12, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TF, 0], [w(11, 15), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TF, t1: w(12, 0), capa: 'pantalla', x: 540, y: 960, items: ['Apunta', 'Marca', 'Apártalo'], gap: 270,
  p: [[TF, 0], [TF + 0.8, 3, 'lin']], barrido: [w(11, 16)], caja: [-400, -60, 800, 200] });
E.obj('confC', 'confeti', { t0: wf(11, -1), t1: wf(11, -1) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(wf(11, -1), 0.22); E.golpe(wf(11, -1), 0.04);
E.figura('yoF', { t0: w(12, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(12, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(12, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(12, 13)], vuelo: [[wf(12, -1), 0], [wf(12, -1) + 0.5, 1, 'in']] });
