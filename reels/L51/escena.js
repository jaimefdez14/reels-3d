// L51 · La ley de la trivialidad (estilo B; reglas 15, 20, 21, 24), escena rehecha a mano el 08-12-2026.
// Idea visual: el reloj de la reunión de una hora se llena de gris con los 50 minutos del logo (las muestras de color
// cambian) y solo una cuña amarilla de 5 minutos para el presupuesto. Parkinson y 1957 que rueda; una central nuclear y un
// cobertizo de bicicletas dibujados, con su barra de tiempo de discusión. Punto 1: el orden del día se reordena y el
// presupuesto sube arriba mientras crece la pila de dinero. Punto 2: temporizador de 10 minutos y «DECIDE». Punto 3: el
// punto fácil sale de la reunión en un mensaje que vuela al móvil.
// Regla 20: «¿Y de qué color lo pintamos?» va en bocadillo del muñeco durante el gancho; la voz solo narra.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.05 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(6, 0), gap: 70, y: 360 } });

const N = [7, 9, 11].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(13, 0) - 0.1;   // resumen
const AM = '#e6ce46', GRIS = '#9a9c9b', ROJO = '#e4574f';
const YX = -370, TALLA = 430;
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

// ---------- objetos propios ----------
// reloj de reunión: esfera con cuña gris (gris = fracción) y cuña amarilla (am = fracción) a continuación
E.tipo('reloj', (c, o, t) => {
  const r = o.r || 130, g = cl(E.kf(o.gris, t, 0)), a = cl(E.kf(o.am, t, 0)), a0 = -Math.PI / 2;
  c.fillStyle = C.relleno; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();
  if (g > 0) { c.fillStyle = '#5d6160'; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r - 8, a0, a0 + g * 2 * Math.PI); c.closePath(); c.fill(); }
  if (a > 0) { c.fillStyle = C.amL; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r - 8, a0 + g * 2 * Math.PI, a0 + (g + a) * 2 * Math.PI); c.closePath(); c.fill(); }
  lineaObj(c, 6, C.linea); c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke();
  for (let i = 0; i < 12; i++) { const an = i / 12 * 2 * Math.PI; lineaObj(c, 5, '#8d9692'); c.beginPath(); c.moveTo(Math.cos(an) * r * 0.86, Math.sin(an) * r * 0.86); c.lineTo(Math.cos(an) * r, Math.sin(an) * r); c.stroke(); }
  const an = a0 + (g + a) * 2 * Math.PI; lineaObj(c, 8, C.txt); c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(an) * r * 0.78, Math.sin(an) * r * 0.78); c.stroke();
  c.fillStyle = C.txt; c.beginPath(); c.arc(0, 0, 10, 0, 7); c.fill();
});
// muestras de color del logo: cuatro círculos y un aro que salta de uno a otro (sel decimal)
E.tipo('muestras', (c, o, t) => {
  const tonos = ['#5d6160', '#8d9692', '#c9ccca', C.am], gap = o.gap || 78, sel = E.kf(o.sel, t, 0);
  tonos.forEach((col, i) => { const x = (i - 1.5) * gap; c.fillStyle = col; c.beginPath(); c.arc(x, 0, 28, 0, 7); c.fill(); });
  const x = (sel % 4 - 1.5) * gap; lineaObj(c, 5, C.txt); c.beginPath(); c.arc(x, 0, 38, 0, 7); c.stroke();
});
// central nuclear: torre de refrigeración con vapor y cúpula del reactor (on gris→amarillo)
E.tipo('central', (c, o, t) => {
  const s = o.esc || 1, on = cl(E.kf(o.on, t, 1)); c.save(); c.scale(s, s);
  const f = mix('#3a3e3c', C.amD, on), l = mix('#56605a', C.amL, on);
  c.fillStyle = f; lineaObj(c, 5, l); c.beginPath(); c.moveTo(-110, 0); c.quadraticCurveTo(-60, -120, -80, -240); c.lineTo(40, -240); c.quadraticCurveTo(20, -120, 70, 0); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(80, 0); c.lineTo(80, -70); c.arc(135, -70, 55, Math.PI, 0); c.lineTo(190, 0); c.closePath(); c.fill(); c.stroke();
  for (let i = 0; i < 3; i++) { const k = ((t * 0.5 + i / 3) % 1); c.globalAlpha *= 0.5 * (1 - k); c.fillStyle = '#c9ccca'; c.beginPath(); c.arc(-20 + Math.sin(i * 2 + t) * 14, -260 - k * 110, 26 + k * 26, 0, 7); c.fill(); c.globalAlpha /= Math.max(1e-3, 0.5 * (1 - k)); }
  c.restore();
});
// cobertizo de bicicletas: tejado a un agua, postes y una bicicleta dentro (on gris→amarillo)
E.tipo('cobertizo', (c, o, t) => {
  const s = o.esc || 1, on = cl(E.kf(o.on, t, 1)); c.save(); c.scale(s, s);
  const l = mix('#56605a', C.amL, on); lineaObj(c, 6, l);
  c.fillStyle = mix('#2a2d2c', C.amD, on); c.beginPath(); c.moveTo(-130, -170); c.lineTo(130, -200); c.lineTo(130, -180); c.lineTo(-130, -150); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(-115, -152); c.lineTo(-115, 0); c.moveTo(115, -182); c.lineTo(115, 0); c.stroke();
  lineaObj(c, 5, mix('#8d9692', C.amL, on)); const rr = 34;
  c.beginPath(); c.arc(-48, -rr, rr, 0, 7); c.moveTo(82, -rr); c.arc(48, -rr, rr, 0, 7); c.stroke();
  c.beginPath(); c.moveTo(-48, -rr); c.lineTo(-10, -90); c.lineTo(40, -90); c.lineTo(48, -rr); c.moveTo(-10, -90); c.lineTo(0, -rr); c.lineTo(48, -rr); c.moveTo(-18, -104); c.lineTo(0, -104); c.moveTo(40, -90); c.lineTo(36, -110); c.lineTo(52, -112); c.stroke();
  c.restore();
});
// orden del día: hoja con renglones; swap 0..1 intercambia el primero y el segundo; tacha/quita el renglón i
E.tipo('agenda', (c, o, t) => {
  const it = o.items, w0 = o.w || 380, gap = 78, sw = cl(E.kf(o.swap, t, 0)), on = cl(E.kf(o.hoja, t, 1));
  const ti = o.tachaI ?? -1, tp = cl(E.kf(o.tacha, t, 0)), q = cl(E.kf(o.quita, t, 0));
  const H = gap * (it.length - (ti >= 0 ? q : 0)) + 70;
  c.fillStyle = C.relleno; lineaObj(c, 4, C.linea); c.beginPath(); c.roundRect(-w0 / 2, -H, w0, H, 18); c.fill(); c.stroke();
  texto(c, 'ORDEN DEL DÍA', -w0 / 2 + 26, -H + 34, 24, C.txtD, 600, 'left', false, 'middle', 4);
  let acc = 0;
  it.forEach((s, i) => {
    let pos = i; if (i === 0) pos = sw; if (i === 1) pos = 1 - sw;
    if (ti >= 0 && i > ti) pos -= q;
    const y = -H + 88 + pos * gap; const hl = i === (o.oro ?? 1) ? cl(E.kf(o.brillo, t, 0)) : 0;
    let a = 1; if (i === ti) a = 1 - q;
    c.save(); c.globalAlpha *= a;
    c.fillStyle = mix('#1a201d', '#2a2510', hl); lineaObj(c, 3, mix('#3a4540', C.am, hl)); c.beginPath(); c.roundRect(-w0 / 2 + 18, y - 28, w0 - 36, 56, 12); c.fill(); c.stroke();
    texto(c, `${Math.round(pos) + 1}. ${s}`, -w0 / 2 + 40, y + 2, 32, mix(C.txt, C.am, hl), 700, 'left');
    if (i === ti && tp > 0) { lineaObj(c, 6, ROJO); c.beginPath(); c.moveTo(-w0 / 2 + 30, y); c.lineTo(-w0 / 2 + 30 + (w0 - 60) * tp, y); c.stroke(); }
    c.restore(); acc++;
  });
});

E.camara([
  [0, [0, -380, 1.04]], [w(0, 5), [-5, -385, 1.06]], [w(0, 9), [-15, -390, 1.07]], [w(1, 0), [0, -380, 1.03]], [w(1, 7), [-10, -385, 1.05]],
  [w(2, 0), [0, -380, 1.02]], [w(3, 0), [5, -385, 1.04]], [w(3, 8), [-10, -390, 1.06]], [w(4, 0), [0, -380, 1.02]], [w(4, 9), [-10, -385, 1.04]],
  [w(4, 19), [10, -390, 1.05]], [w(5, 0), [0, -385, 1.03]], [w(5, 6), [10, -385, 1.05]], [w(6, 0), [0, -385, 1.04]], [N[0].T, [5, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(8, 0), [10, -385, 1.04]], [w(8, 7), [-10, -385, 1.06]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(10, 0), [-10, -385, 1.04]], [w(10, 9), [10, -385, 1.06]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(12, 0), [-10, -385, 1.04]], [w(12, 7), [10, -385, 1.06]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// ---------- gancho ----------
// 0: La(0) reunión(1) dura(2) una(3) hora(4) Cincuenta(5) minutos(6) discutiendo(7) el(8) color(9) del(10) logo(11)
// 1: El(0) presupuesto(1) del(2) año(3) aprobado(4) en(5) los(6) cinco(7) minutos(8) que(9) quedan(10)
// 2: No(0) es(1) mala(2) suerte(3) es(4) una(5) ley(6)
const RX = 170, RY = -250;
E.figura('yo', { t0: 0, t1: w(3, 0), sale: 0.25, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'senalar'], [w(0, 5), 'pensar'], [w(0, 9), 'senalar'], [w(1, 0), 'senalar'], [w(1, 4), 'celebrar'], [w(1, 9), 'encoger'], [w(2, 0), 'encoger'], [w(2, 4), 'senalar']],
  sonrisa: [[0, 0.6], [w(0, 5), 0.2], [w(0, 9), 0.8], [w(1, 4), 0.6], [w(1, 9), -1], [w(2, 4), 0.5]] });
E.obj('reloj', 'reloj', { t0: 0, t1: w(3, 0), sale: 0.3, x: RX, y: RY, r: 125, pop: true,
  gris: [[0, 0], [w(0, 5), 0], [w(0, 11) + 0.3, 50 / 60, 'inout']], am: [[0, 0], [w(1, 4), 0], [w(1, 8) + 0.2, 5 / 60, 'out']], caja: [-125, -125, 250, 250] });
E.sfx(w(0, 5), 'fill'); E.sfx(w(1, 4), 'fill');
E.obj('rotHora', 'rotulo', { t0: w(0, 3) - 0.1, t1: w(0, 5), sale: 0.2, x: RX, y: 60, texto: 'UNA HORA', size: 48, col: AM, peso: 700, pop: true, caja: [-130, -28, 260, 56] });
E.obj('min50', 'contador', { t0: w(0, 5), t1: w(1, 0), sale: 0.2, x: RX, y: 60, size: 60, suf: ' MIN', miles: false, col: 'txt', pop: true,
  v: [[w(0, 5), 0], [w(0, 11) + 0.3, 50, 'inout']], caja: [-140, -36, 280, 72] });
E.obj('muestras', 'muestras', { t0: w(0, 8) - 0.1, t1: w(1, 0), sale: 0.2, x: 340, y: -470, gap: 64, pop: true, sel: [[w(0, 8), 0], [w(1, 0), 9, 'lin']], caja: [-136, -40, 272, 80] });
E.obj('boca', 'bocadillo', { t0: w(0, 7), t1: w(1, 1), sale: 0.2, x: -60, y: -470, w: 420, h: 76, texto: '¿Y de qué color lo pintamos?', size: 26, pop: true,
  on: [[w(0, 7), 0], [w(0, 7) + 0.3, 1]], caja: [-210, -38, 420, 102] });
E.obj('rotPres', 'rotulo', { t0: w(1, 1) + 0.05, t1: w(2, 0), sale: 0.2, x: RX, y: -470, texto: 'PRESUPUESTO DEL AÑO', size: 36, col: AM, peso: 700, pop: true, caja: [-230, -22, 460, 44] });
E.obj('min5', 'contador', { t0: w(1, 6) - 0.1, t1: w(2, 0), sale: 0.2, x: RX, y: 60, size: 60, suf: ' MIN', miles: false, pop: true,
  v: [[w(1, 6), 0], [w(1, 8) + 0.2, 5, 'out']], caja: [-120, -36, 240, 72] });
E.obj('chPres', 'chispas', { t0: w(1, 8) + 0.2, t1: w(1, 8) + 1.0, x: RX, y: RY, r0: 140, r1: 230, inspeccion: false });
E.temblor(w(1, 10), 12, 0.4);
E.obj('rotLey', 'rotulo', { t0: w(2, 4), t1: w(3, 0), sale: 0.2, x: RX, y: -470, texto: 'ES UNA LEY', size: 46, col: AM, peso: 700, pop: true, caja: [-150, -26, 300, 52] });
E.golpe(w(2, 6), 0.05); E.destello(w(2, 6), 0.1);

// 3: Se(0) llama(1) ley(2) de(3) la(4) trivialidad(5) El(6) historiador(7) Parkinson(8) la(9) describió(10) en(11) 1957(12)
E.figura('yo3', { t0: w(3, 0), t1: w(4, 0), sale: 0.25, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'senalar'], [w(3, 6), 'pensar'], [w(3, 10), 'senalar']], sonrisa: [[0, 0.6], [w(3, 12), 1.2]] });
E.obj('rotTriv', 'rotulo', { t0: w(3, 1), t1: w(4, 0), sale: 0.25, x: 120, y: -480, texto: 'LEY DE LA TRIVIALIDAD', size: 40, col: AM, peso: 700, pop: true, caja: [-280, -24, 560, 48] });
E.obj('chTriv', 'chispas', { t0: w(3, 5), t1: w(3, 5) + 0.8, x: 120, y: -480, r0: 180, r1: 300, inspeccion: false });
E.golpe(w(3, 5), 0.04);
E.obj('rotPark', 'rotulo', { t0: w(3, 7), t1: w(4, 0), sale: 0.25, x: 170, y: -380, texto: 'PARKINSON', size: 36, col: GRIS, peso: 700, pop: true, caja: [-120, -22, 240, 44] });
E.obj('anio', 'contador', { t0: w(3, 9), t1: w(4, 0), sale: 0.25, x: 170, y: -260, size: 120, miles: false, pop: true,
  v: [[w(3, 10), 1000], [w(3, 12) + 0.45, 1957, 'out']], barrido: [w(3, 12) + 0.5], caja: [-170, -60, 340, 120] });
E.obj('libro', 'papeles', { t0: w(3, 7), t1: w(4, 0), sale: 0.25, x: 170, y: -10, n: 6, k: [[w(3, 7), 0], [w(3, 12), 6, 'lin']], caja: [-95, -110, 190, 125] });
E.obj('chAnio', 'chispas', { t0: w(3, 12) + 0.45, t1: w(3, 12) + 1.25, x: 170, y: -260, r0: 150, r1: 250, inspeccion: false });

// 4: Su(0) ejemplo(1) un(2) comité(3) aprueba(4) una(5) central(6) nuclear(7) en(8) dos(9) minutos(10) y(11) medio(12) y(13) discute(14) tres(15) cuartos(16) de(17) hora(18) el(19) cobertizo(20) de(21) las(22) bicicletas(23)
// 5: De(0) centrales(1) nucleares(2) nadie(3) sabía(4) nada(5) De(6) bicicletas(7) todos(8)
// 6: Tres(0) reglas(1) para(2) tu(3) próxima(4) reunión(5)
const CNX = -40, BKX = 330;
E.figura('yo4', { t0: w(4, 0), t1: N[0].T, sale: 0.25, x: [[0, YX], [w(4, 0), YX]], talla: 360, cara: true,
  poses: [[0, 'pensar'], [w(4, 5), 'senalar'], [w(4, 13), 'pensar'], [w(4, 19), 'senalar'], [w(5, 0), 'encoger'], [w(5, 6), 'levantar'], [w(6, 0), 'pensar'], [w(6, 2), 'senalar']],
  sonrisa: [[0, 0.4], [w(5, 0), -0.4], [w(5, 6), 1.4], [w(6, 0), 0.6]] });
E.obj('central', 'central', { t0: w(4, 2) - 0.1, t1: w(6, 0), sale: 0.3, x: CNX, y: 0, esc: 0.95, pop: true, refl: true,
  on: [[0, 1], [w(5, 0), 1], [w(5, 3), 0.3]], caja: [-105, -330, 290, 330] });
E.obj('cobert', 'cobertizo', { t0: w(4, 19) - 0.1, t1: w(6, 0), sale: 0.3, x: BKX, y: 0, esc: 0.95, pop: true, refl: true,
  on: [[0, 0.5], [w(5, 6), 0.5], [w(5, 8), 1]], caja: [-125, -195, 250, 195] });
E.obj('tCen', 'relleno', { t0: w(4, 8), t1: w(6, 0), sale: 0.3, x: CNX + 40, y: 90, w: 260, h: 44, pop: true, f: [[w(4, 9), 0], [w(4, 12), 0.06, 'out']], caja: [-130, -22, 260, 44] });
E.obj('rCen', 'rotulo', { t0: w(4, 9), t1: w(6, 0), sale: 0.3, x: CNX + 40, y: 150, texto: '2,5 MINUTOS', size: 30, col: C.txt, peso: 700, pop: true, caja: [-110, -18, 220, 36] });
E.obj('tBic', 'relleno', { t0: w(4, 14), t1: w(6, 0), sale: 0.3, x: BKX, y: 90, w: 260, h: 44, pop: true, f: [[w(4, 15), 0], [wf(4, -1) + 0.2, 1, 'inout']], caja: [-130, -22, 260, 44] });
E.obj('rBic', 'contador', { t0: w(4, 15), t1: w(6, 0), sale: 0.3, x: BKX, y: 150, size: 36, suf: ' MINUTOS', miles: false, pop: true,
  v: [[w(4, 15), 0], [wf(4, -1) + 0.2, 45, 'inout']], caja: [-130, -22, 260, 44] });
E.sfx(w(4, 9), 'fill'); E.sfx(w(4, 15), 'fill');
E.obj('chBic', 'chispas', { t0: wf(4, -1) + 0.2, t1: wf(4, -1) + 1.0, x: BKX, y: -100, r0: 120, r1: 220, inspeccion: false });
E.temblor(w(4, 18), 10, 0.35);
E.obj('rNadie', 'rotulo', { t0: w(5, 3) - 0.1, t1: w(6, 0), sale: 0.25, x: CNX + 40, y: -420, texto: 'NADIE SABÍA', size: 36, col: GRIS, peso: 700, pop: true, caja: [-120, -22, 240, 44] });
E.obj('rTodos', 'rotulo', { t0: w(5, 8) - 0.1, t1: w(6, 0), sale: 0.25, x: BKX, y: -300, texto: 'TODOS', size: 46, col: AM, peso: 700, pop: true, caja: [-90, -26, 180, 52] });
E.obj('pTodos', 'pulso', { t0: w(5, 8), t1: w(5, 8) + 0.7, x: BKX, y: -100, r0: 80, r1: 230, inspeccion: false });
E.golpe(w(5, 8), 0.05);
[0, 1, 2].forEach(i => { const a = w(6, 0) + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 0 + i * 120, y: -330, r: 38, n: '!', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(6, -1), 1], [wf(6, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(6, -1), 1], [wf(6, -1) + 0.3, 0.4]], caja: [-38, -38, 76, 76] }); });
E.destello(wf(6, -1), 0.12);

// ---------- 1 · lo caro, lo primero ----------
// 7: La(0) primera(1) lo(2) caro(3) lo(4) primero(5)
// 8: Lo(0) que(1) más(2) dinero(3) mueve(4) se(5) trata(6) cuando(7) todos(8) están(9) despiertos(10)
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'agenda1' });
E.figura('yo7', { t0: N[0].S - 0.1, t1: fin(1), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(7, 2), 'senalar'], [w(8, 0), 'ofrecer'], [w(8, 7), 'celebrar']], sonrisa: [[0, 0.4], [w(7, 3), 1], [w(8, 7), 1.5]] });
E.obj('agenda1', 'agenda', { t0: N[0].S - 0.1, t1: fin(1), x: 40, y: -40, w: 360, items: ['LOGO', 'PRESUPUESTO', 'VARIOS'], oro: 1, pop: true,
  swap: [[w(7, 3), 0], [w(7, 5) + 0.2, 1, 'inout']], brillo: [[w(7, 3), 0], [w(7, 4), 1]], caja: [-180, -304, 360, 304] });
E.sfx(w(7, 3), 'whoosh');
E.obj('dinero1', 'pila', { t0: w(8, 0), t1: fin(1), x: 340, n: 8, w: 150, hh: 26, sobrevive: true, r: 60, refl: true,
  k: [[w(8, 1), 0], [w(8, 4) + 0.3, 8, 'out']], barrido: [w(8, 4) + 0.35], caja: [-75, -190, 150, 190] });
E.sfx(w(8, 1), 'fill');
E.obj('rDesp', 'rotulo', { t0: w(8, 8) - 0.1, t1: fin(1), x: 240, y: -440, texto: 'CON TODOS DESPIERTOS', size: 30, col: AM, peso: 700, pop: true, caja: [-210, -18, 420, 36] });
E.obj('ch7', 'chispas', { t0: w(8, 10), t1: w(8, 10) + 0.8, x: 340, y: -100, r0: 90, r1: 180, inspeccion: false });

// ---------- 2 · cada punto, con su tiempo ----------
// 9: La(0) segunda(1) cada(2) punto(3) con(4) su(5) tiempo(6)
// 10: Diez(0) minutos(1) como(2) mucho(3) para(4) lo(5) pequeño(6) Si(7) no(8) se(9) cierra(10) decide(11) quien(12) convoca(13)
E.numero(2, N[1].T, N[1].S, { desde: 'dinero1', hacia: 'reloj10' });
E.figura('yo9', { t0: N[1].S - 0.1, t1: fin(2), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(9, 2), 'senalar'], [w(10, 0), 'pensar'], [w(10, 7), 'encoger'], [w(10, 11), 'levantar']], sonrisa: [[0, 0.4], [w(9, 3), 1], [w(10, 7), -0.3], [w(10, 11), 1.4]] });
E.obj('reloj10', 'temporizador', { t0: N[1].S - 0.1, t1: fin(2), x: 120, y: -270, r: 130, texto: '10', sub: 'MIN', pop: true,
  p: [[w(10, 0), 0], [w(10, 6) + 0.3, 1, 'lin']], hecho: [[w(10, 11), 0], [w(10, 11) + 0.3, 0.995]], barrido: [w(10, 11) + 0.3], sobrevive: true, caja: [-150, -150, 300, 300] });
E.sfx(w(10, 0), 'fill');
E.obj('rPeq', 'rotulo', { t0: w(10, 4), t1: w(10, 10), sale: 0.2, x: 120, y: -480, texto: 'PARA LO PEQUEÑO', size: 34, col: GRIS, peso: 700, pop: true, caja: [-170, -20, 340, 40] });
E.obj('rDecide', 'rotulo', { t0: w(10, 11) - 0.1, t1: fin(2), x: 120, y: -480, texto: 'DECIDE QUIEN CONVOCA', size: 32, col: AM, peso: 700, pop: true, caja: [-210, -20, 420, 40] });
E.temblor(w(10, 10), 10, 0.35); E.golpe(w(10, 11) + 0.3, 0.05);
E.obj('ch9', 'chispas', { t0: w(10, 11) + 0.3, t1: w(10, 11) + 1.1, x: 120, y: -270, r0: 140, r1: 240, inspeccion: false });

// ---------- 3 · lo fácil, por escrito ----------
// 11: La(0) tercera(1) lo(2) fácil(3) por(4) escrito(5)
// 12: Si(0) se(1) resuelve(2) con(3) un(4) mensaje(5) no(6) ocupa(7) sitio(8) en(9) la(10) reunión(11)
E.numero(3, N[2].T, N[2].S, { desde: 'reloj10', hacia: 'agenda3' });
E.figura('yo11', { t0: N[2].S - 0.1, t1: TC, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(11, 2), 'senalar'], [w(12, 2), 'ofrecer'], [w(12, 6), 'senalar'], [wf(12, -1), 'celebrar']], sonrisa: [[0, 0.4], [w(11, 3), 1], [wf(12, -1), 1.5]] });
E.obj('agenda3', 'agenda', { t0: N[2].S - 0.1, t1: TC, x: 10, y: -40, w: 340, items: ['PRESUPUESTO', 'FECHAS', 'VARIOS'], oro: 0, tachaI: 1, pop: true,
  brillo: 1, tacha: [[w(12, 2), 0], [w(12, 5), 1]], quita: [[w(12, 6), 0], [w(12, 8) + 0.3, 1, 'inout']], caja: [-170, -304, 340, 304] });
E.obj('movil3', 'telefono', { t0: w(11, 3), t1: TC, x: 330, y: -230, w: 160, h: 280, pop: true, avisos: [[w(12, 5), 0], [w(12, 5) + 0.4, 1, 'out']], vibra: [[w(12, 5), 0], [w(12, 5) + 0.1, 1], [w(12, 5) + 0.5, 0]], caja: [-80, -140, 120, 280] });
E.obj('carta', 'moneda', { t0: w(12, 4), t1: w(12, 5) + 0.1, entra: 0.06, sale: 0.1, r: 22, n: '✉', libre: true, estela: 5, sfx: false, inspeccion: false,
  x: [[w(12, 4), 10], [w(12, 5), 330, 'inout']], y: [[w(12, 4), -180], [w(12, 4) + 0.25, -330], [w(12, 5), -260, 'in']] });
E.sfx(w(12, 4), 'whoosh');
E.obj('rEscrito', 'rotulo', { t0: w(11, 4), t1: TC, x: 330, y: -440, texto: 'POR ESCRITO', size: 32, col: AM, peso: 700, pop: true, caja: [-120, -20, 240, 40] });
E.obj('ch11', 'chispas', { t0: wf(12, -1), t1: wf(12, -1) + 0.8, x: 10, y: -150, r0: 120, r1: 220, inspeccion: false });

// ---------- cierre: resumen y envío ----------
// 13: Y(0) el(1) logo(2) que(3) lo(4) elija(5) el(6) de(7) diseño(8)
// 14: Mándaselo(0) a(1) ese(2) compañero(3) que(4) convoca(5) reuniones(6) para(7) todo(8)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(14, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(13, 5), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(14, 0), capa: 'pantalla', x: 540, y: 960, items: ['Lo caro, antes', '10 minutos', 'Por escrito'], gap: 270,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [w(13, 6)], caja: [-400, -60, 800, 200] });
E.obj('confC', 'confeti', { t0: wf(13, -1), t1: wf(13, -1) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(wf(13, -1), 0.22); E.golpe(wf(13, -1), 0.04);
E.figura('yoF', { t0: w(14, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(14, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(14, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(14, 8)], vuelo: [[wf(14, -1), 0], [wf(14, -1) + 0.5, 1, 'in']] });
