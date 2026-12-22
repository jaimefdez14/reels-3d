// L96 · Las ventanas rotas (estilo B; reglas 15, 20, 21, 24), escena hecha a mano el 22-12-2026.
// Idea visual: el fregadero de la oficina con una taza sucia; los días pasan y las tazas suben a diez. «VENTANAS ROTAS»,
// 1982, y un edificio en el que se rompe una ventana y luego las demás (contador de rotas 1 → 12). Punto 1: la taza que
// se limpia el mismo día; el plazo que se pasa y la primera ventana que se raja. Punto 2: la hoja de normas; poner una
// norma (1 min) frente a quitar una costumbre (6 meses), dos barras. Punto 3: el reloj del jefe que llega a las diez y
// la reunión de las 9:00 tachada. Cierre: resumen y envío.
// Regla 20: «Total, si ya está así.» va en bocadillo del muñeco; la voz solo narra.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
const AM = '#e6ce46', ROJO = '#e4574f', CLARO = '#c9ccca';
const YX = -370, TALLA = 430;
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

// ---------- objetos propios ----------
function taza(c, x, y, s, sucia) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = '#e9ebea'; c.beginPath(); c.roundRect(-22, -28, 44, 46, 6); c.fill();
  lineaObj(c, 6, '#e9ebea'); c.beginPath(); c.arc(24, -6, 11, -1.2, 1.2); c.stroke();
  if (sucia > 0) { c.globalAlpha *= sucia; c.fillStyle = '#7a5a2e'; c.beginPath(); c.arc(-8, -6, 6, 0, 7); c.arc(8, 6, 5, 0, 7); c.arc(-2, 10, 4, 0, 7); c.fill(); }
  c.restore();
}
// fregadero con n tazas (la primera, sucia según «sucia»); las demás, siempre sucias
E.tipo('fregadero', (c, o, t) => {
  const n = E.kf(o.n, t, 1), su = cl(E.kf(o.sucia, t, 1));
  lineaObj(c, 7, '#8d9692'); c.beginPath(); c.moveTo(-170, -10); c.lineTo(-150, 70); c.lineTo(150, 70); c.lineTo(170, -10); c.stroke();
  lineaObj(c, 6, '#8d9692'); c.beginPath(); c.moveTo(120, -10); c.lineTo(120, -80); c.quadraticCurveTo(120, -100, 95, -100); c.lineTo(80, -100); c.stroke();
  const P = [[-90, 40], [-30, 44], [30, 42], [-60, 0], [0, 4], [60, 2], [-90, -38], [-30, -36], [30, -40], [-60, -76]];
  for (let i = 0; i < Math.min(10, Math.ceil(n)); i++) { const k = cl(n - i); c.save(); c.globalAlpha *= k; taza(c, P[i][0], P[i][1] - (1 - k) * 60, 0.9, i === 0 ? su : 1); c.restore(); }
});
// edificio de 3 x 4 ventanas; rotas (decimal) = cuántas están rotas, en orden
const ORDEN = [5, 0, 10, 3, 7, 1, 11, 8, 2, 9, 4, 6];
E.tipo('edificio', (c, o, t) => {
  const r = E.kf(o.rotas, t, 0);
  c.fillStyle = '#2b2e2d'; c.fillRect(-130, -190, 260, 300);
  for (let i = 0; i < 12; i++) { const x = (i % 3 - 1) * 78, y = (Math.floor(i / 3) - 1.5) * 68 - 40;
    const k = ORDEN.indexOf(i), rota = cl(r - k);
    c.fillStyle = rota > 0 ? '#151716' : '#c9ccca'; c.fillRect(x - 26, y - 22, 52, 44);
    if (rota > 0) { lineaObj(c, 4, rota > 0.5 ? ROJO : '#8d9692'); c.beginPath(); c.moveTo(x - 20, y - 18); c.lineTo(x + 2, y + 2); c.lineTo(x - 8, y + 18); c.moveTo(x + 2, y + 2); c.lineTo(x + 22, y - 10); c.stroke(); } }
});
// una ventana sola que se raja (p 0..1)
E.tipo('ventana', (c, o, t) => {
  const p = cl(E.kf(o.p, t, 0)); c.fillStyle = '#2b2e2d'; c.fillRect(-80, -70, 160, 140);
  c.fillStyle = '#c9ccca'; c.fillRect(-66, -56, 132, 112);
  if (p > 0) { lineaObj(c, 6, ROJO); c.beginPath(); const P = [[-50, -44], [-6, 0], [-30, 46], [-6, 0], [56, -30], [-6, 0], [40, 50]];
    const m = Math.floor(P.length * p); c.moveTo(P[0][0], P[0][1]); for (let i = 1; i <= m && i < P.length; i++) c.lineTo(P[i][0], P[i][1]); c.stroke(); }
});
// hoja con tres normas que se escriben (p 0..3)
E.tipo('hoja', (c, o, t) => {
  const p = E.kf(o.p, t, 0); c.fillStyle = '#e9ebea'; c.fillRect(-80, -100, 160, 200);
  for (let i = 0; i < 3; i++) { const f = cl(p - i); if (f <= 0) continue;
    c.fillStyle = AM; c.beginPath(); c.arc(-52, -50 + i * 50, 8, 0, 7); c.fill();
    lineaObj(c, 8, '#5d6160'); c.beginPath(); c.moveTo(-34, -50 + i * 50); c.lineTo(-34 + 92 * f, -50 + i * 50); c.stroke(); }
});
// reloj de pared con la hora (h decimal, 9 → 10)
E.tipo('hora', (c, o, t) => {
  const r = o.r || 90, h = E.kf(o.h, t, 9), a = (h % 12) / 12 * 2 * Math.PI - Math.PI / 2, m = (h % 1) * 2 * Math.PI - Math.PI / 2;
  c.fillStyle = C.relleno; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); lineaObj(c, 6, C.linea); c.stroke();
  for (let i = 0; i < 12; i++) { const an = i / 12 * 2 * Math.PI; lineaObj(c, 5, '#8d9692'); c.beginPath(); c.moveTo(Math.cos(an) * r * 0.84, Math.sin(an) * r * 0.84); c.lineTo(Math.cos(an) * r, Math.sin(an) * r); c.stroke(); }
  lineaObj(c, 9, o.col || C.txt); c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * r * 0.5, Math.sin(a) * r * 0.5); c.stroke();
  lineaObj(c, 6, C.txt); c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(m) * r * 0.78, Math.sin(m) * r * 0.78); c.stroke();
  c.fillStyle = C.txt; c.beginPath(); c.arc(0, 0, 8, 0, 7); c.fill();
});
// raya roja que tacha (p 0..1)
E.tipo('tachon', (c, o, t) => {
  const W = o.w || 200, p = cl(E.kf(o.p, t, 0)); if (p <= 0) return; lineaObj(c, 9, ROJO);
  c.beginPath(); c.moveTo(-W / 2, 4); c.lineTo(-W / 2 + W * p, -4); c.stroke();
});

E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.2 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(4, 6), gap: 70, y: 360 } });

const N = [5, 7, 9].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(11, 0) - 0.1;

E.camara([
  [0, [0, -380, 1.04]], [w(0, 6), [10, -390, 1.07]], [w(1, 0), [-5, -380, 1.03]], [w(1, 5), [5, -390, 1.06]],
  [w(2, 0), [0, -380, 1.03]], [w(2, 10), [-5, -390, 1.06]], [w(3, 0), [5, -385, 1.04]], [w(3, 6), [-5, -390, 1.07]], [w(4, 0), [0, -385, 1.04]], [w(4, 6), [5, -390, 1.05]],
  [N[0].T, [5, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(5, 5), [10, -385, 1.04]], [w(6, 0), [-10, -385, 1.06]], [w(6, 12), [5, -390, 1.05]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(7, 5), [-10, -385, 1.04]], [w(8, 0), [10, -390, 1.06]], [w(8, 6), [-5, -385, 1.05]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(9, 4), [-10, -385, 1.04]], [w(10, 0), [10, -390, 1.06]], [w(10, 9), [-5, -385, 1.07]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// ---------- gancho ----------
// 0: En(0) la(1) oficina(2) alguien(3) deja(4) una(5) taza(6) sucia(7) en(8) el(9) fregadero(10) Nadie(11) dice(12) nada(13)
// 1: A(0) la(1) semana(2) hay(3) diez(4) Y(5) ya(6) no(7) friega(8) nadie(9)
// 2: Se(0) llama(1) teoría(2) de(3) las(4) ventanas(5) rotas(6) La(7) propusieron(8) un(9) politólogo(10) y(11) un(12) criminólogo(13) en(14) 1982(15)
// 3: Una(0) ventana(1) rota(2) que(3) nadie(4) arregla(5) invita(6) a(7) romper(8) las(9) demás(10)
// 4: En(0) un(1) equipo(2) pasa(3) lo(4) mismo(5) Tres(6) reglas(7) para(8) que(9) el(10) desorden(11) no(12) empiece(13) en(14) tu(15) equipo(16)
E.figura('yo', { t0: 0, t1: N[0].T, sale: 0.25, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(0, 3), 'senalar'], [w(0, 11), 'encoger'], [w(1, 0), 'pensar'], [w(1, 5), 'encoger'],
    [w(2, 0), 'senalar'], [w(2, 10), 'pensar'], [w(3, 0), 'senalar'], [w(3, 6), 'manos_cabeza'], [w(4, 0), 'pensar'], [w(4, 6), 'senalar']],
  sonrisa: [[0, 0.4], [w(0, 11), -0.4], [w(1, 5), -0.8], [w(2, 0), 0.6], [w(3, 6), -1.2], [w(4, 6), 0.8]] });
E.obj('freg0', 'fregadero', { t0: w(0, 2), t1: w(2, 0), sale: 0.2, x: 140, y: -200, pop: true,
  n: [[w(0, 5), 0], [w(0, 6) + 0.3, 1, 'out'], [w(1, 3), 1], [w(1, 4) + 0.6, 10, 'lin']], caja: [-175, -125, 350, 200] });
E.sfx(w(0, 6), 'fill');
E.obj('nadie0', 'rotulo', { t0: w(0, 11), t1: w(1, 0), sale: 0.2, x: 140, y: -400, texto: 'NADIE DICE NADA', size: 34, col: CLARO, peso: 700, pop: true, caja: [-175, -20, 350, 40] });
E.sfx(w(0, 11), 'fill');
E.obj('sem1', 'contador', { t0: w(1, 0), t1: w(2, 0), sale: 0.2, x: 140, y: -400, size: 40, pre: 'DÍA ', miles: false, pop: true, v: [[w(1, 0), 1], [w(1, 2) + 0.3, 7, 'lin']], caja: [-90, -24, 180, 48] });
E.obj('n10', 'contador', { t0: w(1, 3), t1: w(2, 0), sale: 0.2, x: 140, y: -50, size: 36, pre: 'TAZAS: ', miles: false, pop: true, v: [[w(1, 3), 1], [w(1, 4) + 0.6, 10, 'lin']], caja: [-110, -22, 220, 44] });
E.obj('boca1', 'bocadillo', { t0: w(1, 5), t1: w(2, 1), sale: 0.2, x: -150, y: -480, w: 280, h: 70, texto: 'Total, si ya está así.', size: 22, pop: true,
  on: [[w(1, 5), 0], [w(1, 5) + 0.3, 1]], caja: [-140, -35, 280, 96] });
[w(1, 0), w(1, 3), w(1, 4)].forEach(t => E.sfx(t, 'fill')); E.golpe(w(1, 8), 0.04);
// «teoría de las ventanas rotas… un politólogo y un criminólogo en 1982»
E.obj('vr2', 'rotulo', { t0: w(2, 2), t1: w(3, 0), sale: 0.2, x: 150, y: -470, texto: 'VENTANAS ROTAS', size: 44, col: AM, peso: 800, pop: true, caja: [-200, -26, 400, 52] });
E.obj('ch2', 'chispas', { t0: w(2, 5), t1: w(2, 5) + 0.8, x: 150, y: -470, r0: 210, r1: 300, inspeccion: false });
E.golpe(w(2, 5), 0.05); E.destello(w(2, 5), 0.1);
E.obj('pol2', 'rotulo', { t0: w(2, 10), t1: w(3, 0), sale: 0.2, x: 150, y: -390, texto: 'POLITÓLOGO', size: 32, col: CLARO, peso: 700, pop: true, caja: [-110, -19, 220, 38] });
E.obj('cri2', 'rotulo', { t0: w(2, 13), t1: w(3, 0), sale: 0.2, x: 150, y: -330, texto: 'CRIMINÓLOGO', size: 32, col: CLARO, peso: 700, pop: true, caja: [-120, -19, 240, 38] });
E.obj('anio2', 'contador', { t0: w(2, 14), t1: w(3, 0), sale: 0.2, x: 150, y: -240, size: 56, miles: false, pop: true, v: [[w(2, 14), 1950], [w(2, 15) + 0.4, 1982, 'out']], caja: [-100, -32, 200, 64] });
E.sfx(w(2, 10), 'fill'); E.sfx(w(2, 13), 'fill'); E.sfx(w(2, 14), 'fill');
// «Una ventana rota que nadie arregla invita a romper las demás»
E.obj('edif3', 'edificio', { t0: w(3, 0), t1: w(4, 1), sale: 0.2, x: 150, y: -210, pop: true,
  rotas: [[w(3, 1), 0], [w(3, 2) + 0.2, 1, 'out'], [w(3, 6), 1], [w(3, 10) + 0.4, 12, 'lin']], caja: [-132, -192, 264, 304] });
E.obj('rot3', 'contador', { t0: w(3, 2), t1: w(4, 1), sale: 0.2, x: 150, y: -460, size: 40, pre: 'ROTAS: ', miles: false, col: ROJO, pop: true, v: [[w(3, 2), 1], [w(3, 6), 1], [w(3, 10) + 0.4, 12, 'lin']], caja: [-110, -24, 220, 48] });
E.sfx(w(3, 2), 'fill'); E.temblor(w(3, 2), 6, 0.2); [6, 8, 10].forEach(k => E.sfx(w(3, k), 'fill')); E.golpe(w(3, 10) + 0.4, 0.05);
E.obj('equipo4', 'rotulo', { t0: w(4, 1), t1: w(4, 6), sale: 0.2, x: 150, y: -300, texto: 'EN UN EQUIPO, IGUAL', size: 36, col: AM, peso: 800, pop: true, caja: [-220, -21, 440, 42] });
E.sfx(w(4, 1), 'fill');
// «Tres reglas»
[0, 1, 2].forEach(i => { const a = w(4, 6) + 0.3 + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 30 + i * 120, y: -440, r: 40, n: '!', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(4, -1), 1], [wf(4, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(4, -1), 1], [wf(4, -1) + 0.3, 0.4]], caja: [-40, -40, 80, 80] }); });
E.destello(wf(4, -1), 0.12);

// ---------- 1 · arregla lo pequeño el mismo día ----------
// 5: La(0) primera(1) arregla(2) lo(3) pequeño(4) el(5) mismo(6) día(7)
// 6: El(0) primer(1) plazo(2) que(3) alguien(4) se(5) salta(6) sin(7) que(8) nadie(9) diga(10) nada(11) es(12) la(13) primera(14) ventana(15) rota(16)
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'preg1' });
E.figura('yo1', { t0: N[0].S - 0.1, t1: fin(1), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(5, 2), 'coger'], [w(5, 6), 'celebrar'], [w(6, 0), 'pensar'], [w(6, 6), 'encoger'], [w(6, 12), 'senalar']],
  sonrisa: [[0, 0.4], [w(5, 6), 1.4], [w(6, 0), 0], [w(6, 6), -0.6], [w(6, 12), 0.2]] });
E.obj('preg1', 'rotulo', { t0: N[0].S - 0.1, t1: fin(1), x: 140, y: -460, texto: 'ARREGLA LO PEQUEÑO', size: 38, col: AM, peso: 700, pop: true, sobrevive: true, caja: [-220, -23, 440, 46] });
E.obj('freg1', 'fregadero', { t0: w(5, 2), t1: w(6, 0), sale: 0.2, x: 140, y: -200, pop: true, n: 1, sucia: [[w(5, 4), 1], [w(5, 7) + 0.3, 0, 'out']], caja: [-175, -125, 350, 200] });
E.obj('hoy1', 'rotulo', { t0: w(5, 5), t1: w(6, 0), sale: 0.2, x: 140, y: -390, texto: 'EL MISMO DÍA', size: 36, col: AM, peso: 800, pop: true, caja: [-140, -21, 280, 42] });
E.obj('chH1', 'chispas', { t0: w(5, 7), t1: w(5, 7) + 0.8, x: 140, y: -190, r0: 90, r1: 170, inspeccion: false });
E.sfx(w(5, 2), 'fill'); E.sfx(w(5, 5), 'fill'); E.destello(w(5, 7), 0.08);
E.obj('plazo1', 'rotulo', { t0: w(6, 1), t1: fin(1), sale: 0.2, x: 140, y: -400, texto: 'PLAZO', size: 32, col: CLARO, peso: 700, pop: true, caja: [-65, -19, 130, 38] });
E.obj('bPl1', 'barra', { t0: w(6, 1), t1: fin(1), sale: 0.2, x: 140, y: -340, w: 300, h: 36, pop: true, f: [[w(6, 1), 0], [w(6, 6) + 0.3, 1, 'lin']], caja: [-150, -18, 300, 36] });
E.obj('tarde1', 'rotulo', { t0: w(6, 6), t1: fin(1), sale: 0.2, x: 140, y: -280, texto: 'FUERA DE PLAZO', size: 30, col: ROJO, peso: 800, pop: true, caja: [-150, -18, 300, 36] });
E.obj('ven1', 'ventana', { t0: w(6, 9), t1: fin(1), sale: 0.2, x: 140, y: -150, pop: true, p: [[w(6, 14), 0], [w(6, 16) + 0.3, 1, 'out']], caja: [-82, -72, 164, 144] });
E.sfx(w(6, 1), 'fill'); E.temblor(w(6, 6), 6, 0.25); E.sfx(w(6, 9), 'fill'); E.golpe(w(6, 16), 0.05);

// ---------- 2 · normas claras desde el primer día ----------
// 7: La(0) segunda(1) normas(2) claras(3) desde(4) el(5) primer(6) día(7)
// 8: Poner(0) una(1) norma(2) cuesta(3) un(4) minuto(5) Quitar(6) una(7) costumbre(8) meses(9)
E.numero(2, N[1].T, N[1].S, { desde: 'preg1', hacia: 'preg2' });
E.figura('yo2', { t0: N[1].S - 0.1, t1: fin(2), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(7, 2), 'ofrecer'], [w(8, 0), 'senalar'], [w(8, 6), 'manos_cabeza'], [w(8, 9), 'encoger']],
  sonrisa: [[0, 0.6], [w(7, 2), 1], [w(8, 6), -0.8], [w(8, 9), -0.4]] });
E.obj('preg2', 'rotulo', { t0: N[1].S - 0.1, t1: fin(2), x: 140, y: -460, texto: 'NORMAS CLARAS', size: 42, col: AM, peso: 700, pop: true, sobrevive: true, caja: [-200, -25, 400, 50] });
E.obj('hoja2', 'hoja', { t0: w(7, 2), t1: w(8, 0), sale: 0.2, x: 140, y: -250, pop: true, p: [[w(7, 2), 0], [w(7, 7) + 0.3, 3, 'lin']], caja: [-82, -102, 164, 204] });
E.obj('dia2', 'rotulo', { t0: w(7, 5), t1: w(8, 0), sale: 0.2, x: 140, y: -400, texto: 'DESDE EL DÍA 1', size: 32, col: CLARO, peso: 700, pop: true, caja: [-145, -19, 290, 38] });
E.sfx(w(7, 2), 'fill'); E.sfx(w(7, 5), 'fill');
E.obj('pon2', 'contador', { t0: w(8, 0), t1: fin(2), sale: 0.2, x: 140, y: -390, size: 36, pre: 'PONER: ', suf: ' MIN', miles: false, pop: true, v: [[w(8, 0), 0], [w(8, 5) + 0.2, 1, 'out']], caja: [-140, -22, 280, 44] });
E.obj('bPon2', 'barra', { t0: w(8, 0), t1: fin(2), sale: 0.2, x: 140, y: -330, w: 340, h: 36, pop: true, f: [[w(8, 3), 0], [w(8, 5) + 0.2, 0.04, 'out']], caja: [-170, -18, 340, 36] });
E.obj('qui2', 'contador', { t0: w(8, 6), t1: fin(2), sale: 0.2, x: 140, y: -240, size: 36, pre: 'QUITAR: ', suf: ' MESES', miles: false, col: ROJO, pop: true, v: [[w(8, 6), 0], [w(8, 9) + 0.4, 6, 'out']], caja: [-170, -22, 340, 44] });
E.obj('bQui2', 'barra', { t0: w(8, 6), t1: fin(2), sale: 0.2, x: 140, y: -180, w: 340, h: 36, pop: true, f: [[w(8, 6), 0], [w(8, 9) + 0.4, 1, 'out']], caja: [-170, -18, 340, 36] });
E.sfx(w(8, 0), 'fill'); E.sfx(w(8, 6), 'fill'); E.golpe(w(8, 9) + 0.4, 0.05);

// ---------- 3 · que el jefe dé ejemplo ----------
// 9: La(0) tercera(1) que(2) el(3) jefe(4) dé(5) ejemplo(6)
// 10: Si(0) el(1) que(2) manda(3) llega(4) a(5) las(6) diez(7) la(8) reunión(9) de(10) las(11) nueve(12) empieza(13) a(14) las(15) diez(16)
E.numero(3, N[2].T, N[2].S, { desde: 'preg2', hacia: 'preg3' });
E.figura('yo3', { t0: N[2].S - 0.1, t1: TC, sale: 0.2, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(9, 2), 'senalar'], [w(10, 0), 'pensar'], [w(10, 9), 'senalar'], [w(10, 13), 'manos_cabeza']],
  sonrisa: [[0, 0.4], [w(9, 2), 0.8], [w(10, 0), 0], [w(10, 13), -1.2]] });
E.obj('preg3', 'rotulo', { t0: N[2].S - 0.1, t1: TC, x: 140, y: -460, texto: 'EL JEFE DA EJEMPLO', size: 38, col: AM, peso: 700, pop: true, sobrevive: true, caja: [-215, -23, 430, 46] });
E.figura('jefe3', { t0: w(9, 3), t1: TC, sale: 0.2, x: 320, talla: 280, dir: -1, color: 'gris', cara: true,
  poses: [[0, 'de_pie'], [w(9, 5), 'senalar'], [w(10, 4), 'de_pie'], [w(10, 13), 'encoger']], sonrisa: [[0, 0.6], [w(10, 13), 0]] });
E.obj('reloj3', 'hora', { t0: w(10, 2), t1: TC, sale: 0.2, x: 90, y: -250, r: 90, pop: true,
  h: [[w(10, 2), 9], [w(10, 7) + 0.3, 10, 'inout'], [w(10, 9), 9], [w(10, 12) + 0.2, 9], [w(10, 16) + 0.3, 10, 'inout']], caja: [-92, -92, 184, 184] });
E.sfx(w(10, 2), 'fill'); E.sfx(w(10, 7), 'fill');
E.obj('reu3', 'rotulo', { t0: w(10, 9), t1: TC, sale: 0.2, x: 140, y: -390, texto: 'REUNIÓN 9:00', size: 34, col: CLARO, peso: 700, pop: true, caja: [-130, -20, 260, 40] });
E.obj('tach3', 'tachon', { t0: w(10, 12), t1: TC, sale: 0.2, x: 140, y: -390, w: 270, p: [[w(10, 12), 0], [w(10, 12) + 0.3, 1, 'out']], inspeccion: false });
E.obj('diez3', 'rotulo', { t0: w(10, 13), t1: TC, sale: 0.2, x: 90, y: -110, texto: '10:00', size: 44, col: ROJO, peso: 800, pop: true, caja: [-75, -26, 150, 52] });
E.sfx(w(10, 9), 'fill'); E.golpe(w(10, 12) + 0.3, 0.05); E.temblor(w(10, 15), 8, 0.3);

// ---------- cierre: resumen y envío ----------
// 11: Lo(0) pequeño(1) importa(2) el(3) desorden(4) siempre(5) empieza(6) por(7) ahí(8)
// 12: Mándaselo(0) a(1) ese(2) jefe(3) que(4) deja(5) pasar(6) las(7) cosas(8) pequeñas(9)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(12, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(11, 2), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(12, 0), capa: 'pantalla', x: 540, y: 960, items: ['Arréglalo hoy', 'Normas claras', 'Da ejemplo'], gap: 280,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [wf(11, -1)], caja: [-410, -60, 820, 200] });
E.obj('confC', 'confeti', { t0: w(11, 2), t1: w(11, 2) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(w(11, 2), 0.22); E.golpe(w(11, 2), 0.04);
E.figura('yoF', { t0: w(12, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(12, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(12, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(12, 9)], vuelo: [[wf(12, -1), 0], [wf(12, -1) + 0.5, 1, 'in']] });
