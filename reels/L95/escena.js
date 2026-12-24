// L95 · El efecto IKEA (estilo B; reglas 15, 20, 21, 24), escena hecha a mano el 24-12-2026.
// Idea visual: desde el primer fotograma, el muñeco montando una estantería que se monta tabla a tabla, se tuerce y
// suelta un tornillo. Frente a una estantería recta ya montada (tachada). «EFECTO IKEA», el estudio de 2012 con dos
// cajas y +63 % (Norton, Mochon y Ariely: 0,78 frente a 0,48 dólares). Punto 1: piezas del plan que el equipo encaja y
// la barra de implicación. Punto 2: un compañero de fuera con la lupa, 0 tornillos y 0 favores. Punto 3: el contador de
// días hasta 90 y «SE CAMBIA». Regla 20: «Ha quedado perfecta.» va en bocadillo del muñeco; la voz solo narra.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
const AM = '#e6ce46', ROJO = '#e4574f', CLARO = '#c9ccca', GRIS = '#8d9692', MADERA = '#c8a26a';
const YX = -370, TALLA = 430;
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

// ---------- objetos propios ----------
// estantería: p 0..1 se monta (laterales y 4 baldas); tuerce en radianes; col
E.tipo('estanteria', (c, o, t) => {
  const p = E.kf(o.p, t, 1), tz = E.kf(o.tuerce, t, 0), col = o.col || MADERA;
  c.save(); c.translate(0, 110); c.rotate(tz); c.translate(0, -110);
  c.fillStyle = col; const f = k => cl(p * 6 - k);
  if (f(0) > 0) c.fillRect(-90, 110 - 220 * f(0), 14, 220 * f(0));
  if (f(1) > 0) c.fillRect(76, 110 - 220 * f(1), 14, 220 * f(1));
  for (let i = 0; i < 4; i++) { const k = f(2 + i); if (k <= 0) continue; const y = 96 - i * 66; c.globalAlpha *= k; c.fillRect(-90, y - (1 - k) * 30, 180, 12); c.globalAlpha /= k; }
  c.restore();
});
E.tipo('tornillo', (c, o, t) => {
  c.rotate(E.kf(o.rot, t, 0.6)); c.fillStyle = CLARO; c.beginPath(); c.arc(0, -16, 10, 0, 7); c.fill();
  c.fillRect(-4, -10, 8, 34); lineaObj(c, 2, '#5d6160'); for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-5, -4 + i * 7); c.lineTo(5, 0 + i * 7); c.stroke(); }
});
// caja de cartón en perspectiva; montada: estantería pequeña dentro
E.tipo('caja', (c, o, t) => {
  c.fillStyle = '#a07a45'; c.fillRect(-60, -40, 120, 90); c.fillStyle = '#b88d52'; c.beginPath(); c.moveTo(-60, -40); c.lineTo(-30, -66); c.lineTo(90, -66); c.lineTo(60, -40); c.closePath(); c.fill();
  c.fillStyle = '#8a6838'; c.beginPath(); c.moveTo(60, -40); c.lineTo(90, -66); c.lineTo(90, 24); c.lineTo(60, 50); c.closePath(); c.fill();
  texto(c, 'IKEA', 0, 6, 24, '#f2e4c4', 800, 'center');
});
// piezas del plan que se encajan (n 0..3)
E.tipo('piezas', (c, o, t) => {
  const n = E.kf(o.n, t, 0), C3 = [AM, CLARO, '#5bb4d8'];
  for (let i = 0; i < 3; i++) { const k = cl(n - i); if (k <= 0) continue; const x = (i - 1) * 84, dy = (1 - k) * -80;
    c.globalAlpha *= k; c.fillStyle = C3[i]; c.beginPath(); c.roundRect(x - 40, -40 + dy, 80, 80, 10); c.fill();
    if (i < 2) { c.beginPath(); c.arc(x + 42, dy, 14, 0, 7); c.fill(); } c.globalAlpha /= k; }
});
// lupa
E.tipo('lupa', (c, o, t) => {
  c.rotate(-0.5); lineaObj(c, 10, CLARO); c.beginPath(); c.arc(0, 0, 44, 0, 7); c.stroke();
  c.beginPath(); c.moveTo(44, 0); c.lineTo(100, 0); c.stroke(); c.fillStyle = 'rgba(230,206,70,.18)'; c.beginPath(); c.arc(0, 0, 38, 0, 7); c.fill();
});
// raya roja que tacha (p 0..1); diag: tacha en diagonal
E.tipo('tachon', (c, o, t) => {
  const W = o.w || 200, H = o.h || 0, p = cl(E.kf(o.p, t, 0)); if (p <= 0) return; lineaObj(c, 9, ROJO);
  c.beginPath(); c.moveTo(-W / 2, H / 2 + 4); c.lineTo(-W / 2 + W * p, H / 2 - H * p - 4); c.stroke();
});

E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.2 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(4, 8), gap: 70, y: 360 } });

const N = [5, 7, 9].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(11, 0) - 0.1;

E.camara([
  [0, [0, -380, 1.06]], [w(0, 7), [10, -390, 1.08]], [w(1, 0), [-5, -380, 1.03]], [w(1, 5), [5, -390, 1.06]],
  [w(2, 0), [0, -380, 1.03]], [w(2, 10), [-5, -390, 1.06]], [w(3, 0), [5, -385, 1.04]], [w(3, 14), [-5, -390, 1.07]], [w(4, 0), [0, -385, 1.04]], [w(4, 8), [5, -390, 1.05]],
  [N[0].T, [5, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(6, 0), [10, -385, 1.04]], [w(6, 6), [-10, -385, 1.06]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(8, 0), [-10, -385, 1.04]], [w(8, 8), [10, -390, 1.06]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(10, 0), [-10, -385, 1.05]], [w(10, 7), [10, -390, 1.07]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// ---------- gancho ----------
// 0: Pasas(0) un(1) domingo(2) entero(3) montando(4) una(5) estantería(6) Queda(7) torcida(8) y(9) sobra(10) un(11) tornillo(12)
// 1: Y(0) aun(1) así(2) no(3) la(4) cambiarías(5) por(6) una(7) ya(8) montada(9)
// 2: Se(0) llama(1) efecto(2) IKEA(3) valoramos(4) más(5) lo(6) que(7) montamos(8) nosotros(9) aunque(10) quede(11) peor(12)
// 3: En(0) un(1) estudio(2) de(3) 2012(4) la(5) gente(6) pagaba(7) más(8) por(9) una(10) caja(11) de(12) IKEA(13) que(14) había(15) montado(16) ella(17) que(18) por(19) la(20) misma(21) caja(22) ya(23) montada(24)
// 4: En(0) el(1) trabajo(2) pasa(3) igual(4) con(5) los(6) proyectos(7) Tres(8) reglas(9) para(10) usarlo(11) sin(12) que(13) te(14) nuble(15) el(16) juicio(17)
E.figura('yo', { t0: 0, t1: N[0].T, sale: 0.25, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'meter'], [w(0, 4), 'coger'], [w(0, 7), 'celebrar'], [w(0, 10), 'encoger'], [w(1, 0), 'ofrecer'], [w(1, 5), 'apartarse'],
    [w(2, 0), 'senalar'], [w(2, 10), 'pensar'], [w(3, 0), 'senalar'], [w(3, 18), 'encoger'], [w(4, 0), 'pensar'], [w(4, 8), 'senalar']],
  sonrisa: [[0, 0.8], [w(0, 7), 1.4], [w(0, 10), 0.6], [w(1, 5), 0.4], [w(2, 0), 0.8], [w(3, 18), 0], [w(4, 8), 0.8]] });
E.obj('est0', 'estanteria', { t0: 0, t1: w(2, 0), sale: 0.2, x: [[0, 140], [w(1, 2), 140], [w(1, 3) + 0.4, 40, 'inout']], y: -130, pop: true,
  p: [[0.05, 0.25], [w(0, 6) + 0.3, 1, 'lin']], tuerce: [[w(0, 7), 0], [w(0, 8) + 0.3, 0.12, 'back']], caja: [-110, -125, 220, 240] });
E.obj('tor0', 'tornillo', { t0: w(0, 10), t1: w(1, 2), sale: 0.2, x: 285, y: -30, pop: true, rot: [[w(0, 10), -1], [w(0, 12), 1.4, 'out']], caja: [-22, -30, 44, 60] });
E.obj('boca0', 'bocadillo', { t0: w(0, 7), t1: w(1, 6), sale: 0.2, x: -150, y: -480, w: 270, h: 70, texto: 'Ha quedado perfecta.', size: 22, pop: true,
  on: [[w(0, 7), 0], [w(0, 7) + 0.3, 1]], caja: [-135, -35, 270, 96] });
[0.05, w(0, 4), w(0, 10)].forEach(t => E.sfx(t, 'fill')); E.temblor(w(0, 8), 6, 0.25); E.golpe(w(0, 12), 0.04);
// «no la cambiarías por una ya montada»
E.obj('rec1', 'estanteria', { t0: w(1, 7), t1: w(2, 0), sale: 0.2, x: 260, y: -130, col: GRIS, pop: true, p: 1, caja: [-100, -112, 200, 225] });
E.obj('tach1', 'tachon', { t0: w(1, 8), t1: w(2, 0), sale: 0.2, x: 260, y: -130, w: 200, h: 220, p: [[w(1, 8), 0], [w(1, 9) + 0.3, 1, 'out']], inspeccion: false });
E.obj('mia1', 'rotulo', { t0: w(1, 3), t1: w(2, 0), sale: 0.2, x: 40, y: -330, texto: 'LA MÍA', size: 30, col: AM, peso: 800, pop: true, caja: [-75, -18, 150, 36] });
E.sfx(w(1, 3), 'fill'); E.sfx(w(1, 7), 'fill'); E.golpe(w(1, 9) + 0.3, 0.04);
// «Se llama efecto IKEA»
E.obj('ik2', 'rotulo', { t0: w(2, 2), t1: w(3, 0), sale: 0.2, x: 140, y: -460, texto: 'EFECTO IKEA', size: 52, col: AM, peso: 800, pop: true, caja: [-200, -30, 400, 60] });
E.obj('ch2', 'chispas', { t0: w(2, 3), t1: w(2, 3) + 0.8, x: 140, y: -460, r0: 210, r1: 290, inspeccion: false });
E.golpe(w(2, 3), 0.05); E.destello(w(2, 3), 0.1);
E.obj('est2', 'estanteria', { t0: w(2, 4), t1: w(3, 0), sale: 0.2, x: 140, y: -130, pop: true, p: 1, tuerce: 0.12, caja: [-110, -125, 220, 240] });
E.obj('val2', 'rotulo', { t0: w(2, 5), t1: w(3, 0), sale: 0.2, x: 140, y: -380, texto: 'VALE MÁS', size: 40, col: CLARO, peso: 800, pop: true, caja: [-129, -24, 258, 48] });
E.obj('peor2', 'rotulo', { t0: w(2, 11), t1: w(3, 0), sale: 0.2, x: 140, y: -320, texto: 'AUNQUE ESTÉ PEOR', size: 28, col: ROJO, peso: 800, pop: true, caja: [-183, -17, 365, 34] });
E.sfx(w(2, 5), 'fill'); E.sfx(w(2, 11), 'fill');
// «En un estudio de 2012… pagaba más»
E.obj('an3', 'contador', { t0: w(3, 1), t1: w(4, 0), sale: 0.2, x: 140, y: -460, size: 44, pre: 'ESTUDIO ', miles: false, pop: true, v: [[w(3, 1), 1990], [w(3, 4) + 0.3, 2012, 'out']], caja: [-170, -26, 340, 52] });
E.obj('cajA', 'caja', { t0: w(3, 10), t1: w(4, 0), sale: 0.2, x: 40, y: -130, pop: true, caja: [-62, -68, 154, 120] });
E.obj('cajB', 'caja', { t0: w(3, 19), t1: w(4, 0), sale: 0.2, x: 250, y: -130, pop: true, caja: [-62, -68, 154, 120] });
E.obj('tuA', 'rotulo', { t0: w(3, 15), t1: w(4, 0), sale: 0.2, x: 30, y: -250, texto: 'LA MONTAS TÚ', size: 22, col: AM, peso: 800, pop: true, caja: [-118, -14, 236, 28] });
E.obj('yaB', 'rotulo', { t0: w(3, 22), t1: w(4, 0), sale: 0.2, x: 280, y: -250, texto: 'YA MONTADA', size: 22, col: CLARO, peso: 800, pop: true, caja: [-106, -14, 211, 28] });
E.obj('pct3', 'contador', { t0: w(3, 22), t1: w(4, 0), sale: 0.2, x: 140, y: -360, size: 56, pre: '+', suf: ' %', miles: false, pop: true, v: [[w(3, 22), 0], [w(3, 24) + 0.5, 63, 'out']], caja: [-100, -32, 200, 64] });
E.sfx(w(3, 1), 'fill'); E.sfx(w(3, 10), 'fill'); E.sfx(w(3, 19), 'fill'); E.destello(w(3, 24) + 0.5, 0.1);
// «En el trabajo pasa igual con los proyectos. Tres reglas»
E.obj('tra4', 'rotulo', { t0: w(4, 1), t1: w(4, 8), sale: 0.2, x: 140, y: -300, texto: 'TAMBIÉN EN EL TRABAJO', size: 34, col: AM, peso: 800, pop: true, caja: [-267, -20, 534, 40] });
E.obj('pz4', 'piezas', { t0: w(4, 6), t1: w(4, 8), sale: 0.2, x: 140, y: -180, n: 3, pop: true, caja: [-130, -42, 260, 84] });
E.sfx(w(4, 1), 'fill');
[0, 1, 2].forEach(i => { const a = w(4, 8) + 0.3 + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 30 + i * 120, y: -440, r: 40, n: '!', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(4, -1), 1], [wf(4, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(4, -1), 1], [wf(4, -1) + 0.3, 0.4]], caja: [-40, -40, 80, 80] }); });
E.obj('jui4', 'rotulo', { t0: w(4, 12), t1: N[0].T - 0.05, sale: 0.2, x: 140, y: -250, texto: 'SIN QUE TE CIEGUE', size: 34, col: CLARO, peso: 800, pop: true, caja: [-206, -20, 412, 40] });
E.destello(wf(4, -1), 0.12);

// ---------- 1 · deja que tu equipo ponga su parte ----------
// 5: La(0) primera(1) deja(2) que(3) tu(4) equipo(5) ponga(6) su(7) parte(8)
// 6: Si(0) ayudan(1) a(2) diseñar(3) el(4) plan(5) lo(6) defienden(7) como(8) suyo(9)
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'preg1' });
E.figura('yo1', { t0: N[0].S - 0.1, t1: fin(1), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(5, 2), 'ofrecer'], [w(6, 0), 'senalar'], [w(6, 6), 'celebrar']], sonrisa: [[0, 0.6], [w(5, 2), 1], [w(6, 6), 1.4]] });
E.obj('preg1', 'rotulo', { t0: N[0].S - 0.1, t1: fin(1), x: 140, y: -460, texto: 'QUE PONGAN SU PARTE', size: 36, col: AM, peso: 700, pop: true, sobrevive: true, caja: [-262, -22, 523, 44] });
E.obj('pz1', 'piezas', { t0: w(5, 4), t1: fin(1), sale: 0.2, x: 140, y: -360, pop: true, n: [[w(5, 4), 0], [w(6, 5) + 0.3, 3, 'lin']], caja: [-130, -42, 260, 84] });
[0, 1].forEach(i => E.figura('eq' + i, { t0: w(5, 5) + i * 0.15, t1: fin(1), sale: 0.2, x: 90 + i * 170, talla: 240, color: 'gris', cara: true, dir: i ? -1 : 1,
  poses: [[0, 'de_pie'], [w(6, 1), 'coger'], [w(6, 6), 'celebrar']], sonrisa: [[0, 0.4], [w(6, 6), 1.2]] }));
E.obj('suyo1', 'rotulo', { t0: w(6, 7), t1: fin(1), sale: 0.2, x: 140, y: -270, texto: 'LO DEFIENDEN', size: 30, col: AM, peso: 800, pop: true, caja: [-130, -18, 260, 36] });
E.sfx(w(5, 4), 'fill'); E.sfx(w(5, 5), 'fill'); E.sfx(w(6, 1), 'fill'); E.sfx(w(6, 7), 'fill'); E.destello(w(6, 9), 0.08);

// ---------- 2 · que lo juzgue alguien de fuera ----------
// 7: La(0) segunda(1) que(2) lo(3) juzgue(4) alguien(5) de(6) fuera(7)
// 8: Alguien(0) que(1) no(2) haya(3) puesto(4) ni(5) un(6) tornillo(7) y(8) que(9) no(10) te(11) deba(12) ningún(13) favor(14)
E.numero(2, N[1].T, N[1].S, { desde: 'preg1', hacia: 'preg2' });
E.figura('yo2', { t0: N[1].S - 0.1, t1: fin(2), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(7, 2), 'ofrecer'], [w(8, 0), 'senalar'], [w(8, 8), 'pensar']], sonrisa: [[0, 0.6], [w(8, 8), 0.2]] });
E.obj('preg2', 'rotulo', { t0: N[1].S - 0.1, t1: fin(2), x: 140, y: -460, texto: 'ALGUIEN DE FUERA', size: 40, col: AM, peso: 700, pop: true, sobrevive: true, caja: [-233, -24, 466, 48] });
E.figura('fuera2', { t0: w(7, 5), t1: fin(2), sale: 0.2, x: 320, talla: 280, dir: -1, color: 'gris', cara: true, poses: [[0, 'de_pie'], [w(7, 7), 'senalar']], sonrisa: [[0, 0]] });
E.obj('est7', 'estanteria', { t0: w(7, 2), t1: fin(2), sale: 0.2, x: 70, y: -130, pop: true, p: 1, tuerce: 0.12, s: 0.8, caja: [-90, -102, 180, 196] });
E.obj('lupa7', 'lupa', { t0: w(7, 7), t1: fin(2), sale: 0.2, x: 40, y: -330, pop: true, caja: [-50, -90, 140, 140] });
E.obj('tor8', 'contador', { t0: w(8, 4), t1: fin(2), sale: 0.2, x: 300, y: -400, size: 28, pre: 'TORNILLOS: ', miles: false, col: CLARO, pop: true, v: 0, caja: [-130, -17, 260, 34] });
E.obj('fav8', 'contador', { t0: w(8, 12), t1: fin(2), sale: 0.2, x: 300, y: -345, size: 28, pre: 'FAVORES: ', miles: false, col: CLARO, pop: true, v: 0, caja: [-110, -17, 220, 34] });
E.sfx(w(7, 2), 'fill'); E.sfx(w(7, 5), 'fill'); E.sfx(w(7, 7), 'fill'); E.sfx(w(8, 4), 'fill'); E.sfx(w(8, 12), 'fill');

// ---------- 3 · ponle fecha de caducidad ----------
// 9: La(0) tercera(1) ponle(2) fecha(3) de(4) caducidad(5)
// 10: Si(0) en(1) tres(2) meses(3) no(4) da(5) resultados(6) se(7) cambia(8) aunque(9) sea(10) tuyo(11)
E.numero(3, N[2].T, N[2].S, { desde: 'preg2', hacia: 'preg3' });
E.figura('yo3', { t0: N[2].S - 0.1, t1: TC, sale: 0.2, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(9, 2), 'senalar'], [w(10, 4), 'pensar'], [w(10, 7), 'apartarse'], [w(10, 10), 'encoger']], sonrisa: [[0, 0.6], [w(10, 4), 0], [w(10, 10), -0.4]] });
E.obj('preg3', 'rotulo', { t0: N[2].S - 0.1, t1: TC, x: 140, y: -460, texto: 'FECHA DE CADUCIDAD', size: 38, col: AM, peso: 700, pop: true, sobrevive: true, caja: [-261, -23, 522, 46] });
E.obj('dias10', 'contador', { t0: w(9, 3), t1: TC, sale: 0.2, x: 140, y: -370, size: 44, pre: 'DÍA ', miles: false, pop: true, v: [[w(9, 3), 0], [w(10, 3) + 0.3, 90, 'lin']], caja: [-110, -26, 220, 52] });
E.obj('bDias10', 'barra', { t0: w(9, 3), t1: TC, sale: 0.2, x: 140, y: -300, w: 340, h: 40, pop: true, f: [[w(9, 3), 0], [w(10, 3) + 0.3, 1, 'lin']], caja: [-170, -20, 340, 40] });
E.obj('res10', 'rotulo', { t0: w(10, 5), t1: TC, sale: 0.2, x: 140, y: -230, texto: 'SIN RESULTADOS', size: 30, col: CLARO, peso: 800, pop: true, caja: [-166, -18, 332, 36] });
E.obj('cam10', 'rotulo', { t0: w(10, 7), t1: TC, sale: 0.2, x: 140, y: -150, texto: 'SE CAMBIA', size: 48, col: ROJO, peso: 800, pop: true, caja: [-162, -28, 324, 56] });
E.sfx(w(9, 3), 'fill'); E.sfx(w(10, 5), 'fill'); E.golpe(w(10, 8), 0.05); E.temblor(w(10, 8), 8, 0.3);

// ---------- cierre: resumen y envío ----------
// 11: La(0) estantería(1) sigue(2) torcida(3) Que(4) te(5) costara(6) un(7) domingo(8) no(9) la(10) endereza(11)
// 12: Mándaselo(0) a(1) ese(2) compañero(3) que(4) defiende(5) su(6) idea(7) aunque(8) no(9) funcione(10)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(12, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(11, 4), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(12, 0), capa: 'pantalla', x: 540, y: 960, items: ['Que participen', 'Juez de fuera', 'Con caducidad'], gap: 280,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [wf(11, -1)], caja: [-410, -60, 820, 200] });
E.obj('confC', 'confeti', { t0: w(11, 4), t1: w(11, 4) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(w(11, 4), 0.22); E.golpe(w(11, 4), 0.04);
E.figura('yoF', { t0: w(12, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(12, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(12, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(12, 10)], vuelo: [[wf(12, -1), 0], [wf(12, -1) + 0.5, 1, 'in']] });
