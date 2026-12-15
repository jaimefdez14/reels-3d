// L67 · El efecto foco (estilo B; reglas 15, 20, 21, 24), escena hecha a mano el 15-12-2026.
// Idea visual: un foco de luz sobre el muñeco y doce ojos que se abren («todos lo han visto») y luego se cierran («nadie
// ha dicho nada»). «EFECTO FOCO» con dos barras (lo que crees que te miran / lo que te miran). El año rueda hasta 2000, una
// camiseta ridícula y dos barras: creían media clase, fue uno de cada cuatro. Punto 1: 100 % → 50 % y se cierran la mitad de
// los ojos. Punto 2: «Perdón.» en bocadillo; luego el contador de perdones sube a 3 y la barra de «lo recuerdan» se llena.
// Punto 3: el compañero gris con un «?»; al final cada uno tiene su propio foco. Cierre: resumen y envío.
// Regla 20: «Qué vergüenza.» y «Perdón.» van en bocadillo del muñeco; la voz solo narra.
// Dato: Gilovich, Medvec y Savitsky (2000), camiseta de Barry Manilow: estimaban ~50 %, la notó ~25 %.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
const AM = '#e6ce46', GRIS = '#9a9c9b', ROJO = '#e4574f', OSC = '#3b3214';
const YX = -370, TALLA = 430;
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

// ---------- objetos propios ----------
// foco: cono de luz desde arriba hasta una elipse en el suelo (on 0..1); se dibuja detrás
E.tipo('foco', (c, o, t) => {
  const on = cl(E.kf(o.on, t, 1)); if (on <= 0) return; const r = o.r || 150, top = o.alto || 470;
  c.save(); c.globalAlpha *= on;
  const g = c.createLinearGradient(0, -top, 0, 0); g.addColorStop(0, 'rgba(240,215,90,0.0)'); g.addColorStop(1, 'rgba(240,215,90,0.22)');
  c.fillStyle = g; c.beginPath(); c.moveTo(-26, -top); c.lineTo(26, -top); c.lineTo(r, 0); c.lineTo(-r, 0); c.closePath(); c.fill();
  c.fillStyle = 'rgba(240,215,90,0.28)'; c.beginPath(); c.ellipse(0, 0, r, r * 0.16, 0, 0, 7); c.fill();
  c.restore();
});
// ojos en rejilla: abre = cuántos se han abierto (0..n), cierra = cuántos se han cerrado desde el final
E.tipo('ojos', (c, o, t) => {
  const n = o.n || 12, cols = o.cols || 4, gx = o.gx || 95, gy = o.gy || 80, ab = E.kf(o.abre, t, n), ci = E.kf(o.cierra, t, 0), rows = Math.ceil(n / cols);
  for (let i = 0; i < n; i++) {
    const x = ((i % cols) - (cols - 1) / 2) * gx, y = (Math.floor(i / cols) - (rows - 1) / 2) * gy;
    const a = cl(ab - i) * (1 - cl(ci - (n - 1 - i))); const ww = 34, hh = 20 * a;
    lineaObj(c, 4, a > 0.05 ? C.txt : '#4a5550');
    c.beginPath(); c.moveTo(x - ww, y); c.quadraticCurveTo(x, y - hh * 1.6, x + ww, y); c.quadraticCurveTo(x, y + hh * 1.6, x - ww, y); c.closePath();
    if (a > 0.05) { c.fillStyle = '#e9ebea'; c.fill(); c.stroke(); c.save(); c.clip(); c.fillStyle = '#16231d'; c.beginPath(); c.arc(x + (o.mira || -8), y, 12, 0, 7); c.fill(); c.restore(); }
    else c.stroke();
  }
});
// camiseta (silueta) con una cara sonriente estampada
E.tipo('camiseta', (c, o, t) => {
  const s = (o.sz || 150) / 150; c.save(); c.scale(s, s);
  c.fillStyle = AM; lineaObj(c, 5, C.amD);
  c.beginPath(); c.moveTo(-40, -70); c.quadraticCurveTo(0, -48, 40, -70); c.lineTo(95, -40); c.lineTo(72, 0); c.lineTo(52, -12); c.lineTo(52, 75); c.lineTo(-52, 75); c.lineTo(-52, -12); c.lineTo(-72, 0); c.lineTo(-95, -40); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = OSC; c.beginPath(); c.arc(-12, 0, 6, 0, 7); c.arc(12, 0, 6, 0, 7); c.fill();
  lineaObj(c, 5, OSC); c.beginPath(); c.arc(0, 14, 16, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
  c.restore();
});

E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.2 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(5, 0), gap: 70, y: 360 } });

const N = [6, 8, 10].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(12, 6) - 0.1;
const OX = 150, OY = -330;   // ojos

E.camara([
  [0, [0, -380, 1.04]], [w(0, 10), [10, -390, 1.07]], [w(0, 15), [0, -385, 1.05]], [w(1, 0), [-5, -380, 1.03]], [w(2, 0), [5, -390, 1.06]],
  [w(2, 5), [0, -380, 1.03]], [w(3, 0), [-5, -390, 1.06]], [w(3, 8), [5, -385, 1.05]], [w(4, 0), [0, -385, 1.04]], [w(4, 8), [-5, -390, 1.06]], [N[0].T, [5, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(7, 0), [10, -385, 1.04]], [w(7, 9), [-10, -385, 1.06]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(9, 0), [-10, -385, 1.04]], [w(9, 4), [10, -390, 1.07]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(11, 0), [-10, -385, 1.04]], [w(11, 7), [10, -390, 1.07]], [w(12, 0), [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// ---------- gancho ----------
// 0: Llegas(0) a(1) la(2) oficina(3) con(4) la(5) camisa(6) del(7) revés(8) y(9) pasas(10) la(11) mañana(12) pensando(13) que(14) todos(15) lo(16) han(17) visto(18)
// 1: A(0) mediodía(1) te(2) das(3) cuenta(4) de(5) que(6) nadie(7) ha(8) dicho(9) nada(10)
// 2: Tiene(0) nombre(1) el(2) efecto(3) foco(4) Creemos(5) que(6) nos(7) miran(8) mucho(9) más(10) de(11) lo(12) que(13) en(14) realidad(15) nos(16) miran(17)
// 3: En(0) un(1) experimento(2) del(3) año(4) 2000(5) unos(6) estudiantes(7) entraban(8) en(9) clase(10) con(11) una(12) camiseta(13) ridícula(14)
// 4: Ellos(0) creían(1) que(2) se(3) daría(4) cuenta(5) media(6) clase(7) Se(8) dio(9) cuenta(10) uno(11) de(12) cada(13) cuatro(14)
// 5: Tres(0) reglas(1) para(2) la(3) próxima(4) vez(5) que(6) metas(7) la(8) pata(9)
E.obj('foco0', 'foco', { t0: w(0, 9), t1: N[0].T, x: YX, y: 0, z: -1, on: [[w(0, 9), 0], [w(0, 10) + 0.3, 1], [w(1, 7), 1], [w(1, 10), 0.35], [w(2, 3), 0.35], [w(2, 4) + 0.3, 1]], inspeccion: false });
E.sfx(w(0, 10), 'whoosh');
E.figura('yo', { t0: 0, t1: N[0].T, sale: 0.25, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(0, 6), 'encoger'], [w(0, 13), 'manos_cabeza'], [w(1, 0), 'pensar'], [w(1, 7), 'encoger'], [w(2, 0), 'senalar'],
    [w(3, 0), 'ofrecer'], [w(4, 0), 'pensar'], [w(4, 8), 'senalar'], [w(5, 0), 'ofrecer']],
  sonrisa: [[0, 0.6], [w(0, 6), -0.6], [w(0, 13), -1.4], [w(1, 7), 0.2], [w(2, 0), 0.6], [w(4, 8), 1.2], [w(5, 0), 0.8]] });
E.obj('boca', 'bocadillo', { t0: w(0, 6), t1: w(0, 14), sale: 0.2, x: -125, y: -480, w: 260, h: 70, texto: 'Qué vergüenza.', size: 27, pop: true,
  on: [[w(0, 6), 0], [w(0, 6) + 0.3, 1]], caja: [-130, -35, 260, 96] });
E.obj('ojos0', 'ojos', { t0: w(0, 14), t1: w(2, 0), sale: 0.2, x: OX, y: OY, n: 12, abre: [[w(0, 14), 0], [w(0, 18) + 0.3, 12, 'lin']],
  cierra: [[w(1, 6), 0], [w(1, 10) + 0.3, 12, 'lin']], caja: [-185, -120, 370, 240] });
E.sfx(w(0, 14), 'fill'); E.temblor(w(0, 18), 6, 0.25);
E.obj('nadie1', 'rotulo', { t0: w(1, 7), t1: w(2, 0), sale: 0.2, x: OX, y: -170, texto: 'NADIE HA DICHO NADA', size: 28, col: GRIS, peso: 700, pop: true, caja: [-185, -17, 370, 34] });
// «el efecto foco»
E.obj('efecto2', 'rotulo', { t0: w(2, 3), t1: w(3, 0), sale: 0.2, x: OX, y: -440, texto: 'EFECTO FOCO', size: 60, col: AM, peso: 700, pop: true, caja: [-210, -34, 420, 68] });
E.obj('ch2', 'chispas', { t0: w(2, 4), t1: w(2, 4) + 0.8, x: OX, y: -440, r0: 200, r1: 300, inspeccion: false });
E.golpe(w(2, 4), 0.05); E.destello(w(2, 4), 0.1);
E.obj('rCrees', 'rotulo', { t0: w(2, 5), t1: w(3, 0), sale: 0.2, x: OX, y: -350, texto: 'LO QUE CREES', size: 24, col: GRIS, peso: 700, pop: true, caja: [-100, -15, 200, 30] });
E.obj('bCrees', 'barra', { t0: w(2, 5), t1: w(3, 0), sale: 0.2, x: OX, y: -305, w: 380, h: 44, pop: true, f: [[w(2, 6), 0], [w(2, 10) + 0.3, 0.9, 'out']], caja: [-190, -22, 380, 44] });
E.obj('rReal', 'rotulo', { t0: w(2, 13), t1: w(3, 0), sale: 0.2, x: OX, y: -230, texto: 'LO QUE TE MIRAN', size: 24, col: GRIS, peso: 700, pop: true, caja: [-120, -15, 240, 30] });
E.obj('bReal', 'barra', { t0: w(2, 13), t1: w(3, 0), sale: 0.2, x: OX, y: -185, w: 380, h: 44, pop: true, f: [[w(2, 14), 0], [w(2, 17) + 0.3, 0.25, 'out']], caja: [-190, -22, 380, 44] });
E.sfx(w(2, 6), 'fill'); E.sfx(w(2, 14), 'fill');
// «En un experimento del año 2000… una camiseta ridícula»
E.obj('anio3', 'contador', { t0: w(3, 0), t1: w(4, 0), sale: 0.2, x: OX, y: -430, size: 90, miles: false, pop: true, v: [[w(3, 2), 2026], [w(3, 5) + 0.4, 2000, 'out']], caja: [-130, -48, 260, 96] });
E.obj('cami3', 'camiseta', { t0: w(3, 12), t1: w(4, 0), sale: 0.2, x: OX, y: -250, sz: 170, pop: true, caja: [-100, -80, 200, 165] });
E.obj('chCami', 'chispas', { t0: w(3, 14), t1: w(3, 14) + 0.8, x: OX, y: -250, r0: 120, r1: 200, inspeccion: false });
E.sfx(w(3, 13), 'fill');
// «creían media clase… uno de cada cuatro»
E.obj('rCre4', 'rotulo', { t0: w(4, 0), t1: w(5, 0), sale: 0.2, x: OX, y: -440, texto: 'CREÍAN', size: 26, col: GRIS, peso: 700, pop: true, caja: [-60, -16, 120, 32] });
E.obj('bCre4', 'barra', { t0: w(4, 0), t1: w(5, 0), sale: 0.2, x: OX, y: -390, w: 380, h: 44, pop: true, f: [[w(4, 5), 0], [w(4, 7) + 0.3, 0.5, 'out']], caja: [-190, -22, 380, 44] });
E.obj('pCre4', 'contador', { t0: w(4, 5), t1: w(5, 0), sale: 0.2, x: OX, y: -330, size: 36, suf: ' %', miles: false, col: 'txt', pop: true, v: [[w(4, 5), 0], [w(4, 7) + 0.3, 50, 'out']], caja: [-50, -20, 100, 40] });
E.obj('rReal4', 'rotulo', { t0: w(4, 8), t1: w(5, 0), sale: 0.2, x: OX, y: -260, texto: 'FUE', size: 26, col: AM, peso: 700, pop: true, caja: [-40, -16, 80, 32] });
E.obj('bReal4', 'barra', { t0: w(4, 8), t1: w(5, 0), sale: 0.2, x: OX, y: -210, w: 380, h: 44, pop: true, f: [[w(4, 9), 0], [w(4, 14) + 0.3, 0.25, 'out']], caja: [-190, -22, 380, 44] });
E.obj('pReal4', 'contador', { t0: w(4, 9), t1: w(5, 0), sale: 0.2, x: OX, y: -150, size: 36, suf: ' %', miles: false, pop: true, v: [[w(4, 9), 0], [w(4, 14) + 0.3, 25, 'out']], caja: [-50, -20, 100, 40] });
E.sfx(w(4, 5), 'fill'); E.sfx(w(4, 9), 'fill'); E.golpe(w(4, 14) + 0.3, 0.04);
// «Tres reglas»
[0, 1, 2].forEach(i => { const a = w(5, 0) + 0.3 + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 30 + i * 120, y: -440, r: 40, n: '€', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(5, -1), 1], [wf(5, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(5, -1), 1], [wf(5, -1) + 0.3, 0.4]], caja: [-40, -40, 80, 80] }); });
E.destello(wf(5, -1), 0.12);

// ---------- 1 · divide entre dos ----------
// 6: La(0) primera(1) divide(2) entre(3) dos(4)
// 7: Si(0) crees(1) que(2) lo(3) ha(4) notado(5) todo(6) el(7) mundo(8) como(9) mucho(10) lo(11) ha(12) notado(13) la(14) mitad(15)
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'pct1' });
E.figura('yo1', { t0: N[0].S - 0.1, t1: fin(1), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(6, 2), 'senalar'], [w(7, 0), 'manos_cabeza'], [w(7, 9), 'apartarse'], [w(7, 15), 'celebrar']],
  sonrisa: [[0, 0.4], [w(7, 0), -1], [w(7, 9), 0.2], [w(7, 15), 1.4]] });
E.obj('foco1', 'foco', { t0: N[0].S - 0.1, t1: fin(1), x: YX, y: 0, z: -1, on: [[0, 1], [w(7, 9), 1], [w(7, 15) + 0.3, 0.5]], r: [[0, 150]], inspeccion: false });
E.obj('pct1', 'contador', { t0: N[0].S - 0.1, t1: fin(1), x: OX, y: -440, size: 80, suf: ' %', miles: false, pop: true, sobrevive: true,
  v: [[w(7, 0), 100], [w(7, 9), 100], [w(7, 15) + 0.4, 50, 'out']], barrido: [w(7, 15) + 0.4], caja: [-110, -44, 220, 88] });
E.obj('div1', 'rotulo', { t0: w(6, 2), t1: fin(1), sale: 0.2, x: 330, y: -440, texto: '÷ 2', size: 50, col: AM, peso: 700, pop: true, caja: [-50, -28, 100, 56] });
E.obj('ojos1', 'ojos', { t0: w(7, 1), t1: fin(1), sale: 0.2, x: OX, y: -260, n: 12, abre: [[w(7, 1), 0], [w(7, 8) + 0.3, 12, 'lin']],
  cierra: [[w(7, 9), 0], [w(7, 15) + 0.3, 6, 'lin']], caja: [-185, -120, 370, 240] });
E.sfx(w(7, 1), 'fill'); E.sfx(w(7, 9), 'fill');

// ---------- 2 · discúlpate una vez y sigue ----------
// 8: La(0) segunda(1) discúlpate(2) una(3) vez(4) y(5) sigue(6)
// 9: Con(0) una(1) disculpa(2) basta(3) Pedir(4) perdón(5) tres(6) veces(7) solo(8) sirve(9) para(10) que(11) se(12) acuerden(13)
E.numero(2, N[1].T, N[1].S, { desde: 'pct1', hacia: 'per2' });
E.figura('yo2', { t0: N[1].S - 0.1, t1: fin(2), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(8, 2), 'ofrecer'], [w(8, 5), 'senalar'], [w(9, 0), 'de_pie'], [w(9, 4), 'encoger'], [w(9, 6), 'manos_cabeza'], [w(9, 9), 'triste']],
  sonrisa: [[0, 0.4], [w(8, 2), 0.2], [w(8, 5), 1], [w(9, 4), -0.4], [w(9, 9), -1.2]] });
E.obj('boca2', 'bocadillo', { t0: w(8, 2), t1: w(9, 4), sale: 0.2, x: -125, y: -480, w: 200, h: 70, texto: 'Perdón.', size: 30, pop: true,
  on: [[w(8, 2), 0], [w(8, 2) + 0.3, 1]], caja: [-100, -35, 200, 96] });
E.obj('per2', 'contador', { t0: N[1].S - 0.1, t1: fin(2), x: OX + 40, y: -440, size: 60, pre: 'PERDÓN × ', miles: false, pop: true, sobrevive: true,
  v: [[w(9, 4), 1], [w(9, 6), 1], [w(9, 7) + 0.3, 3, 'lin']], caja: [-190, -34, 380, 68] });
E.obj('ok2', 'rotulo', { t0: w(8, 3), t1: w(9, 4), sale: 0.2, x: OX + 40, y: -350, texto: 'Y SIGUE', size: 34, col: AM, peso: 700, pop: true, caja: [-80, -20, 160, 40] });
E.obj('flecha2', 'flecha', { t0: w(8, 5), t1: w(9, 4), sale: 0.2, x: 0, y: 0, de: [80, -270], hasta: [340, -270], curva: 0, w: 7, p: [[w(8, 5), 0], [w(8, 6) + 0.3, 1, 'out']], caja: [70, -295, 285, 50] });
E.sfx(w(8, 5), 'whoosh');
E.obj('rRec', 'rotulo', { t0: w(9, 8), t1: fin(2), sale: 0.2, x: OX + 40, y: -330, texto: 'LO RECUERDAN', size: 26, col: ROJO, peso: 700, pop: true, caja: [-110, -16, 220, 32] });
E.obj('bRec', 'barra', { t0: w(9, 8), t1: fin(2), sale: 0.2, x: OX + 40, y: -275, w: 380, h: 44, pop: true, f: [[w(9, 9), 0], [w(9, 13) + 0.3, 1, 'out']], caja: [-190, -22, 380, 44] });
E.sfx(w(9, 6), 'fill'); E.sfx(w(9, 9), 'fill'); E.temblor(w(9, 13) + 0.3, 6, 0.25);

// ---------- 3 · pregúntate si tú te acordarías ----------
// 10: La(0) tercera(1) pregúntate(2) si(3) tú(4) te(5) acordarías(6)
// 11: Qué(0) camisa(1) llevaba(2) tu(3) compañero(4) el(5) martes(6) No(7) tienes(8) ni(9) idea(10)
// 12: Él(0) tampoco(1) sabe(2) cuál(3) llevabas(4) tú(5) Cada(6) uno(7) está(8) pendiente(9) de(10) su(11) camisa(12)
E.numero(3, N[2].T, N[2].S, { desde: 'per2', hacia: 'preg3' });
E.figura('yo3', { t0: N[2].S - 0.1, t1: TC, sale: 0.2, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(10, 2), 'pensar'], [w(11, 0), 'senalar'], [w(11, 7), 'encoger'], [w(12, 0), 'senalar'], [w(12, 4), 'celebrar']],
  sonrisa: [[0, 0.4], [w(10, 2), 0], [w(11, 7), 0.6], [w(12, 6), 1.4]] });
E.obj('preg3', 'rotulo', { t0: N[2].S - 0.1, t1: TC, sale: 0.2, x: OX, y: -460, texto: '¿TE ACORDARÍAS?', size: 44, col: AM, peso: 700, pop: true, caja: [-210, -26, 420, 52] });
E.figura('comp3', { t0: w(11, 3), t1: TC, sale: 0.2, x: 120, talla: 360, dir: -1, color: 'gris', cara: true,
  poses: [[0, 'de_pie'], [w(12, 0), 'encoger'], [w(12, 3), 'pensar']], sonrisa: [[0, 0.3], [w(12, 0), 0], [w(12, 3), 0.6]] });
E.obj('dia3', 'rotulo', { t0: w(11, 5), t1: w(12, 0), sale: 0.2, x: 330, y: -360, texto: 'MARTES', size: 30, col: GRIS, peso: 700, pop: true, caja: [-75, -18, 150, 36] });
E.obj('interr3', 'rotulo', { t0: w(11, 7), t1: w(12, 0), sale: 0.2, x: 330, y: -270, texto: '?', size: 110, col: AM, peso: 700, pop: true, caja: [-40, -60, 80, 120] });
E.golpe(w(11, 7), 0.04);
E.obj('foco3a', 'foco', { t0: w(12, 0), t1: TC, x: YX, y: 0, z: -1, on: [[w(12, 0), 0], [w(12, 0) + 0.3, 1]], inspeccion: false });
E.obj('foco3b', 'foco', { t0: w(12, 3), t1: TC, x: 120, y: 0, z: -1, r: 130, alto: 420, on: [[w(12, 3), 0], [w(12, 3) + 0.3, 1]], inspeccion: false });
E.sfx(w(12, 0), 'whoosh'); E.sfx(w(12, 3), 'whoosh');

// ---------- cierre: resumen y envío ----------
// 13: Mándaselo(0) a(1) ese(2) amigo(3) que(4) sigue(5) dándole(6) vueltas(7) a(8) lo(9) de(10) ayer(11)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(13, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [TC + 0.6, 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(13, 0), capa: 'pantalla', x: 540, y: 960, items: ['Entre dos', 'Una vez', '¿Te acordarías?'], gap: 270,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [wf(12, -1)], caja: [-400, -60, 800, 200] });
E.obj('confC', 'confeti', { t0: TC + 0.8, t1: TC + 2.7, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(TC + 0.8, 0.22); E.golpe(TC + 0.8, 0.04);
E.figura('yoF', { t0: w(13, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(13, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(13, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(13, 11)], vuelo: [[wf(13, -1), 0], [wf(13, -1) + 0.5, 1, 'in']] });
