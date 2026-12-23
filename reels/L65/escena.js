// L65 · La curva del olvido (estilo B; reglas 15, 20, 21, 24), escena hecha a mano el 23-12-2026.
// Idea visual: desde el primer fotograma, el muñeco con el libro abierto y la barra de MEMORIA llena que se vacía en una
// semana. «MALA MEMORIA» tachado y tres compañeros a los que les pasa igual. La curva de Ebbinghaus (1885, sílabas sin
// sentido) que cae y el contador de lo olvidado al día siguiente. Repasos: el libro cerrado con 10 minutos y una lista
// con huecos; la curva que se recupera y cae más despacio en cada repaso; tres repasos cortos frente a una tarde entera.
// Regla 20: «Esto me lo sabía.» va en bocadillo del muñeco; la voz solo narra.
// Análisis del 22-12: primer segundo con la escena llena.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
const AM = '#e6ce46', ROJO = '#e4574f', CLARO = '#c9ccca', GRIS = '#8d9692';
const YX = -370, TALLA = 430;
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

// ---------- objetos propios ----------
// libro abierto o cerrado (abierto 0..1)
E.tipo('libro', (c, o, t) => {
  const a = cl(E.kf(o.abierto, t, 1));
  if (a > 0.5) { c.fillStyle = '#e9ebea'; c.beginPath(); c.moveTo(0, -50); c.quadraticCurveTo(-60, -66, -110, -54); c.lineTo(-110, 54); c.quadraticCurveTo(-60, 42, 0, 58); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(0, -50); c.quadraticCurveTo(60, -66, 110, -54); c.lineTo(110, 54); c.quadraticCurveTo(60, 42, 0, 58); c.closePath(); c.fill();
    lineaObj(c, 4, '#9aa09d'); for (let i = 0; i < 4; i++) [-1, 1].forEach(s => { c.beginPath(); c.moveTo(s * 18, -26 + i * 20); c.lineTo(s * 90, -30 + i * 20); c.stroke(); });
    lineaObj(c, 3, GRIS); c.beginPath(); c.moveTo(0, -50); c.lineTo(0, 58); c.stroke(); }
  else { c.fillStyle = ROJO; c.beginPath(); c.roundRect(-70, -54, 140, 108, 8); c.fill(); c.fillStyle = '#e9ebea'; c.fillRect(-70, 38, 140, 10);
    texto(c, 'APUNTES', 0, -6, 22, '#fff', 800, 'center'); }
});
// curva de retención: cae y, en cada repaso, vuelve arriba y cae más despacio. p 0..1 dibuja; repasos: posiciones 0..1
function ret(x, R) { let x0 = 0, s = 0.09, f = 0.2; for (const r of R) { if (x >= r) { x0 = r; s *= 2.6; f = Math.min(0.75, f + 0.22); } } return f + (1 - f) * Math.exp(-(x - x0) / s); }
E.tipo('olvido', (c, o, t) => {
  const p = cl(E.kf(o.p, t, 0)), W = 380, H = 200, R = o.repasos || [];
  lineaObj(c, 4, GRIS); c.beginPath(); c.moveTo(-W / 2, -H / 2); c.lineTo(-W / 2, H / 2); c.lineTo(W / 2, H / 2); c.stroke();
  const Y = v => H / 2 - H * v;
  lineaObj(c, 8, o.col || ROJO); c.beginPath(); const n = 120;
  for (let i = 0; i <= n * p; i++) { const x = i / n, v = ret(x, R); i ? c.lineTo(-W / 2 + W * x, Y(v)) : c.moveTo(-W / 2, Y(1)); } c.stroke();
  R.forEach(r => { if (r <= p) { c.fillStyle = AM; c.beginPath(); c.arc(-W / 2 + W * r, Y(1), 10, 0, 7); c.fill(); } });
  if (o.marca != null && p >= o.marca) { const x = o.marca; c.fillStyle = CLARO; c.beginPath(); c.arc(-W / 2 + W * x, Y(ret(x, R)), 11, 0, 7); c.fill(); }
});
// lista de 4 cosas: las que salen (verde-amarillo) y las que no (rojas); p 0..4
E.tipo('lista', (c, o, t) => {
  const p = E.kf(o.p, t, 0), mal = o.mal || [1, 3];
  for (let i = 0; i < 4; i++) { const f = cl(p - i); if (f <= 0) continue; const y = -60 + i * 40, bad = mal.includes(i);
    c.globalAlpha *= f; c.fillStyle = bad ? ROJO : AM; c.beginPath(); c.arc(-90, y, 9, 0, 7); c.fill();
    lineaObj(c, 8, bad ? '#6a3b38' : '#5d6160'); c.beginPath(); c.moveTo(-70, y); c.lineTo(-70 + 150, y); c.stroke(); c.globalAlpha /= f; }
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
  [0, [0, -380, 1.06]], [w(0, 5), [10, -390, 1.08]], [w(1, 0), [-5, -380, 1.03]], [w(1, 6), [5, -390, 1.06]],
  [w(2, 0), [0, -380, 1.03]], [w(2, 11), [-5, -390, 1.06]], [w(3, 0), [5, -385, 1.04]], [w(3, 6), [-5, -390, 1.07]], [w(4, 0), [0, -385, 1.04]],
  [N[0].T, [5, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(6, 0), [10, -385, 1.04]], [w(6, 6), [-10, -385, 1.06]], [w(6, 14), [5, -390, 1.05]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(8, 0), [-10, -385, 1.04]], [w(8, 6), [10, -390, 1.06]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(10, 0), [-10, -385, 1.05]], [w(10, 5), [10, -390, 1.07]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// ---------- gancho ----------
// 0: Te(0) pasas(1) la(2) tarde(3) estudiando(4) y(5) a(6) la(7) semana(8) no(9) te(10) acuerdas(11) de(12) casi(13) nada(14)
// 1: No(0) es(1) que(2) tengas(3) mala(4) memoria(5) Le(6) pasa(7) a(8) todo(9) el(10) mundo(11) y(12) tiene(13) nombre(14)
// 2: Se(0) llama(1) curva(2) del(3) olvido(4) La(5) midió(6) Hermann(7) Ebbinghaus(8) en(9) 1885(10) consigo(11) mismo(12) con(13) listas(14) de(15) sílabas(16) sin(17) sentido(18)
// 3: Al(0) día(1) siguiente(2) ya(3) había(4) olvidado(5) más(6) de(7) la(8) mitad(9)
// 4: Tres(0) repasos(1) para(2) que(3) no(4) se(5) te(6) escape(7)
E.figura('yo', { t0: 0, t1: N[0].T, sale: 0.25, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'coger'], [w(0, 5), 'pensar'], [w(0, 9), 'manos_cabeza'], [w(1, 0), 'encoger'], [w(1, 6), 'senalar'],
    [w(2, 0), 'senalar'], [w(2, 11), 'pensar'], [w(3, 0), 'senalar'], [w(3, 5), 'manos_cabeza'], [w(4, 0), 'senalar']],
  sonrisa: [[0, 0.8], [w(0, 9), -1.2], [w(1, 0), -0.2], [w(1, 6), 0.6], [w(2, 0), 0.6], [w(3, 5), -1], [w(4, 0), 0.8]] });
E.obj('libro0', 'libro', { t0: 0, t1: w(1, 0), sale: 0.2, x: 140, y: -90, pop: true, abierto: 1, caja: [-112, -68, 224, 128] });
E.obj('mem0', 'rotulo', { t0: 0, t1: w(1, 0), sale: 0.2, x: 140, y: -330, texto: 'MEMORIA', size: 30, col: CLARO, peso: 700, pop: true, caja: [-90, -18, 180, 36] });
E.obj('bMem0', 'barra', { t0: 0, t1: w(1, 0), sale: 0.2, x: 140, y: -270, w: 340, h: 40, pop: true, f: [[0.1, 0], [w(0, 4), 1, 'out'], [w(0, 6), 1], [w(0, 14) + 0.3, 0.12, 'inout']], caja: [-170, -20, 340, 40] });
E.obj('sem0', 'contador', { t0: w(0, 6), t1: w(1, 0), sale: 0.2, x: 140, y: -200, size: 32, pre: 'DÍA ', miles: false, pop: true, v: [[w(0, 6), 1], [w(0, 8) + 0.4, 7, 'lin']], caja: [-70, -20, 140, 40] });
E.obj('boca0', 'bocadillo', { t0: w(0, 9), t1: w(1, 2), sale: 0.2, x: -150, y: -480, w: 250, h: 70, texto: 'Esto me lo sabía.', size: 22, pop: true,
  on: [[w(0, 9), 0], [w(0, 9) + 0.3, 1]], caja: [-125, -35, 250, 96] });
E.sfx(0.1, 'fill'); E.sfx(w(0, 6), 'fill'); E.golpe(w(0, 14) + 0.3, 0.05); E.temblor(w(0, 14), 6, 0.25);
// «No es que tengas mala memoria. Le pasa a todo el mundo»
E.obj('mala1', 'rotulo', { t0: w(1, 3), t1: w(2, 0), sale: 0.2, x: 140, y: -420, texto: 'MALA MEMORIA', size: 40, col: CLARO, peso: 800, pop: true, caja: [-195, -24, 390, 48] });
E.obj('tach1', 'tachon', { t0: w(1, 4), t1: w(2, 0), sale: 0.2, x: 140, y: -420, w: 320, p: [[w(1, 5), 0], [w(1, 5) + 0.35, 1, 'out']], inspeccion: false });
[0, 1, 2].forEach(i => E.figura('otro' + i, { t0: w(1, 7) + i * 0.15, t1: w(2, 0), sale: 0.2, x: 50 + i * 120, talla: 240, color: 'gris', cara: true, dir: i === 0 ? 1 : -1,
  poses: [[0, 'de_pie'], [w(1, 9), 'encoger']], sonrisa: [[0, 0.2], [w(1, 9), -0.6]] }));
E.sfx(w(1, 5), 'fill'); [0, 1, 2].forEach(i => E.sfx(w(1, 7) + i * 0.15, 'fill'));
// «Se llama curva del olvido. La midió Hermann Ebbinghaus en 1885, consigo mismo, con listas de sílabas sin sentido»
E.obj('cdo2', 'rotulo', { t0: w(2, 1), t1: w(3, 0), sale: 0.2, x: 140, y: -470, texto: 'CURVA DEL OLVIDO', size: 44, col: AM, peso: 800, pop: true, caja: [-250, -26, 500, 52] });
E.obj('ch2', 'chispas', { t0: w(2, 4), t1: w(2, 4) + 0.8, x: 140, y: -470, r0: 230, r1: 310, inspeccion: false });
E.golpe(w(2, 4), 0.05); E.destello(w(2, 4), 0.1);
E.obj('ebb2', 'rotulo', { t0: w(2, 7), t1: w(3, 0), sale: 0.2, x: 50, y: -390, texto: 'EBBINGHAUS', size: 30, col: CLARO, peso: 700, pop: true, caja: [-125, -18, 250, 36] });
E.obj('anio2', 'contador', { t0: w(2, 9), t1: w(3, 0), sale: 0.2, x: 270, y: -390, size: 40, miles: false, pop: true, v: [[w(2, 9), 1800], [w(2, 10) + 0.4, 1885, 'out']], caja: [-65, -24, 130, 48] });
E.obj('sil2', 'rotulo', { t0: w(2, 14), t1: w(3, 0), sale: 0.2, x: 140, y: -320, texto: 'DAX · BUP · ZOL · KEF', size: 30, col: GRIS, peso: 700, pop: true, caja: [-205, -18, 410, 36] });
E.sfx(w(2, 7), 'fill'); E.sfx(w(2, 9), 'fill'); E.sfx(w(2, 14), 'fill');
E.obj('cur2', 'olvido', { t0: w(2, 11), t1: w(4, 0), sale: 0.2, x: 140, y: -150, pop: true, marca: 0.08, p: [[w(2, 11), 0], [w(3, 2), 0.08, 'out'], [w(3, 9) + 0.3, 1, 'inout']], caja: [-195, -105, 390, 210] });
E.obj('olv3', 'contador', { t0: w(3, 3), t1: w(4, 0), sale: 0.2, x: 140, y: -330, size: 48, pre: 'OLVIDADO: ', suf: ' %', miles: false, col: ROJO, pop: true, v: [[w(3, 3), 0], [w(3, 9) + 0.3, 56, 'out']], caja: [-200, -28, 400, 56] });
E.sfx(w(3, 3), 'fill'); E.temblor(w(3, 9) + 0.3, 6, 0.25);
// «Tres repasos»
[0, 1, 2].forEach(i => { const a = w(4, 0) + 0.3 + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 30 + i * 120, y: -440, r: 40, n: '!', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(4, -1), 1], [wf(4, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(4, -1), 1], [wf(4, -1) + 0.3, 0.4]], caja: [-40, -40, 80, 80] }); });
E.destello(wf(4, -1), 0.12);

// ---------- 1 · al día siguiente ----------
// 5: El(0) primero(1) al(2) día(3) siguiente(4)
// 6: Diez(0) minutos(1) sin(2) abrir(3) los(4) apuntes(5) Intenta(6) recordarlo(7) tú(8) solo(9) Lo(10) que(11) no(12) te(13) salga(14) es(15) lo(16) que(17) hay(18) que(19) repasar(20)
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'preg1' });
E.figura('yo1', { t0: N[0].S - 0.1, t1: fin(1), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(6, 0), 'senalar'], [w(6, 6), 'pensar'], [w(6, 10), 'senalar'], [w(6, 15), 'celebrar']],
  sonrisa: [[0, 0.4], [w(6, 6), 0], [w(6, 15), 1.2]] });
E.obj('preg1', 'rotulo', { t0: N[0].S - 0.1, t1: fin(1), x: 140, y: -460, texto: 'AL DÍA SIGUIENTE', size: 40, col: AM, peso: 700, pop: true, sobrevive: true, caja: [-220, -24, 440, 48] });
E.obj('min1', 'contador', { t0: w(6, 0), t1: w(6, 10), sale: 0.2, x: 140, y: -380, size: 40, suf: ' MIN', miles: false, pop: true, v: [[w(6, 0), 0], [w(6, 1) + 0.3, 10, 'out']], caja: [-90, -24, 180, 48] });
E.obj('bMin1', 'barra', { t0: w(6, 0), t1: w(6, 10), sale: 0.2, x: 140, y: -320, w: 300, h: 34, pop: true, f: [[w(6, 0), 0], [w(6, 9), 1, 'lin']], caja: [-150, -17, 300, 34] });
E.obj('lib1', 'libro', { t0: w(6, 2), t1: w(6, 10), sale: 0.2, x: 140, y: -190, pop: true, abierto: 0, caja: [-72, -56, 144, 112] });
E.obj('solo1', 'rotulo', { t0: w(6, 7), t1: w(6, 10), sale: 0.2, x: 140, y: -90, texto: 'DE MEMORIA', size: 30, col: CLARO, peso: 700, pop: true, caja: [-125, -18, 250, 36] });
E.sfx(w(6, 0), 'fill'); E.sfx(w(6, 2), 'fill'); E.sfx(w(6, 7), 'fill');
E.obj('lis1', 'lista', { t0: w(6, 10), t1: fin(1), sale: 0.2, x: 140, y: -250, pop: true, p: [[w(6, 10), 0], [w(6, 14) + 0.2, 4, 'lin']], caja: [-102, -72, 204, 144] });
E.obj('rep1', 'rotulo', { t0: w(6, 15), t1: fin(1), sale: 0.2, x: 140, y: -100, texto: 'ESO SE REPASA', size: 34, col: ROJO, peso: 800, pop: true, caja: [-165, -20, 330, 40] });
E.sfx(w(6, 10), 'fill'); E.sfx(w(6, 15), 'fill'); E.golpe(w(6, 20), 0.04);

// ---------- 2 · a la semana ----------
// 7: El(0) segundo(1) a(2) la(3) semana(4)
// 8: Esta(0) vez(1) te(2) costará(3) menos(4) recordarlo(5) Lo(6) que(7) ya(8) has(9) repasado(10) se(11) olvida(12) más(13) despacio(14)
E.numero(2, N[1].T, N[1].S, { desde: 'preg1', hacia: 'preg2' });
E.figura('yo2', { t0: N[1].S - 0.1, t1: fin(2), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(8, 0), 'senalar'], [w(8, 4), 'celebrar'], [w(8, 6), 'senalar'], [w(8, 12), 'ofrecer']],
  sonrisa: [[0, 0.6], [w(8, 4), 1.2], [w(8, 12), 1]] });
E.obj('preg2', 'rotulo', { t0: N[1].S - 0.1, t1: fin(2), x: 140, y: -460, texto: 'A LA SEMANA', size: 44, col: AM, peso: 700, pop: true, sobrevive: true, caja: [-183, -26, 365, 52] });
E.obj('cur8', 'olvido', { t0: w(7, 3), t1: fin(2), sale: 0.2, x: 140, y: -170, col: AM, repasos: [0.3], pop: true, p: [[w(7, 3), 0], [w(8, 5), 0.3, 'inout'], [w(8, 14) + 0.3, 1, 'inout']], caja: [-195, -105, 390, 210] });
E.obj('cue8', 'rotulo', { t0: w(8, 3), t1: w(8, 6), sale: 0.2, x: 140, y: -360, texto: 'CUESTA MENOS', size: 34, col: CLARO, peso: 700, pop: true, caja: [-168, -20, 335, 40] });
E.obj('des8', 'rotulo', { t0: w(8, 11), t1: fin(2), sale: 0.2, x: 140, y: -360, texto: 'SE OLVIDA MÁS DESPACIO', size: 30, col: AM, peso: 800, pop: true, caja: [-248, -18, 495, 36] });
E.sfx(w(7, 3), 'fill'); E.sfx(w(8, 3), 'fill'); E.sfx(w(8, 11), 'fill'); E.destello(w(8, 14), 0.08);

// ---------- 3 · al mes ----------
// 9: El(0) tercero(1) al(2) mes(3)
// 10: Tres(0) repasos(1) cortos(2) valen(3) más(4) que(5) otra(6) tarde(7) entera(8)
E.numero(3, N[2].T, N[2].S, { desde: 'preg2', hacia: 'preg3' });
E.figura('yo3', { t0: N[2].S - 0.1, t1: TC, sale: 0.2, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(10, 0), 'senalar'], [w(10, 5), 'apartarse'], [w(10, 8), 'celebrar']],
  sonrisa: [[0, 0.6], [w(10, 5), -0.4], [w(10, 8), 1.4]] });
E.obj('preg3', 'rotulo', { t0: N[2].S - 0.1, t1: TC, x: 140, y: -460, texto: 'AL MES', size: 48, col: AM, peso: 700, pop: true, sobrevive: true, caja: [-110, -28, 220, 56] });
E.obj('cur9', 'olvido', { t0: w(9, 2), t1: w(10, 0), sale: 0.2, x: 140, y: -200, col: AM, repasos: [0.12, 0.35, 0.7], pop: true, p: [[w(9, 2), 0], [w(10, 0), 1, 'inout']], caja: [-195, -105, 390, 210] });
E.sfx(w(9, 2), 'fill');
E.obj('rep10', 'contador', { t0: w(10, 0), t1: TC, sale: 0.2, x: 140, y: -380, size: 34, pre: 'REPASOS: ', suf: ' MIN', miles: false, pop: true, v: [[w(10, 0), 0], [w(10, 2) + 0.3, 30, 'out']], caja: [-160, -21, 320, 42] });
E.obj('bRep10', 'barra', { t0: w(10, 0), t1: TC, sale: 0.2, x: 140, y: -320, w: 340, h: 36, pop: true, f: [[w(10, 0), 0], [w(10, 2) + 0.3, 0.125, 'out']], caja: [-170, -18, 340, 36] });
E.obj('tar10', 'contador', { t0: w(10, 5), t1: TC, sale: 0.2, x: 140, y: -230, size: 34, pre: 'UNA TARDE: ', suf: ' MIN', miles: false, col: ROJO, pop: true, v: [[w(10, 5), 0], [w(10, 8) + 0.4, 240, 'out']], caja: [-185, -21, 370, 42] });
E.obj('bTar10', 'barra', { t0: w(10, 5), t1: TC, sale: 0.2, x: 140, y: -170, w: 340, h: 36, pop: true, f: [[w(10, 5), 0], [w(10, 8) + 0.4, 1, 'out']], caja: [-170, -18, 340, 36] });
E.sfx(w(10, 0), 'fill'); E.sfx(w(10, 5), 'fill'); E.golpe(w(10, 8) + 0.4, 0.05);

// ---------- cierre: resumen y envío ----------
// 11: No(0) necesitabas(1) estudiar(2) más(3) horas(4) Necesitabas(5) repasarlo(6) a(7) tiempo(8) antes(9) de(10) que(11) se(12) te(13) borrara(14)
// 12: Mándaselo(0) a(1) ese(2) amigo(3) que(4) se(5) lo(6) estudia(7) todo(8) la(9) noche(10) de(11) antes(12)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(12, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(11, 5), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(12, 0), capa: 'pantalla', x: 540, y: 960, items: ['Al día siguiente', 'A la semana', 'Al mes'], gap: 280,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [wf(11, -1)], caja: [-410, -60, 820, 200] });
E.obj('confC', 'confeti', { t0: w(11, 5), t1: w(11, 5) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(w(11, 5), 0.22); E.golpe(w(11, 5), 0.04);
E.figura('yoF', { t0: w(12, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(12, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(12, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(12, 12)], vuelo: [[wf(12, -1), 0], [wf(12, -1) + 0.5, 1, 'in']] });
