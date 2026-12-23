// L64 · 66 días, no 21 (estilo B; reglas 15, 20, 21, 24), escena hecha a mano el 23-12-2026.
// Idea visual: desde el primer fotograma, el muñeco con la pesa y el calendario de enero que se va tachando; a mitad de
// mes deja de tacharse y la pesa cae. «21 DÍAS» tachado → contador que sube a 66 con la curva del hábito (estudio de
// Londres, 18 frente a más de 200). Punto 1: paseo de diez minutos frente a una hora de gimnasio (dos barras). Punto 2:
// taza de café y cepillo + cadena «café → hábito». Punto 3: cadena de días con un hueco que no la rompe.
// Regla 20: «Mañana sin falta.» va en bocadillo del muñeco; la voz solo narra.
// Análisis del 22-12: primer segundo con la escena llena, nada de muñeco solo sobre negro.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
const AM = '#e6ce46', ROJO = '#e4574f', CLARO = '#c9ccca', GRIS = '#8d9692';
const YX = -370, TALLA = 430;
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

// ---------- objetos propios ----------
// pesa (rot en radianes, para que se caiga)
E.tipo('pesa', (c, o, t) => {
  const r = E.kf(o.rot, t, 0); c.rotate(r);
  lineaObj(c, 10, CLARO); c.beginPath(); c.moveTo(-70, 0); c.lineTo(70, 0); c.stroke();
  c.fillStyle = CLARO; [-1, 1].forEach(s => { c.fillRect(s * 70 - 14, -38, 28, 76); c.fillRect(s * 70 + s * 14 - (s > 0 ? 0 : 14), -26, 14, 52); });
});
// calendario de 31 días; tachados = días tachados (decimal); titulo
E.tipo('calendario', (c, o, t) => {
  const n = E.kf(o.tachados, t, 0);
  c.fillStyle = '#e9ebea'; c.fillRect(-150, -130, 300, 260); c.fillStyle = ROJO; c.fillRect(-150, -130, 300, 46);
  texto(c, o.titulo || 'ENERO', 0, -107, 28, '#fff', 800, 'center');
  for (let d = 0; d < 31; d++) { const x = -125 + (d % 7) * 41.5, y = -62 + Math.floor(d / 7) * 40;
    c.fillStyle = '#c3c7c5'; c.fillRect(x - 15, y - 14, 30, 28);
    const k = cl(n - d); if (k > 0) { lineaObj(c, 5, ROJO); c.beginPath(); c.moveTo(x - 11, y - 10); c.lineTo(x - 11 + 22 * k, y + 10 * (2 * k - 1)); c.stroke(); } }
});
// curva del hábito: sube y se aplana; p 0..1 dibuja; marca en el día 66
E.tipo('curva', (c, o, t) => {
  const p = cl(E.kf(o.p, t, 0)), W = 360, H = 200;
  lineaObj(c, 4, GRIS); c.beginPath(); c.moveTo(-W / 2, -H / 2); c.lineTo(-W / 2, H / 2); c.lineTo(W / 2, H / 2); c.stroke();
  const f = x => H / 2 - H * 0.92 * (1 - Math.exp(-x / 0.3));
  lineaObj(c, 8, AM); c.beginPath(); for (let i = 0; i <= 60 * p; i++) { const x = i / 60; i ? c.lineTo(-W / 2 + W * x, f(x)) : c.moveTo(-W / 2, f(0)); } c.stroke();
  if (p > 0.66 && o.marca) { const x = 0.66; lineaObj(c, 4, CLARO); c.setLineDash([8, 8]); c.beginPath(); c.moveTo(-W / 2 + W * x, H / 2); c.lineTo(-W / 2 + W * x, f(x)); c.stroke(); c.setLineDash([]);
    c.fillStyle = AM; c.beginPath(); c.arc(-W / 2 + W * x, f(x), 12, 0, 7); c.fill(); }
});
// taza de café
E.tipo('cafe', (c, o, t) => {
  c.fillStyle = '#e9ebea'; c.beginPath(); c.roundRect(-40, -40, 80, 80, 10); c.fill();
  lineaObj(c, 8, '#e9ebea'); c.beginPath(); c.arc(44, 0, 18, -1.3, 1.3); c.stroke();
  c.fillStyle = '#7a5a2e'; c.fillRect(-32, -34, 64, 12);
  const h = (t * 1.5) % 1; lineaObj(c, 5, GRIS); c.globalAlpha *= 1 - h; [-14, 10].forEach(x => { c.beginPath(); c.moveTo(x, -50 - h * 30); c.quadraticCurveTo(x + 10, -64 - h * 30, x, -80 - h * 30); c.stroke(); });
});
// cepillo de dientes
E.tipo('cepillo', (c, o, t) => {
  c.rotate(-0.5); c.fillStyle = '#5bb4d8'; c.beginPath(); c.roundRect(-70, -9, 120, 18, 9); c.fill();
  c.fillStyle = '#e9ebea'; c.fillRect(46, -22, 34, 14);
});
// cadena de días: n eslabones encendidos (decimal); hueco = índice que falta
E.tipo('cadena', (c, o, t) => {
  const n = E.kf(o.n, t, 0), N = o.total || 7, g = o.gap || 64, hueco = o.hueco;
  for (let i = 0; i < N; i++) { const x = (i - (N - 1) / 2) * g, k = cl(n - i);
    if (i === hueco) { lineaObj(c, 5, ROJO); c.setLineDash([6, 6]); c.beginPath(); c.arc(x, 0, 24, 0, 7); c.stroke(); c.setLineDash([]); continue; }
    lineaObj(c, 6, k > 0 ? AM : '#3a3d3c'); c.beginPath(); c.arc(x, 0, 24, 0, 7); c.stroke();
    if (k > 0) { c.fillStyle = AM; c.globalAlpha *= k; c.beginPath(); c.arc(x, 0, 12, 0, 7); c.fill(); c.globalAlpha /= k; } }
});
// raya roja que tacha (p 0..1)
E.tipo('tachon', (c, o, t) => {
  const W = o.w || 200, p = cl(E.kf(o.p, t, 0)); if (p <= 0) return; lineaObj(c, 9, ROJO);
  c.beginPath(); c.moveTo(-W / 2, 4); c.lineTo(-W / 2 + W * p, -4); c.stroke();
});

E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.2 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(4, 0), gap: 70, y: 360 } });

const N = [5, 7, 9].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(11, 0) - 0.1;

E.camara([
  [0, [0, -380, 1.06]], [w(0, 6), [10, -390, 1.08]], [w(1, 0), [-5, -380, 1.03]], [w(1, 11), [5, -390, 1.07]],
  [w(2, 0), [0, -380, 1.03]], [w(2, 14), [-5, -390, 1.06]], [w(3, 0), [5, -385, 1.04]], [w(3, 7), [-5, -390, 1.07]], [w(4, 0), [0, -385, 1.04]],
  [N[0].T, [5, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(5, 6), [10, -385, 1.04]], [w(6, 0), [-10, -385, 1.06]], [w(6, 8), [5, -390, 1.05]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(7, 5), [-10, -385, 1.04]], [w(8, 0), [10, -390, 1.06]], [w(8, 8), [-5, -385, 1.05]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(9, 4), [-10, -385, 1.04]], [w(10, 0), [10, -390, 1.06]], [w(10, 10), [-5, -385, 1.07]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// ---------- gancho ----------
// 0: Te(0) apuntas(1) al(2) gimnasio(3) en(4) enero(5) A(6) finales(7) de(8) mes(9) ya(10) no(11) vas(12)
// 1: Te(0) habían(1) dicho(2) que(3) un(4) hábito(5) se(6) coge(7) en(8) 21(9) días(10) Esa(11) cuenta(12) está(13) mal(14)
// 2: En(0) una(1) universidad(2) de(3) Londres(4) siguieron(5) a(6) gente(7) que(8) intentaba(9) coger(10) un(11) hábito(12) nuevo(13) De(14) media(15) tardaron(16) 66(17) días(18)
// 3: Hubo(0) quien(1) lo(2) consiguió(3) en(4) 18(5) días(6) y(7) quien(8) tardó(9) más(10) de(11) 200(12)
// 4: Tres(0) reglas(1) para(2) llegar(3) al(4) día(5) 66(6)
E.figura('yo', { t0: 0, t1: N[0].T, sale: 0.25, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'levantar'], [w(0, 6), 'levantar'], [w(0, 10), 'triste'], [w(1, 0), 'pensar'], [w(1, 11), 'encoger'],
    [w(2, 0), 'senalar'], [w(2, 14), 'manos_cabeza'], [w(3, 0), 'senalar'], [w(3, 7), 'encoger'], [w(4, 0), 'senalar']],
  sonrisa: [[0, 1.2], [w(0, 10), -1], [w(1, 0), 0], [w(1, 11), -0.6], [w(2, 0), 0.4], [w(2, 14), -1], [w(3, 0), 0.4], [w(4, 0), 0.8]] });
E.obj('pesa0', 'pesa', { t0: 0, t1: w(1, 0), sale: 0.2, x: 140, y: -60, pop: true, rot: [[w(0, 10), 0], [w(0, 12) + 0.3, 1.3, 'out']], caja: [-90, -60, 180, 120] });
E.obj('cal0', 'calendario', { t0: 0, t1: w(1, 9), sale: 0.2, x: 140, y: -270, pop: true, tachados: [[0.1, 0], [w(0, 5) + 0.3, 9, 'lin'], [w(0, 9), 13, 'out']], caja: [-152, -132, 304, 264] });
E.obj('boca0', 'bocadillo', { t0: w(0, 7), t1: w(1, 3), sale: 0.2, x: -150, y: -480, w: 250, h: 70, texto: 'Mañana sin falta.', size: 22, pop: true,
  on: [[w(0, 7), 0], [w(0, 7) + 0.3, 1]], caja: [-125, -35, 250, 96] });
E.sfx(0.1, 'fill'); E.sfx(w(0, 5), 'fill'); E.golpe(w(0, 12) + 0.3, 0.05); E.temblor(w(0, 12) + 0.3, 6, 0.2);
// «un hábito se coge en 21 días. Esa cuenta está mal.»
E.obj('d21', 'rotulo', { t0: w(1, 9), t1: w(2, 14), sale: 0.2, x: 140, y: -300, texto: '21 DÍAS', size: 72, col: CLARO, peso: 800, pop: true, caja: [-150, -40, 300, 80] });
E.obj('tach1', 'tachon', { t0: w(1, 11), t1: w(2, 14), sale: 0.2, x: 140, y: -300, w: 300, p: [[w(1, 12), 0], [w(1, 14) + 0.2, 1, 'out']], inspeccion: false });
E.obj('mal1', 'rotulo', { t0: w(1, 13), t1: w(2, 0), sale: 0.2, x: 140, y: -190, texto: 'MAL', size: 48, col: ROJO, peso: 800, pop: true, caja: [-60, -28, 120, 56] });
E.sfx(w(1, 9), 'fill'); E.golpe(w(1, 14), 0.05);
E.obj('lon2', 'rotulo', { t0: w(2, 2), t1: w(3, 0), sale: 0.2, x: 140, y: -420, texto: 'UNIVERSIDAD DE LONDRES', size: 30, col: AM, peso: 800, pop: true, caja: [-250, -18, 500, 36] });
E.sfx(w(2, 2), 'fill');
E.obj('cur2', 'curva', { t0: w(2, 5), t1: w(4, 0), sale: 0.2, x: 140, y: -150, marca: true, pop: true, p: [[w(2, 5), 0], [w(2, 17) + 0.3, 1, 'inout']], caja: [-185, -105, 370, 210] });
E.obj('n66', 'contador', { t0: w(2, 14), t1: w(4, 0), sale: 0.2, x: 140, y: -320, size: 64, suf: ' DÍAS', miles: false, pop: true, v: [[w(2, 14), 21], [w(2, 17) + 0.4, 66, 'out']], caja: [-140, -36, 280, 72] });
E.obj('ch2', 'chispas', { t0: w(2, 17) + 0.4, t1: w(2, 17) + 1.2, x: 140, y: -320, r0: 160, r1: 240, inspeccion: false });
E.sfx(w(2, 5), 'fill'); E.destello(w(2, 17) + 0.4, 0.1);
E.obj('r18', 'contador', { t0: w(3, 4), t1: w(4, 0), sale: 0.2, x: 50, y: -390, size: 36, pre: 'DE ', miles: false, col: CLARO, pop: true, v: [[w(3, 4), 0], [w(3, 6), 18, 'out']], caja: [-75, -22, 150, 44] });
E.obj('r200', 'contador', { t0: w(3, 9), t1: w(4, 0), sale: 0.2, x: 250, y: -390, size: 36, pre: 'A ', suf: '+', miles: false, col: ROJO, pop: true, v: [[w(3, 9), 18], [w(3, 12) + 0.3, 200, 'out']], caja: [-80, -22, 160, 44] });
E.sfx(w(3, 4), 'fill'); E.sfx(w(3, 9), 'fill');
// «Tres reglas»
[0, 1, 2].forEach(i => { const a = w(4, 0) + 0.3 + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 30 + i * 120, y: -440, r: 40, n: '!', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(4, -1), 1], [wf(4, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(4, -1), 1], [wf(4, -1) + 0.3, 0.4]], caja: [-40, -40, 80, 80] }); });
E.obj('dia4', 'rotulo', { t0: w(4, 3), t1: N[0].T - 0.05, sale: 0.2, x: 150, y: -260, texto: 'DÍA 66', size: 60, col: AM, peso: 800, pop: true, caja: [-120, -34, 240, 68] });
E.destello(wf(4, -1), 0.12);

// ---------- 1 · tan pequeño que no te cueste nada ----------
// 5: La(0) primera(1) que(2) sea(3) tan(4) pequeño(5) que(6) no(7) te(8) cueste(9) nada(10)
// 6: Es(0) más(1) fácil(2) mantener(3) diez(4) minutos(5) de(6) paseo(7) que(8) una(9) hora(10) de(11) gimnasio(12)
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'preg1' });
E.figura('yo1', { t0: N[0].S - 0.1, t1: fin(1), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(5, 4), 'senalar'], [w(5, 9), 'celebrar'], [w(6, 0), 'pensar'], [w(6, 4), 'senalar'], [w(6, 9), 'manos_cabeza']],
  sonrisa: [[0, 0.4], [w(5, 9), 1.4], [w(6, 0), 0.4], [w(6, 9), -0.8]] });
E.obj('preg1', 'rotulo', { t0: N[0].S - 0.1, t1: fin(1), x: 140, y: -460, texto: 'QUE SEA PEQUEÑO', size: 40, col: AM, peso: 700, pop: true, sobrevive: true, caja: [-225, -24, 450, 48] });
E.obj('pesa1', 'pesa', { t0: w(5, 4), t1: w(6, 0), sale: 0.2, x: 140, y: -250, pop: true, s: [[w(5, 4), 1], [w(5, 6) + 0.3, 0.45, 'back']], caja: [-90, -60, 180, 120] });
E.obj('cero1', 'rotulo', { t0: w(5, 9), t1: w(6, 0), sale: 0.2, x: 140, y: -360, texto: 'ESFUERZO: CASI CERO', size: 30, col: CLARO, peso: 700, pop: true, caja: [-210, -18, 420, 36] });
E.sfx(w(5, 4), 'fill'); E.sfx(w(5, 9), 'fill');
E.obj('pas1', 'contador', { t0: w(6, 3), t1: fin(1), sale: 0.2, x: 140, y: -380, size: 34, pre: 'PASEO: ', suf: ' MIN', miles: false, pop: true, v: [[w(6, 3), 0], [w(6, 5) + 0.2, 10, 'out']], caja: [-140, -21, 280, 42] });
E.obj('bPas1', 'barra', { t0: w(6, 3), t1: fin(1), sale: 0.2, x: 140, y: -320, w: 340, h: 36, pop: true, f: [[w(6, 3), 0], [w(6, 5) + 0.2, 0.17, 'out']], caja: [-170, -18, 340, 36] });
E.obj('gim1', 'contador', { t0: w(6, 9), t1: fin(1), sale: 0.2, x: 140, y: -230, size: 34, pre: 'GIMNASIO: ', suf: ' MIN', miles: false, col: ROJO, pop: true, v: [[w(6, 9), 0], [w(6, 12) + 0.3, 60, 'out']], caja: [-175, -21, 350, 42] });
E.obj('bGim1', 'barra', { t0: w(6, 9), t1: fin(1), sale: 0.2, x: 140, y: -170, w: 340, h: 36, pop: true, f: [[w(6, 9), 0], [w(6, 12) + 0.3, 1, 'out']], caja: [-170, -18, 340, 36] });
E.sfx(w(6, 3), 'fill'); E.sfx(w(6, 9), 'fill'); E.golpe(w(6, 12) + 0.3, 0.05);

// ---------- 2 · únelo a algo que ya haces ----------
// 7: La(0) segunda(1) únelo(2) a(3) algo(4) que(5) ya(6) haces(7)
// 8: Después(0) del(1) café(2) o(3) al(4) lavarte(5) los(6) dientes(7) Así(8) no(9) dependes(10) de(11) acordarte(12)
E.numero(2, N[1].T, N[1].S, { desde: 'preg1', hacia: 'preg2' });
E.figura('yo2', { t0: N[1].S - 0.1, t1: fin(2), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(7, 2), 'ofrecer'], [w(8, 0), 'coger'], [w(8, 4), 'senalar'], [w(8, 8), 'celebrar']],
  sonrisa: [[0, 0.6], [w(7, 2), 1], [w(8, 8), 1.4]] });
E.obj('preg2', 'rotulo', { t0: N[1].S - 0.1, t1: fin(2), x: 140, y: -460, texto: 'ÚNELO A ALGO', size: 42, col: AM, peso: 700, pop: true, sobrevive: true, caja: [-180, -25, 360, 50] });
E.obj('cad2', 'cadena', { t0: w(7, 2), t1: w(8, 0), sale: 0.2, x: 140, y: -300, total: 2, gap: 210, pop: true, n: [[w(7, 2), 0], [w(7, 7) + 0.3, 2, 'lin']], inspeccion: false });
E.obj('ya2', 'rotulo', { t0: w(7, 4), t1: w(8, 0), sale: 0.2, x: 35, y: -230, texto: 'YA LO HACES', size: 22, col: CLARO, peso: 700, pop: true, caja: [-100, -13, 200, 26] });
E.obj('nu2', 'rotulo', { t0: w(7, 6), t1: w(8, 0), sale: 0.2, x: 245, y: -230, texto: 'NUEVO', size: 22, col: AM, peso: 800, pop: true, caja: [-55, -13, 110, 26] });
E.sfx(w(7, 2), 'fill'); E.sfx(w(7, 6), 'fill');
E.obj('caf2', 'cafe', { t0: w(8, 1), t1: fin(2), sale: 0.2, x: 40, y: -290, pop: true, caja: [-62, -84, 124, 128] });
E.obj('cep2', 'cepillo', { t0: w(8, 5), t1: fin(2), sale: 0.2, x: 250, y: -290, pop: true, caja: [-75, -55, 150, 110] });
E.obj('fl2', 'flecha', { t0: w(8, 8), t1: fin(2), sale: 0.2, de: [140, -200], hasta: [140, -130], w: 6, p: [[w(8, 8), 0], [w(8, 9) + 0.2, 1, 'out']], inspeccion: false });
E.obj('auto2', 'rotulo', { t0: w(8, 9), t1: fin(2), sale: 0.2, x: 140, y: -90, texto: 'SIN ACORDARTE', size: 34, col: AM, peso: 800, pop: true, caja: [-170, -20, 340, 40] });
E.sfx(w(8, 1), 'fill'); E.sfx(w(8, 5), 'fill'); E.sfx(w(8, 9), 'fill'); E.destello(w(8, 12), 0.08);

// ---------- 3 · si fallas un día, no pasa nada ----------
// 9: La(0) tercera(1) si(2) fallas(3) un(4) día(5) no(6) pasa(7) nada(8)
// 10: En(0) el(1) estudio(2) saltarse(3) un(4) día(5) apenas(6) cambió(7) el(8) resultado(9) Lo(10) que(11) estropea(12) el(13) hábito(14) es(15) dejarlo(16) por(17) un(18) día(19) malo(20)
E.numero(3, N[2].T, N[2].S, { desde: 'preg2', hacia: 'preg3' });
E.figura('yo3', { t0: N[2].S - 0.1, t1: TC, sale: 0.2, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(9, 2), 'encoger'], [w(9, 6), 'celebrar'], [w(10, 0), 'senalar'], [w(10, 10), 'pensar'], [w(10, 16), 'manos_cabeza']],
  sonrisa: [[0, 0.4], [w(9, 2), -0.4], [w(9, 6), 1.2], [w(10, 10), 0], [w(10, 16), -1.2]] });
E.obj('preg3', 'rotulo', { t0: N[2].S - 0.1, t1: TC, x: 140, y: -460, texto: 'UN FALLO NO CUENTA', size: 38, col: AM, peso: 700, pop: true, sobrevive: true, caja: [-250, -23, 500, 46] });
E.obj('cad3', 'cadena', { t0: w(9, 2), t1: w(10, 10), sale: 0.2, x: 140, y: -340, total: 7, hueco: 3, pop: true, n: [[w(9, 2), 0], [w(9, 8) + 0.3, 7, 'lin']], inspeccion: false });
E.obj('ok3', 'rotulo', { t0: w(10, 6), t1: w(10, 10), sale: 0.2, x: 140, y: -250, texto: 'CASI IGUAL', size: 40, col: AM, peso: 800, pop: true, caja: [-140, -24, 280, 48] });
E.sfx(w(9, 2), 'fill'); E.sfx(w(9, 6), 'fill'); E.sfx(w(10, 6), 'fill');
E.obj('cad3b', 'cadena', { t0: w(10, 10), t1: TC, sale: 0.2, x: 140, y: -340, total: 7, pop: true, n: [[w(10, 10), 3], [w(10, 16), 3], [w(10, 20) + 0.4, 0, 'in']], inspeccion: false });
E.obj('fin3', 'rotulo', { t0: w(10, 16), t1: TC, sale: 0.2, x: 140, y: -250, texto: 'DEJARLO', size: 44, col: ROJO, peso: 800, pop: true, caja: [-120, -26, 240, 52] });
E.sfx(w(10, 16), 'fill'); E.temblor(w(10, 20), 8, 0.3);

// ---------- cierre: resumen y envío ----------
// 11: No(0) te(1) faltaba(2) fuerza(3) de(4) voluntad(5) en(6) enero(7) Te(8) faltaba(9) más(10) de(11) un(12) mes(13)
// 12: Mándaselo(0) a(1) ese(2) amigo(3) que(4) cada(5) enero(6) se(7) apunta(8) al(9) gimnasio(10)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(12, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(11, 8), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(12, 0), capa: 'pantalla', x: 540, y: 960, items: ['Hazlo pequeño', 'Únelo a algo', 'Un fallo no es nada'], gap: 280,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [wf(11, -1)], caja: [-410, -60, 820, 200] });
E.obj('confC', 'confeti', { t0: w(11, 8), t1: w(11, 8) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(w(11, 8), 0.22); E.golpe(w(11, 8), 0.04);
E.figura('yoF', { t0: w(12, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(12, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(12, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(12, 10)], vuelo: [[wf(12, -1), 0], [wf(12, -1) + 0.5, 1, 'in']] });
