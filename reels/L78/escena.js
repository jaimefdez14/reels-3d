// L78 · Tu nómina (estilo B; reglas 15, 20, 21, 24), escena rehecha a mano el 08-12-2026.
// Idea visual: tres columnas de dinero que se llenan mientras sus contadores ruedan (1.600 a tu cuenta, 2.000 bruto,
// 2.600 lo que cuestas); una raya marca los mil euros de diferencia, que se parten en 600 (la empresa, a la Seguridad
// Social) y 400 (tu cotización y el IRPF). Punto 1: dos ofertas con 12 y 14 pagas que se rellenan. Punto 2: el tarro de
// Hacienda se llena moneda a moneda cada mes y, en la declaración, de golpe. Punto 3: la base de cotización sostiene
// tres barras (paro, baja, jubilación) que se rellenan.
// Regla 20: «¿Y a mí por qué me llegan 1.600?» va en bocadillo del muñeco durante el gancho; la voz solo narra.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
const dib = E.dib;
E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.15 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(3, 23), gap: 70, y: 360 } });

const N = [4, 6, 9].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(11, 0) - 0.1;   // resumen
const AM = '#e6ce46', GRIS = '#9a9c9b', ROJO = '#e4574f';
const YX = -370, TALLA = 430;

// ---------- objetos propios ----------
// columna de dinero: w, h (alto lleno), f 0..1 relleno, corte (fracción desde abajo donde empieza el tramo marcado),
// hl 0..1 tramo marcado (se oscurece con borde discontinuo), rotulo debajo
E.tipo('columna', (c, o, t) => {
  const W = o.w || 150, H = o.h || 300, f = E.clamp(E.kf(o.f, t, 1)), co = E.kf(o.corte, t, 1), hl = E.clamp(E.kf(o.hl, t, 0));
  c.fillStyle = '#0e1311'; dib.lineaObj(c, 4, '#56605a'); c.beginPath(); c.roundRect(-W / 2, -H, W, H, 10); c.fill(); c.stroke();
  const fh = (H - 12) * f;
  if (fh > 0) {
    const g = c.createLinearGradient(0, -H, 0, 0); g.addColorStop(0, dib.C.amL); g.addColorStop(1, dib.C.amD); c.fillStyle = g;
    c.beginPath(); c.roundRect(-W / 2 + 6, -6 - fh, W - 12, fh, 6); c.fill();
    const ch = (H - 12) * co;
    if (hl > 0 && fh > ch) {
      c.save(); c.beginPath(); c.rect(-W / 2 + 6, -6 - fh, W - 12, fh - ch); c.clip();
      c.fillStyle = `rgba(14,19,17,${0.72 * hl})`; c.fillRect(-W / 2, -H, W, H);
      dib.lineaObj(c, 5, `rgba(230,206,70,${0.55 * hl})`); for (let x = -W; x < W; x += 22) { c.beginPath(); c.moveTo(x, -6 - ch); c.lineTo(x + 60, -6 - fh); c.stroke(); }
      c.restore();
      dib.lineaObj(c, 4, dib.mix('#56605a', '#f4d955', hl)); c.setLineDash([12, 9]); c.beginPath(); c.moveTo(-W / 2 - 14, -6 - ch); c.lineTo(W / 2 + 14, -6 - ch); c.stroke(); c.setLineDash([]);
    }
  }
  if (o.rotulo) dib.texto(c, o.rotulo, 0, 46, o.rsize || 26, dib.mix('#9a9c9b', dib.C.amTxt, E.clamp(E.kf(o.rluz, t, 0))), 700, 'center', false, 'middle', 3);
});
// raya discontinua horizontal que se dibuja de izquierda a derecha (p 0..1)
E.tipo('raya', (c, o, t) => { const L = o.largo || 500, p = E.clamp(E.kf(o.p, t, 1)); if (p <= 0) return;
  dib.lineaObj(c, 4, dib.C.txt); c.setLineDash([14, 10]); c.beginPath(); c.moveTo(0, 0); c.lineTo(L * p, 0); c.stroke(); c.setLineDash([]); });
// oferta de trabajo: tarjeta con letra y n pagas (casillas) que se encienden (p); on 0..1 gris→amarillo
E.tipo('oferta', (c, o, t) => {
  const W = o.w || 230, H = o.h || 300, n = o.n || 12, p = E.kf(o.p, t, 0), on = E.clamp(E.kf(o.on, t, 0.5));
  c.fillStyle = '#0e1311'; dib.lineaObj(c, 5, dib.mix('#56605a', '#f4d955', on)); c.beginPath(); c.roundRect(-W / 2, -H / 2, W, H, 18); c.fill(); c.stroke();
  dib.texto(c, 'OFERTA ' + (o.letra || 'A'), 0, -H / 2 + 42, 30, dib.mix('#9a9c9b', dib.C.amTxt, on), 700, 'center', false, 'middle', 3);
  const cols = 4, s = 38, gap = 10, x0 = -(cols * s + (cols - 1) * gap) / 2, y0 = -H / 2 + 82;
  for (let i = 0; i < n; i++) { const x = x0 + (i % cols) * (s + gap), y = y0 + Math.floor(i / cols) * (s + gap), k = E.clamp(p - i);
    c.fillStyle = dib.mix('#1d2421', i >= 12 ? '#f4d955' : (on > 0.5 ? '#e6ce46' : '#9a9c9b'), k);
    c.beginPath(); c.roundRect(x, y, s, s, 7); c.fill(); }
  dib.texto(c, (o.pagas || n) + ' PAGAS', 0, H / 2 - 30, 26, dib.mix('#9a9c9b', dib.C.amTxt, on), 700, 'center', false, 'middle', 3);
});
// losa amarilla con texto (la base que sostiene)
E.tipo('losa', (c, o, t) => { const W = o.w || 440, H = o.h || 90;
  const g = c.createLinearGradient(0, -H / 2, 0, H / 2); g.addColorStop(0, dib.C.amL); g.addColorStop(1, dib.C.amD); c.fillStyle = g;
  c.beginPath(); c.roundRect(-W / 2, -H / 2, W, H, 12); c.fill(); dib.texto(c, o.texto || 'BASE', 0, 2, 40, dib.C.amOsc, 800, 'center', false, 'middle', 6); });

E.camara([
  [0, [0, -380, 1.04]], [w(0, 6), [10, -385, 1.06]], [w(1, 0), [0, -385, 1.04]], [w(1, 5), [10, -390, 1.07]], [w(2, 0), [0, -380, 1.03]],
  [w(2, 12), [10, -390, 1.06]], [w(3, 0), [0, -385, 1.04]], [w(3, 10), [-10, -385, 1.05]], [w(3, 23), [0, -380, 1.03]], [N[0].T, [5, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(5, 0), [10, -385, 1.04]], [w(5, 9), [-10, -385, 1.05]], [w(5, 18), [10, -390, 1.06]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(7, 0), [-10, -385, 1.04]], [w(8, 0), [10, -385, 1.05]], [w(8, 9), [-5, -390, 1.07]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(10, 0), [-10, -385, 1.04]], [w(10, 10), [10, -385, 1.06]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// ---------- gancho ----------
// 0: Cobras(0) 2.000(1) euros(2) brutos(3) al(4) mes(5) A(6) tu(7) cuenta(8) llegan(9) unos(10) 1.600(11)
// 1: Y(0) a(1) tu(2) empresa(3) le(4) cuestas(5) unos(6) 2.600(7)
// 2: Entre(0) lo(1) que(2) pagan(3) por(4) ti(5) y(6) lo(7) que(8) te(9) llega(10) hay(11) mil(12) euros(13) cada(14) mes(15)
// 3: Unos(0) 600(1) los(2) paga(3) tu(4) empresa(5) a(6) la(7) Seguridad(8) Social(9) Los(10) otros(11) 400(12) te(13) los(14) descuentan(15) a(16) ti(17)
//    tu(18) cotización(19) y(20) el(21) IRPF(22) Tres(23) cifras(24) de(25) tu(26) nómina(27) que(28) conviene(29) entender(30)
const T3 = wf(3, 22) + 0.05;   // las columnas se van; entra la nómina
E.figura('yo', { t0: 0, t1: N[0].T, sale: 0.25, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'senalar'], [w(0, 6), 'pensar'], [w(0, 9), 'senalar'], [wf(0, -1), 'encoger'], [w(1, 3), 'senalar'],
    [w(2, 0), 'pensar'], [w(2, 11), 'manos_cabeza'], [w(3, 0), 'senalar'], [w(3, 13), 'encoger'], [w(3, 18), 'senalar'],
    [T3, 'pensar'], [w(3, 26), 'ofrecer']],
  sonrisa: [[0, 1], [w(0, 9), 0.4], [wf(0, -1), -0.8], [w(1, 5), -0.2], [w(2, 11), -1.3], [w(3, 0), 0.2], [w(3, 13), -0.6], [T3, 0.6], [w(3, 26), 1]] });
const COL = [
  { id: 'colC', x: -95, h: 234, v: 1600, lab: 'A TU CUENTA', a: w(0, 9) - 0.1, b: w(0, 11) + 0.3 },
  { id: 'colB', x: 130, h: 292, v: 2000, lab: 'BRUTO', a: w(0, 1) - 0.1, b: w(0, 3) + 0.2 },
  { id: 'colE', x: 350, h: 380, v: 2600, lab: 'LO QUE CUESTAS', a: w(1, 3), b: w(1, 7) + 0.3 },
];
COL.forEach(q => {
  const o = { t0: 0, t1: T3, sale: 0.3, x: q.x, w: 150, h: q.h, rotulo: q.lab, rluz: [[q.a, 0], [q.a + 0.3, 1]], refl: false,
    f: [[q.a, 0], [q.b, 1, 'out']], caja: [-75, -q.h, 150, q.h + 64] };
  if (q.id === 'colE') { o.corte = [[0, 0.616], [w(3, 0), 0.616], [w(3, 0) + 0.01, 0.768]]; o.hl = [[w(2, 2), 0], [w(2, 4), 1], [w(2, 15), 1], [w(3, 0), 0.3], [w(3, 1), 1]]; }
  if (q.id === 'colB') { o.corte = 0.8; o.hl = [[w(3, 11), 0], [w(3, 12) + 0.2, 1]]; }
  E.obj(q.id, 'columna', o);
  E.sfx(q.a, 'fill');
  E.obj('v' + q.id, 'contador', { t0: q.a, t1: q.id === 'colC' ? T3 : w(q.id === 'colB' ? 2 : 3, 0), sale: 0.2, x: q.x, y: -q.h - 52, size: 48, suf: ' €', pop: true,
    v: [[q.a + 0.1, 0], [q.b, q.v, 'out']], barrido: [q.b + 0.05], caja: [-100, -28, 200, 56] });
  E.obj('ch' + q.id, 'chispas', { t0: q.b, t1: q.b + 0.8, x: q.x, y: -q.h - 52, r0: 70, r1: 160, inspeccion: false });
});
E.golpe(w(0, 11) + 0.3, 0.04); E.golpe(w(1, 7) + 0.3, 0.05); E.destello(w(1, 7) + 0.3, 0.1);
E.obj('boca', 'bocadillo', { t0: wf(0, -1) + 0.2, t1: w(2, 0), sale: 0.2, x: -80, y: -480, w: 420, h: 76, texto: '¿Y a mí por qué me llegan 1.600?', size: 24, pop: true,
  on: [[wf(0, -1) + 0.2, 0], [wf(0, -1) + 0.5, 1]], caja: [-210, -38, 420, 102] });
// «Entre lo que pagan por ti y lo que te llega hay mil euros cada mes»: la raya del 1.600 cruza hasta la columna de 2.600
E.obj('raya', 'raya', { t0: w(2, 5), t1: T3, sale: 0.3, x: -170, y: -240, largo: 615, p: [[w(2, 6), 0], [w(2, 10), 1, 'inout']], inspeccion: false });
E.obj('mil', 'contador', { t0: w(2, 11), t1: w(3, 0), sale: 0.2, x: 100, y: -440, size: 60, suf: ' €', pop: true,
  v: [[w(2, 12), 0], [w(2, 13) + 0.3, 1000, 'out']], barrido: [w(2, 13) + 0.35], caja: [-130, -36, 260, 72] });
E.obj('chMil', 'chispas', { t0: w(2, 13) + 0.3, t1: w(2, 13) + 1.1, x: 100, y: -440, r0: 100, r1: 200, inspeccion: false });
E.temblor(w(2, 13), 10, 0.35);
// «Unos 600 los paga tu empresa a la Seguridad Social»
E.obj('v600', 'contador', { t0: w(3, 0) + 0.05, t1: T3, sale: 0.25, x: 350, y: -432, size: 48, suf: ' €', pop: true,
  v: [[w(3, 1) - 0.2, 0], [w(3, 1) + 0.3, 600, 'out']], caja: [-110, -30, 220, 60] });
E.obj('rotSS', 'rotulo', { t0: w(3, 7), t1: T3, sale: 0.25, x: 320, y: -490, texto: 'SEGURIDAD SOCIAL', size: 24, col: GRIS, peso: 700, pop: true, caja: [-125, -14, 250, 28] });
// «Los otros 400 te los descuentan a ti: tu cotización y el IRPF»
E.obj('v400', 'contador', { t0: w(3, 11), t1: T3, sale: 0.25, x: 130, y: -350, size: 48, suf: ' €', pop: true,
  v: [[w(3, 12) - 0.2, 0], [w(3, 12) + 0.3, 400, 'out']], caja: [-100, -30, 200, 60] });
E.obj('rotCot', 'rotulo', { t0: w(3, 19) - 0.1, t1: T3, sale: 0.25, x: 100, y: -430, texto: 'COTIZACIÓN E IRPF', size: 24, col: GRIS, peso: 700, pop: true, caja: [-125, -14, 250, 28] });
E.sfx(w(3, 1), 'fill'); E.sfx(w(3, 12), 'fill');
E.temblor(w(3, 15), 8, 0.3);
// «Tres cifras de tu nómina que conviene entender»: tres monedas
[0, 1, 2].forEach(i => { const a = w(3, 24) + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 0 + i * 130, y: -300, r: 44, n: '€', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 0.4]], caja: [-44, -44, 88, 88] }); });
E.obj('rotNom', 'rotulo', { t0: w(3, 26), t1: N[0].T, sale: 0.2, x: 130, y: -440, texto: 'TU NÓMINA', size: 44, col: AM, peso: 700, pop: true, caja: [-130, -26, 260, 52] });
E.destello(wf(3, -1), 0.12);

// ---------- 1 · el bruto anual ----------
// 4: La(0) primera(1) el(2) bruto(3) anual(4)
// 5: Es(0) la(1) cifra(2) que(3) se(4) negocia(5) en(6) una(7) entrevista(8) Si(9) comparas(10) ofertas(11) por(12) lo(13) que(14) llega(15) cada(16) mes(17)
//    comparas(18) mal(19) cambian(20) las(21) pagas(22) y(23) la(24) retención(25)
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'rotBA' });
const CO = w(5, 9);   // entran las ofertas
E.figura('yo1', { t0: N[0].S - 0.1, t1: fin(1), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(4, 3), 'senalar'], [w(5, 0), 'ofrecer'], [w(5, 5), 'ofrecer'], [CO, 'pensar'], [w(5, 11), 'senalar'], [w(5, 18), 'encoger'], [w(5, 20), 'senalar']],
  sonrisa: [[0, 0.4], [w(4, 3), 1], [w(5, 5), 1.2], [CO, 0.4], [w(5, 18), -0.8], [w(5, 20), 0.6]] });
E.obj('rotBA', 'rotulo', { t0: N[0].S - 0.1, t1: CO, sale: 0.25, x: 130, y: -470, texto: 'BRUTO ANUAL', size: 46, col: AM, peso: 700, pop: true, caja: [-150, -26, 300, 52] });
E.figura('entrev', { t0: N[0].S + 0.2, t1: CO, sale: 0.25, x: 350, talla: 380, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(5, 4), 'ofrecer'], [w(5, 8), 'pensar']], sonrisa: 0.6 });
E.obj('bocaE', 'bocadillo', { t0: w(4, 4), t1: CO, sale: 0.2, x: 370, y: -450, w: 130, h: 64, on: 1, pop: true, caja: [-65, -32, 130, 90] });
E.sfx(w(4, 3), 'fill');
E.obj('ofA', 'oferta', { t0: CO, t1: fin(1), x: 30, y: -235, letra: 'A', n: 12, pop: true, on: [[0, 0.6], [w(5, 20), 0.6], [w(5, 22), 0.2]],
  p: [[w(5, 11), 0], [w(5, 17), 12, 'lin']], caja: [-115, -150, 230, 300] });
E.obj('ofB', 'oferta', { t0: CO + 0.12, t1: fin(1), x: 300, y: -235, letra: 'B', n: 14, pop: true, sobrevive: true, on: [[0, 0.6], [w(5, 20), 0.6], [w(5, 22), 1]],
  p: [[w(5, 11), 0], [w(5, 17), 12, 'lin'], [w(5, 21), 12], [w(5, 22) + 0.3, 14, 'out']], barrido: [w(5, 22) + 0.35], caja: [-115, -150, 230, 300] });
E.sfx(w(5, 11), 'fill'); E.sfx(w(5, 21), 'fill');
E.obj('rotMal', 'rotulo', { t0: w(5, 18), t1: fin(1), x: 165, y: -440, texto: 'COMPARAS MAL', size: 40, col: ROJO, peso: 700, pop: true, caja: [-150, -24, 300, 48] });
E.temblor(w(5, 19), 10, 0.35);
E.obj('chB', 'chispas', { t0: w(5, 22) + 0.3, t1: w(5, 22) + 1.1, x: 300, y: -235, r0: 140, r1: 240, inspeccion: false });

// ---------- 2 · la retención de IRPF ----------
// 6: La(0) segunda(1) la(2) retención(3) de(4) IRPF(5)
// 7: Es(0) lo(1) que(2) Hacienda(3) te(4) descuenta(5) cada(6) mes(7) a(8) cuenta(9) de(10) la(11) renta(12)
// 8: Si(0) te(1) retienen(2) de(3) menos(4) cobras(5) más(6) ahora(7) y(8) pagas(9) en(10) la(11) declaración(12) de(13) la(14) renta(15)
E.numero(2, N[1].T, N[1].S, { desde: 'ofB', hacia: 'tarro' });
E.figura('yo2', { t0: N[1].S - 0.1, t1: fin(2), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(6, 3), 'senalar'], [w(7, 3), 'senalar'], [w(7, 5), 'encoger'], [w(8, 2), 'pensar'], [w(8, 5), 'celebrar'], [w(8, 9), 'manos_cabeza']],
  sonrisa: [[0, 0.3], [w(7, 5), -0.5], [w(8, 5), 1.5], [w(8, 9), -1.4]] });
E.obj('rotIRPF', 'rotulo', { t0: N[1].S - 0.1, t1: w(7, 5), sale: 0.25, x: 130, y: -470, texto: 'RETENCIÓN DE IRPF', size: 42, col: AM, peso: 700, pop: true, caja: [-215, -24, 430, 48] });
E.obj('tarro', 'tarro', { t0: N[1].S - 0.1, t1: fin(2), x: 300, w: 180, h: 240, rotulo: 'HACIENDA', pop: true, sobrevive: true, refl: false,
  nivel: [[0, 0], [w(7, 5) + 0.5, 0], [w(7, 5) + 0.7, 0.14], [w(7, 7) + 0.5, 0.14], [w(7, 7) + 0.7, 0.28], [w(7, 9) + 0.5, 0.28], [w(7, 9) + 0.7, 0.42],
    [w(8, 9) + 0.5, 0.42], [w(8, 12) + 0.7, 0.92, 'out']], barrido: [w(8, 12) + 0.8], caja: [-90, -240, 180, 300] });
E.obj('sueldo', 'pila', { t0: w(7, 0), t1: fin(2), x: -120, n: 11, w: 150, hh: 26, refl: true,
  k: [[w(7, 0), 0], [w(7, 3), 8, 'out'], [w(7, 5) + 0.05, 8], [w(7, 5) + 0.2, 7], [w(7, 7) + 0.05, 7], [w(7, 7) + 0.2, 6], [w(7, 9) + 0.05, 6], [w(7, 9) + 0.2, 5],
    [w(8, 5), 5], [w(8, 7) + 0.3, 9, 'out'], [w(8, 9), 9], [w(8, 12) + 0.4, 4, 'lin']], caja: [-75, -240, 150, 240] });
E.sfx(w(7, 0), 'fill'); E.sfx(w(8, 5), 'fill');
E.obj('meses', 'dias', { t0: w(7, 5), t1: w(8, 2), sale: 0.2, x: 130, y: -470, letras: ['E', 'F', 'M', 'A'], gap: 80, pop: true,
  luz: [[w(7, 5), 0], [w(7, 7), 1], [w(7, 9), 2], [w(7, 12), 3]], caja: [-160, -32, 320, 64] });
const vuela = (id, a, n0) => E.obj(id, 'moneda', { t0: a, t1: a + 0.6, entra: 0.06, sale: 0.12, r: 22, n: '', libre: true, estela: 5, sfx: n0, inspeccion: false,
  x: [[a, -120], [a + 0.5, 300, 'inout']], y: [[a, -230], [a + 0.25, -360], [a + 0.5, -150, 'in']] });
[w(7, 5), w(7, 7), w(7, 9)].forEach((a, i) => vuela('mm' + i, a, true));
E.obj('rotMenos', 'rotulo', { t0: w(8, 2), t1: w(8, 9), sale: 0.2, x: 130, y: -470, texto: 'TE RETIENEN DE MENOS', size: 36, col: GRIS, peso: 700, pop: true, caja: [-215, -22, 430, 44] });
E.obj('rotDecl', 'rotulo', { t0: w(8, 11), t1: fin(2), x: 130, y: -470, texto: 'DECLARACIÓN DE LA RENTA', size: 34, col: ROJO, peso: 700, pop: true, caja: [-230, -20, 460, 40] });
[0, 1, 2, 3, 4].forEach(i => vuela('md' + i, w(8, 9) + 0.2 + i * 0.16, i === 0));
E.temblor(w(8, 12), 12, 0.4); E.golpe(w(8, 12), 0.05);

// ---------- 3 · la base de cotización ----------
// 9: La(0) tercera(1) la(2) base(3) de(4) cotización(5)
// 10: Con(0) ella(1) se(2) calcula(3) lo(4) que(5) cobrarás(6) de(7) paro(8) de(9) baja(10) y(11) de(12) jubilación(13)
E.numero(3, N[2].T, N[2].S, { desde: 'tarro', hacia: 'base' });
E.figura('yo3', { t0: N[2].S - 0.1, t1: TC, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(9, 3), 'senalar'], [w(10, 0), 'pensar'], [w(10, 6), 'senalar'], [wf(10, -1), 'celebrar']],
  sonrisa: [[0, 0.4], [w(9, 3), 1], [w(10, 0), 0.5], [wf(10, -1), 1.5]] });
E.obj('rotBC', 'rotulo', { t0: N[2].S - 0.1, t1: TC, x: 130, y: -480, texto: 'BASE DE COTIZACIÓN', size: 40, col: AM, peso: 700, pop: true, caja: [-215, -24, 430, 48] });
E.obj('base', 'losa', { t0: N[2].S - 0.1, t1: TC, x: 150, y: -48, w: 440, h: 90, pop: true, refl: false, barrido: [w(10, 3)], caja: [-220, -45, 440, 90] });
[['PARO', 8, 0.7], ['BAJA', 10, 0.6], ['JUBILACIÓN', 13, 0.85]].forEach(([s, k, f], i) => {
  E.obj('bar' + i, 'relleno', { t0: w(10, 3) + i * 0.15, t1: TC, x: 150, y: -365 + i * 100, w: 420, h: 50, pop: true, rotulo: s,
    f: [[w(10, k) - 0.05, 0], [w(10, k) + 0.5, f, 'out']], caja: [-210, -59, 420, 84] });
  E.sfx(w(10, k), 'fill'); });
E.obj('chBase', 'chispas', { t0: wf(10, -1), t1: wf(10, -1) + 0.8, x: 150, y: -48, r0: 120, r1: 240, inspeccion: false });
E.destello(wf(10, -1), 0.12);

// ---------- cierre: resumen y envío ----------
// 11: Tu(0) nómina(1) no(2) es(3) solo(4) lo(5) que(6) te(7) ingresan(8) es(9) lo(10) que(11) cobrarás(12) el(13) día(14) que(15) no(16) trabajes(17)
// 12: Mándaselo(0) a(1) ese(2) amigo(3) que(4) solo(5) mira(6) la(7) última(8) línea(9) de(10) la(11) nómina(12)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(12, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(11, 9), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(12, 0), capa: 'pantalla', x: 540, y: 960, items: ['Bruto anual', 'Retención', 'Cotización'], gap: 270,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [w(11, 12)], caja: [-400, -60, 800, 200] });
E.obj('confC', 'confeti', { t0: wf(11, -1), t1: wf(11, -1) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(wf(11, -1), 0.22); E.golpe(wf(11, -1), 0.04);
E.figura('yoF', { t0: w(12, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(12, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(12, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(12, 12)], vuelo: [[wf(12, -1), 0], [wf(12, -1) + 0.5, 1, 'in']] });
