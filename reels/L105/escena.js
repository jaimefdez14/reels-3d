// L105 · El efecto Mateo (estilo B; reglas 15, 20, 21, 24), escena hecha a mano el 21-12-2026.
// Idea visual: los proyectos buenos (carpetas amarillas) se apilan junto al compañero gris; los que nadie quiere
// (carpetas grises) junto al muñeco. «EFECTO MATEO» y la frase del Evangelio mientras la pila amarilla sigue creciendo.
// Merton, 1968: dos científicos, el mismo descubrimiento y la estrella para el más conocido. La bola que rueda y crece
// con los años. Punto 1: una carpeta con estrella, 30 días que se rellenan y una cifra (+18 %). Punto 2: el correo de tres
// líneas que vuela al jefe. Punto 3: dos carpetas encadenadas con flecha y el contador de proyectos. Cierre y envío.
// Regla 20: «Otro para mí.» va en bocadillo del muñeco; la voz solo narra.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
const AM = '#e6ce46', ROJO = '#e4574f', CLARO = '#c9ccca';
const YX = -370, TALLA = 430;
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

// ---------- objetos propios ----------
// carpeta: amarilla (buena) o gris (la que nadie quiere); estrella opcional (e 0..1); check opcional (k 0..1)
function carpeta(c, col, x, y, W, H) {
  c.fillStyle = col; c.beginPath(); c.moveTo(x - W / 2, y - H / 2 - 10); c.lineTo(x - W / 2 + W * 0.35, y - H / 2 - 10); c.lineTo(x - W / 2 + W * 0.42, y - H / 2);
  c.lineTo(x + W / 2, y - H / 2); c.lineTo(x + W / 2, y + H / 2); c.lineTo(x - W / 2, y + H / 2); c.closePath(); c.fill();
}
function estrella(c, x, y, r, col) {
  c.fillStyle = col; c.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
  c.closePath(); c.fill();
}
E.tipo('carpeta', (c, o, t) => {
  const W = o.w || 150, H = o.h || 105, e = cl(E.kf(o.e, t, 0)), k = cl(E.kf(o.k, t, 0));
  carpeta(c, o.col || AM, 0, 0, W, H);
  if (e > 0) estrella(c, 0, 4, 30 * e, '#111');
  if (k > 0) { lineaObj(c, 10, '#111'); c.beginPath(); c.moveTo(-28, 4); c.lineTo(-28 + 20 * cl(k * 2), 4 + 20 * cl(k * 2));
    if (k > 0.5) c.lineTo(-8 + 40 * cl(k * 2 - 1), 24 - 46 * cl(k * 2 - 1)); c.stroke(); }
});
// pila de carpetas en el suelo: n (decimal) carpetas; la última entra cayendo
E.tipo('pila', (c, o, t) => {
  const n = E.kf(o.n, t, 0), W = o.w || 110, H = 26, col = o.col || AM;
  for (let i = 0; i < Math.ceil(n); i++) {
    const f = cl(n - i), y = -H / 2 - i * (H + 4) - (1 - f) * 120;
    c.save(); c.globalAlpha *= f; carpeta(c, i % 2 ? col : (o.col2 || col), (i % 2 ? 6 : -6), y, W, H - 6); c.restore();
  }
});
// bola que rueda y crece (r con keyframes); se apoya en el suelo
E.tipo('bola', (c, o, t) => {
  const r = E.kf(o.r, t, 20); c.fillStyle = AM; c.beginPath(); c.arc(0, -r, r, 0, 7); c.fill();
  const a = E.kf(o.giro, t, 0); lineaObj(c, Math.max(3, r * 0.08), '#b89f2a');
  c.beginPath(); c.moveTo(0, -r); c.lineTo(Math.cos(a) * r * 0.8, -r + Math.sin(a) * r * 0.8); c.stroke();
});
// estrella que aparece (s 0..1)
E.tipo('estrella', (c, o, t) => { const s = cl(E.kf(o.s, t, 1)); if (s > 0) estrella(c, 0, 0, (o.r || 40) * s, AM); });
// sobre con tres líneas que se escriben (p 0..3)
E.tipo('correo', (c, o, t) => {
  const p = E.kf(o.p, t, 0), W = 200, H = 130;
  c.fillStyle = '#e9ebea'; c.fillRect(-W / 2, -H / 2, W, H);
  lineaObj(c, 5, '#7d8a83'); c.beginPath(); c.moveTo(-W / 2, -H / 2); c.lineTo(0, -5); c.lineTo(W / 2, -H / 2); c.stroke();
  for (let i = 0; i < 3; i++) { const f = cl(p - i); if (f <= 0) continue; lineaObj(c, 8, i === 2 ? '#c9a92a' : '#5d6160');
    c.beginPath(); c.moveTo(-70, 18 + i * 18); c.lineTo(-70 + 140 * f * (i === 2 ? 0.7 : 1), 18 + i * 18); c.stroke(); }
});

E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.2 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(5, 0), gap: 70, y: 360 } });

const N = [6, 8, 10].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(12, 0) - 0.1;

E.camara([
  [0, [0, -380, 1.04]], [w(0, 9), [10, -390, 1.07]], [w(1, 0), [-5, -380, 1.03]], [w(1, 6), [5, -390, 1.06]],
  [w(2, 0), [0, -380, 1.03]], [w(2, 9), [-5, -390, 1.06]], [w(3, 0), [5, -385, 1.04]], [w(3, 12), [-5, -390, 1.06]],
  [w(4, 0), [0, -380, 1.03]], [w(4, 7), [10, -390, 1.07]], [w(5, 0), [0, -385, 1.04]],
  [N[0].T, [5, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(6, 6), [10, -385, 1.04]], [w(7, 0), [-10, -385, 1.06]], [w(7, 8), [5, -390, 1.05]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(8, 5), [-10, -385, 1.04]], [w(9, 0), [10, -390, 1.06]], [w(9, 9), [-5, -385, 1.05]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(10, 2), [-10, -385, 1.04]], [w(11, 0), [10, -390, 1.06]], [w(11, 5), [-5, -385, 1.07]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// ---------- gancho ----------
// 0: Un(0) compañero(1) hizo(2) un(3) buen(4) proyecto(5) hace(6) dos(7) años(8) Desde(9) entonces(10) todos(11) los(12) buenos(13) se(14) los(15) dan(16) a(17) él(18)
// 1: Y(0) a(1) ti(2) te(3) tocan(4) los(5) que(6) nadie(7) quiere(8)
// 2: Se(0) llama(1) efecto(2) Mateo(3) por(4) la(5) frase(6) del(7) Evangelio(8) al(9) que(10) tiene(11) se(12) le(13) dará(14) más(15)
// 3: Lo(0) describió(1) un(2) sociólogo(3) en(4) 1968(5) si(6) dos(7) científicos(8) descubren(9) lo(10) mismo(11) el(12) mérito(13) se(14) lo(15) lleva(16) el(17) más(18) conocido(19)
// 4: Una(0) pequeña(1) ventaja(2) al(3) principio(4) se(5) hace(6) enorme(7) con(8) los(9) años(10)
// 5: Tres(0) reglas(1) para(2) que(3) el(4) efecto(5) juegue(6) a(7) tu(8) favor(9)
E.figura('yo', { t0: 0, t1: N[0].T, sale: 0.25, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(0, 1), 'senalar'], [w(0, 9), 'pensar'], [w(1, 0), 'encoger'], [w(1, 7), 'triste'],
    [w(2, 0), 'senalar'], [w(2, 9), 'pensar'], [w(3, 0), 'senalar'], [w(3, 12), 'encoger'], [w(4, 0), 'ofrecer'], [w(4, 7), 'celebrar'], [w(5, 0), 'senalar']],
  sonrisa: [[0, 0.4], [w(0, 9), -0.2], [w(1, 0), -0.8], [w(1, 7), -1.3], [w(2, 0), 0.4], [w(3, 12), -0.4], [w(4, 0), 0.6], [w(4, 7), 1.4], [w(5, 0), 0.8]] });
E.figura('comp0', { t0: w(0, 1), t1: w(3, 0), sale: 0.2, x: 280, talla: 300, dir: -1, color: 'gris', cara: true,
  poses: [[0, 'de_pie'], [w(0, 5), 'ofrecer'], [w(0, 11), 'celebrar'], [w(1, 0), 'de_pie'], [w(2, 12), 'celebrar']],
  sonrisa: [[0, 0.4], [w(0, 11), 1.4]] });
E.obj('car0', 'carpeta', { t0: w(0, 4), t1: w(0, 9), sale: 0.2, x: 120, y: -380, pop: true, e: [[w(0, 4), 0], [w(0, 5) + 0.3, 1, 'back']], caja: [-78, -65, 156, 120] });
E.obj('hace0', 'contador', { t0: w(0, 6), t1: w(0, 9), sale: 0.2, x: 90, y: -230, size: 40, pre: 'HACE ', suf: ' AÑOS', miles: false, pop: true, v: [[w(0, 6), 0], [w(0, 8) + 0.2, 2, 'out']], caja: [-140, -24, 280, 48] });
E.sfx(w(0, 4), 'fill'); E.sfx(w(0, 6), 'fill');
E.obj('pilaA', 'pila', { t0: w(0, 9), t1: w(3, 0), sale: 0.2, x: 120, y: 0, col: AM, col2: '#d8bd38',
  n: [[w(0, 9), 1], [w(0, 18) + 0.3, 5, 'lin'], [w(2, 9), 5], [w(2, 15) + 0.3, 8, 'lin']], caja: [-62, -240, 124, 240] });
E.obj('buenos0', 'rotulo', { t0: w(0, 12), t1: w(2, 0), sale: 0.2, x: 120, y: -365, texto: 'LOS BUENOS', size: 30, col: AM, peso: 700, pop: true, caja: [-105, -18, 210, 36] });
[w(0, 11), w(0, 13), w(0, 15), w(0, 17)].forEach(t => E.sfx(t, 'fill'));
// «Y a ti te tocan los que nadie quiere»
E.obj('pilaB', 'pila', { t0: w(1, 3), t1: w(3, 0), sale: 0.2, x: -110, y: 0, w: 100, col: '#5d6160', col2: '#6f7372',
  n: [[w(1, 3), 0], [w(1, 8) + 0.3, 4, 'lin']], caja: [-56, -130, 112, 130] });
E.obj('boca1', 'bocadillo', { t0: w(1, 4), t1: w(2, 2), sale: 0.2, x: -150, y: -480, w: 240, h: 70, texto: 'Otro para mí.', size: 24, pop: true,
  on: [[w(1, 4), 0], [w(1, 4) + 0.3, 1]], caja: [-120, -35, 240, 96] });
E.obj('nadie1', 'rotulo', { t0: w(1, 6), t1: w(2, 0), sale: 0.2, x: 0, y: -300, texto: 'NADIE LOS QUIERE', size: 28, col: ROJO, peso: 700, pop: true, caja: [-160, -17, 320, 34] });
E.sfx(w(1, 4), 'fill'); E.sfx(w(1, 6), 'fill'); E.golpe(w(1, 8), 0.04);
// «Se llama efecto Mateo… al que tiene, se le dará más»
E.obj('mateo2', 'rotulo', { t0: w(2, 2), t1: w(3, 0), sale: 0.2, x: 140, y: -470, texto: 'EFECTO MATEO', size: 46, col: AM, peso: 800, pop: true, caja: [-200, -27, 400, 54] });
E.obj('ch2', 'chispas', { t0: w(2, 3), t1: w(2, 3) + 0.8, x: 140, y: -470, r0: 220, r1: 310, inspeccion: false });
E.golpe(w(2, 3), 0.05); E.destello(w(2, 3), 0.1);
E.obj('frase2', 'rotulo', { t0: w(2, 9), t1: w(3, 0), sale: 0.2, x: 100, y: -390, texto: '«AL QUE TIENE, MÁS»', size: 32, col: CLARO, peso: 700, pop: true, caja: [-200, -19, 400, 38] });
[w(2, 10), w(2, 12), w(2, 14)].forEach(t => E.sfx(t, 'fill'));
// «Lo describió un sociólogo en 1968: dos científicos… el mérito, para el más conocido»
E.obj('anio3', 'contador', { t0: w(3, 1), t1: w(4, 0), sale: 0.2, x: 140, y: -470, size: 46, miles: false, pop: true, v: [[w(3, 2), 1900], [w(3, 5) + 0.3, 1968, 'out']], caja: [-90, -27, 180, 54] });
E.obj('merton3', 'rotulo', { t0: w(3, 3), t1: w(3, 6), sale: 0.2, x: 140, y: -390, texto: 'SOCIÓLOGO', size: 30, col: CLARO, peso: 700, pop: true, caja: [-100, -18, 200, 36] });
E.sfx(w(3, 2), 'fill');
[60, 250].forEach((x, i) => E.figura('c3' + i, { t0: w(3, 6) + i * 0.15, t1: w(4, 0), sale: 0.2, x, talla: 260, dir: -1, color: 'gris', cara: true,
  poses: [[0, 'de_pie'], [w(3, 9), 'ofrecer'], [w(3, 16), i ? 'celebrar' : 'triste']], sonrisa: [[0, 0.4], [w(3, 16), i ? 1.4 : -1.2]] }));
E.obj('mismo3', 'rotulo', { t0: w(3, 9), t1: w(3, 13), sale: 0.2, x: 155, y: -390, texto: 'EL MISMO DESCUBRIMIENTO', size: 28, col: CLARO, peso: 700, pop: true, caja: [-235, -17, 470, 34] });
E.obj('merito3', 'rotulo', { t0: w(3, 13), t1: w(4, 0), sale: 0.2, x: 155, y: -390, texto: 'EL MÉRITO', size: 34, col: AM, peso: 700, pop: true, caja: [-110, -20, 220, 40] });
E.obj('est3', 'estrella', { t0: w(3, 16), t1: w(4, 0), sale: 0.2, x: 250, y: -320, r: 34, s: [[w(3, 16), 0], [w(3, 17) + 0.3, 1, 'back']], caja: [-36, -36, 72, 72] });
E.obj('chE3', 'chispas', { t0: w(3, 17), t1: w(3, 17) + 0.8, x: 250, y: -320, r0: 60, r1: 120, inspeccion: false });
E.sfx(w(3, 9), 'fill'); E.sfx(w(3, 13), 'fill'); E.golpe(w(3, 17), 0.05); E.destello(w(3, 17), 0.08);
// «Una pequeña ventaja al principio se hace enorme con los años»
E.obj('bola4', 'bola', { t0: w(4, 0), t1: w(5, 0), sale: 0.2, x: [[w(4, 0), -120], [w(4, 10) + 0.3, 200, 'inout']], y: 0, pop: true,
  r: [[w(4, 0), 18], [w(4, 4), 24], [w(4, 10) + 0.3, 120, 'in']], giro: [[w(4, 0), 0], [w(4, 10) + 0.3, 14, 'inout']], caja: [-122, -242, 244, 242] });
E.obj('anios4', 'contador', { t0: w(4, 5), t1: w(5, 0), sale: 0.2, x: 140, y: -440, size: 40, pre: 'AÑOS: ', miles: false, pop: true, v: [[w(4, 5), 0], [w(4, 10) + 0.3, 10, 'lin']], caja: [-110, -24, 220, 48] });
E.sfx(w(4, 0), 'whoosh'); E.sfx(w(4, 5), 'fill'); E.golpe(w(4, 7), 0.05); E.temblor(w(4, 7), 6, 0.25);
// «Tres reglas»
[0, 1, 2].forEach(i => { const a = w(5, 0) + 0.3 + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 30 + i * 120, y: -440, r: 40, n: '+', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(5, -1), 1], [wf(5, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(5, -1), 1], [wf(5, -1) + 0.3, 0.4]], caja: [-40, -40, 80, 80] }); });
E.destello(wf(5, -1), 0.12);

// ---------- 1 · un éxito pequeño que se vea ----------
// 6: La(0) primera(1) busca(2) un(3) éxito(4) pequeño(5) que(6) se(7) vea(8)
// 7: Un(0) proyecto(1) de(2) un(3) mes(4) que(5) se(6) pueda(7) resumir(8) en(9) una(10) cifra(11)
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'preg1' });
E.figura('yo1', { t0: N[0].S - 0.1, t1: fin(1), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(6, 2), 'senalar'], [w(7, 0), 'pensar'], [w(7, 8), 'senalar'], [w(7, 11), 'celebrar']],
  sonrisa: [[0, 0.4], [w(6, 2), 0.8], [w(7, 0), 0.2], [w(7, 11), 1.5]] });
E.obj('preg1', 'rotulo', { t0: N[0].S - 0.1, t1: fin(1), x: 140, y: -460, texto: 'UN ÉXITO PEQUEÑO', size: 42, col: AM, peso: 700, pop: true, sobrevive: true, caja: [-230, -25, 460, 50] });
E.obj('car1', 'carpeta', { t0: w(6, 3), t1: fin(1), sale: 0.2, x: 140, y: -270, w: 130, h: 90, pop: true, e: [[w(6, 6), 0], [w(6, 8) + 0.3, 1, 'back']], caja: [-68, -57, 136, 104] });
E.obj('chC1', 'chispas', { t0: w(6, 8), t1: w(6, 8) + 0.8, x: 140, y: -270, r0: 90, r1: 160, inspeccion: false });
E.sfx(w(6, 3), 'fill'); E.destello(w(6, 8), 0.08);
E.obj('dias1', 'contador', { t0: w(7, 0), t1: w(7, 7), sale: 0.2, x: 140, y: -380, size: 40, pre: 'DÍAS: ', miles: false, pop: true, v: [[w(7, 0), 0], [w(7, 4) + 0.3, 30, 'out']], caja: [-110, -24, 220, 48] });
E.obj('bMes1', 'barra', { t0: w(7, 0), t1: fin(1), sale: 0.2, x: 140, y: -160, w: 320, h: 40, pop: true, f: [[w(7, 0), 0], [w(7, 4) + 0.3, 1, 'out']], caja: [-160, -20, 320, 40] });
E.sfx(w(7, 0), 'fill');
E.obj('cifra1', 'contador', { t0: w(7, 8), t1: fin(1), sale: 0.2, x: 140, y: -385, size: 60, pre: '+', suf: ' %', miles: false, pop: true, v: [[w(7, 8), 0], [w(7, 11) + 0.3, 18, 'out']], caja: [-110, -35, 220, 70] });
E.sfx(w(7, 8), 'fill'); E.golpe(w(7, 11) + 0.3, 0.05);

// ---------- 2 · que lo sepa quien decide ----------
// 8: La(0) segunda(1) que(2) lo(3) sepa(4) quien(5) decide(6)
// 9: Escríbele(0) tres(1) líneas(2) a(3) tu(4) jefe(5) con(6) el(7) resultado(8) Lo(9) que(10) no(11) se(12) cuenta(13) no(14) ha(15) pasado(16)
E.numero(2, N[1].T, N[1].S, { desde: 'preg1', hacia: 'preg2' });
E.figura('yo2', { t0: N[1].S - 0.1, t1: fin(2), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(8, 2), 'senalar'], [w(9, 0), 'ofrecer'], [w(9, 9), 'pensar'], [w(9, 13), 'encoger']],
  sonrisa: [[0, 0.4], [w(8, 2), 0.8], [w(9, 9), 0], [w(9, 14), -0.4]] });
E.obj('preg2', 'rotulo', { t0: N[1].S - 0.1, t1: fin(2), x: 140, y: -460, texto: 'QUE LO SEPA QUIEN DECIDE', size: 34, col: AM, peso: 700, pop: true, sobrevive: true, caja: [-250, -21, 500, 42] });
E.figura('jefe2', { t0: w(8, 4), t1: fin(2), sale: 0.2, x: 290, talla: 300, dir: -1, color: 'gris', cara: true,
  poses: [[0, 'de_pie'], [w(9, 7), 'coger'], [w(9, 9), 'celebrar'], [w(9, 13), 'pensar']], sonrisa: [[0, 0], [w(9, 9), 1.2], [w(9, 13), 0]] });
E.obj('lin2', 'contador', { t0: w(9, 0), t1: w(9, 9), sale: 0.2, x: 60, y: -390, size: 36, pre: 'LÍNEAS: ', miles: false, pop: true, v: [[w(9, 0), 0], [w(9, 2) + 0.3, 3, 'lin']], caja: [-110, -22, 220, 44] });
E.obj('mail2', 'correo', { t0: w(9, 0), t1: w(9, 9), sale: 0.15, x: [[w(9, 7), 60], [w(9, 8) + 0.2, 110, 'in']], y: -260, pop: true,
  p: [[w(9, 0), 0], [w(9, 2) + 0.4, 3, 'lin']], caja: [-102, -67, 204, 134] });
E.sfx(w(9, 0), 'fill'); E.sfx(w(9, 7), 'whoosh'); E.destello(w(9, 9), 0.06);
E.obj('nopas2', 'rotulo', { t0: w(9, 11), t1: fin(2), sale: 0.2, x: 60, y: -380, texto: 'SIN CONTAR = NO PASÓ', size: 28, col: ROJO, peso: 700, pop: true, caja: [-200, -17, 400, 34] });
E.obj('car2', 'carpeta', { t0: w(9, 11), t1: fin(2), sale: 0.2, x: 60, y: -250, w: 120, h: 84, col: AM, pop: true, e: 1,
  caja: [-62, -54, 124, 96] });
E.obj('cr2', 'chispas', { t0: w(9, 9), t1: w(9, 9) + 0.8, x: 290, y: -320, r0: 60, r1: 130, inspeccion: false });
E.sfx(w(9, 11), 'fill'); E.temblor(w(9, 14), 6, 0.25); E.golpe(w(9, 16), 0.04);

// ---------- 3 · encadena el siguiente ----------
// 10: La(0) tercera(1) encadena(2) el(3) siguiente(4)
// 11: Pide(0) el(1) próximo(2) proyecto(3) el(4) mismo(5) día(6) que(7) entregues(8) este(9)
E.numero(3, N[2].T, N[2].S, { desde: 'preg2', hacia: 'preg3' });
E.figura('yo3', { t0: N[2].S - 0.1, t1: TC, sale: 0.2, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(10, 2), 'senalar'], [w(11, 0), 'ofrecer'], [w(11, 5), 'senalar'], [w(11, 9), 'celebrar']],
  sonrisa: [[0, 0.4], [w(10, 2), 0.8], [w(11, 9), 1.5]] });
E.obj('preg3', 'rotulo', { t0: N[2].S - 0.1, t1: TC, x: 140, y: -460, texto: 'ENCADENA EL SIGUIENTE', size: 38, col: AM, peso: 700, pop: true, sobrevive: true, caja: [-240, -23, 480, 46] });
E.obj('c3a', 'carpeta', { t0: w(10, 2), t1: TC, sale: 0.2, x: 20, y: -270, w: 130, h: 90, pop: true, k: [[w(11, 7), 0], [w(11, 9) + 0.3, 1, 'out']], caja: [-68, -57, 136, 104] });
E.obj('fl3', 'flecha', { t0: w(10, 4), t1: TC, sale: 0.2, de: [95, -270], hasta: [195, -270], curva: -0.35, w: 6, p: [[w(10, 4), 0], [w(10, 4) + 0.4, 1, 'out']], inspeccion: false });
E.obj('c3b', 'carpeta', { t0: w(10, 4), t1: TC, sale: 0.2, x: 270, y: -270, w: 130, h: 90, pop: true, col: '#d8bd38', caja: [-68, -57, 136, 104] });
E.sfx(w(10, 2), 'fill'); E.sfx(w(10, 4), 'whoosh');
E.obj('proy3', 'contador', { t0: w(11, 0), t1: TC, sale: 0.2, x: 140, y: -380, size: 40, pre: 'PROYECTOS: ', miles: false, pop: true, v: [[w(11, 0), 1], [w(11, 3) + 0.3, 2, 'out']], caja: [-150, -24, 300, 48] });
E.obj('dia3', 'rotulo', { t0: w(11, 4), t1: TC, sale: 0.2, x: 140, y: -150, texto: 'EL MISMO DÍA', size: 40, col: AM, peso: 800, pop: true, caja: [-160, -24, 320, 48] });
E.obj('bDia3', 'barra', { t0: w(11, 4), t1: TC, sale: 0.2, x: 140, y: -90, w: 320, h: 30, pop: true, f: [[w(11, 4), 0], [w(11, 9) + 0.3, 1, 'lin']], caja: [-160, -15, 320, 30] });
E.sfx(w(11, 0), 'fill'); E.sfx(w(11, 4), 'fill'); E.golpe(w(11, 9), 0.05); E.destello(w(11, 9), 0.08);

// ---------- cierre: resumen y envío ----------
// 12: Dentro(0) de(1) dos(2) años(3) los(4) buenos(5) proyectos(6) te(7) los(8) ofrecerán(9) a(10) ti(11)
// 13: Mándaselo(0) a(1) ese(2) compañero(3) al(4) que(5) siempre(6) le(7) tocan(8) los(9) proyectos(10) que(11) nadie(12) quiere(13)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(13, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(12, 4), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(13, 0), capa: 'pantalla', x: 540, y: 960, items: ['Un éxito pequeño', 'Díselo al jefe', 'Encadena otro'], gap: 280,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [wf(12, -1)], caja: [-410, -60, 820, 200] });
E.obj('confC', 'confeti', { t0: w(12, 9), t1: w(12, 9) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(w(12, 9), 0.22); E.golpe(w(12, 9), 0.04);
E.figura('yoF', { t0: w(13, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(13, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(13, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(13, 12)], vuelo: [[wf(13, -1), 0], [wf(13, -1) + 0.5, 1, 'in']] });
