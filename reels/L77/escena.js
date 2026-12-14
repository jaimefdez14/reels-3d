// L77 · Hipoteca y sistema francés (estilo B; reglas 15, 20, 21, 24), escena hecha a mano el 14-12-2026.
// Idea visual: una casa que se rellena de amarillo según la parte que ya es tuya. Tras cinco años y 50.000 € pagados, solo
// se ha llenado un poco: aún debes casi 178.000. La cuota de 843 € se parte: la mayor parte, roja, son intereses.
// Punto 1: adelantas 10.000 €, la casa sube de golpe y el contador de ahorro llega a 12.000. Punto 2: «cuota» se tacha,
// «plazo» se marca y caen 27 meses. Punto 3: el interés y las comisiones se suman en la TAE. Cierre: resumen y envío.
// Cifras comprobadas el 14-12 (200.000 € al 3 % a 30 años: cuota 843,21 €; a 5 años, 177.813 € pendientes; adelantar
// 10.000 € el mes 12 reduciendo plazo ahorra 13.067 € de intereses y 27 cuotas). Regla 20: «Si solo es un 3 %.» va en bocadillo.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
const AM = '#e6ce46', GRIS = '#9a9c9b', ROJO = '#e4574f';
const YX = -370, TALLA = 430;

// casa de perfil; llena 0..1 la rellena de amarillo desde abajo (la parte que ya es tuya)
E.tipo('casa', (c, o, t) => {
  const W = o.w || 240, H = o.h || 200, ll = E.clamp(E.kf(o.llena, t, 0)), R = W * 0.42;
  const forma = () => { c.beginPath(); c.moveTo(-W / 2, 0); c.lineTo(-W / 2, -H); c.lineTo(0, -H - R); c.lineTo(W / 2, -H); c.lineTo(W / 2, 0); c.closePath(); };
  c.fillStyle = C.relleno; forma(); c.fill();
  if (ll > 0) { c.save(); forma(); c.clip(); const top = -(H + R) * ll; const g = c.createLinearGradient(0, top, 0, 0); g.addColorStop(0, C.amL); g.addColorStop(1, C.amD); c.fillStyle = g; c.fillRect(-W / 2, top, W, -top); c.restore(); }
  lineaObj(c, 6, ll > 0.98 ? AM : '#7d8a83'); forma(); c.stroke();
  lineaObj(c, 5, '#56605a'); c.beginPath(); c.roundRect(-W * 0.12, -H * 0.5, W * 0.24, H * 0.5, 6); c.stroke();
});
// cuota partida: k es la parte de intereses (roja); p 0..1 la dibuja
E.tipo('cuota', (c, o, t) => {
  const W = o.w || 420, H = o.h || 56, p = E.clamp(E.kf(o.p, t, 1)), k = o.k || 0.59;
  c.fillStyle = C.relleno; lineaObj(c, 4, C.linea); c.beginPath(); c.roundRect(-W / 2, -H / 2, W, H, H / 2); c.fill(); c.stroke();
  const iw = (W - 16) * k * E.clamp(p * 1.4), dw = (W - 16) * (1 - k) * E.clamp(p * 1.4 - 0.4);
  c.fillStyle = ROJO; c.beginPath(); c.roundRect(-W / 2 + 8, -H / 2 + 8, Math.max(1, iw), H - 16, (H - 16) / 2); c.fill();
  if (dw > 1) { c.fillStyle = AM; c.beginPath(); c.roundRect(-W / 2 + 8 + (W - 16) * k + 4, -H / 2 + 8, dw - 4, H - 16, (H - 16) / 2); c.fill(); }
  texto(c, 'INTERESES', -W / 2 + 8 + (W - 16) * k / 2, H / 2 + 28, 22, ROJO, 700, 'center', false, 'middle', 3);
  texto(c, 'CASA', W / 2 - (W - 16) * (1 - k) / 2 - 8, H / 2 + 28, 22, AM, 700, 'center', false, 'middle', 3);
});
// rótulo que se tacha con una línea roja (p 0..1)
E.tipo('tachon', (c, o, t) => {
  const s = o.size || 44, p = E.clamp(E.kf(o.p, t, 0)); texto(c, o.texto, 0, 0, s, o.col || GRIS, 700, 'center', false, 'middle', 4);
  if (p > 0) { const hw = (o.ancho || 200) / 2; lineaObj(c, 8, ROJO); c.beginPath(); c.moveTo(-hw, 2); c.lineTo(-hw + 2 * hw * p, -2); c.stroke(); }
});

E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.2 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(3, 0), gap: 70, y: 360 } });

const N = [4, 6, 8].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(10, 0) - 0.1;
const CX = -60;  // casa

E.camara([
  [0, [0, -380, 1.04]], [w(0, 4), [10, -390, 1.07]], [w(0, 9), [0, -385, 1.05]], [w(1, 0), [-5, -380, 1.03]], [w(1, 8), [5, -390, 1.06]],
  [w(2, 0), [0, -380, 1.03]], [w(2, 11), [-5, -390, 1.06]], [w(2, 21), [5, -385, 1.05]], [w(3, 0), [0, -385, 1.04]], [N[0].T, [5, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(5, 0), [10, -385, 1.04]], [w(5, 7), [-10, -385, 1.06]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(7, 0), [-10, -385, 1.04]], [w(7, 9), [10, -390, 1.07]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(9, 0), [-10, -385, 1.04]], [w(9, 8), [10, -390, 1.07]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// ---------- gancho ----------
// 0: Firmas(0) una(1) hipoteca(2) de(3) 200.000(4) euros(5) Cinco(6) años(7) después(8) has(9) pagado(10) 50.000(11) y(12) todavía(13) debes(14) casi(15) 178.000(16)
// 1: No(0) es(1) un(2) error(3) del(4) banco(5) es(6) el(7) sistema(8) francés(9) el(10) habitual(11) en(12) España(13)
// 2: La(0) cuota(1) es(2) fija(3) pero(4) al(5) principio(6) pagas(7) sobre(8) todo(9) intereses(10) Al(11) 3(12) %(13) y(14) a(15) treinta(16) años(17) más(18)
//    de(19) la(20) mitad(21) de(22) las(23) primeras(24) cuotas(25) se(26) la(27) queda(28) el(29) banco(30)
// 3: Tres(0) reglas(1) para(2) pagar(3) menos(4)
E.figura('yo', { t0: 0, t1: N[0].T, sale: 0.25, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'escribir'], [w(0, 4), 'celebrar'], [w(0, 6), 'pensar'], [w(0, 9), 'senalar'], [w(0, 13), 'manos_cabeza'], [w(1, 0), 'encoger'], [w(1, 6), 'senalar'],
    [w(2, 0), 'ofrecer'], [w(2, 7), 'pensar'], [w(2, 18), 'triste'], [w(3, 0), 'pensar'], [w(3, 2), 'senalar']],
  sonrisa: [[0, 0.8], [w(0, 4), 1.4], [w(0, 6), 0.2], [w(0, 13), -1.3], [w(1, 6), -0.2], [w(2, 7), -0.4], [w(2, 18), -1.2], [w(3, 0), 0.4]] });
E.obj('boca', 'bocadillo', { t0: w(0, 0) + 0.2, t1: w(0, 6), sale: 0.2, x: -125, y: -480, w: 260, h: 70, texto: 'Si solo es un 3 %.', size: 27, pop: true,
  on: [[w(0, 0) + 0.2, 0], [w(0, 0) + 0.5, 1]], caja: [-130, -35, 260, 96] });
E.obj('casa0', 'casa', { t0: w(0, 1), t1: w(3, 0), sale: 0.25, x: CX, y: 0, w: 200, h: 170, pop: true,
  llena: [[w(0, 9), 0], [w(0, 11) + 0.5, 0.11, 'out']], caja: [-100, -255, 200, 255] });
E.obj('hip0', 'contador', { t0: w(0, 4), t1: w(0, 13), sale: 0.2, x: 290, y: -460, size: 64, suf: ' €', pop: true,
  v: [[w(0, 4), 0], [w(0, 5) + 0.3, 200000, 'out']], caja: [-200, -36, 400, 72] });
E.sfx(w(0, 4), 'fill');
E.obj('anios0', 'contador', { t0: w(0, 6), t1: w(0, 13), sale: 0.2, x: 290, y: -360, size: 46, suf: ' AÑOS', miles: false, col: 'txt', pop: true,
  v: [[w(0, 6), 0], [w(0, 8) + 0.3, 5, 'out']], caja: [-110, -26, 220, 52] });
E.obj('pag0', 'contador', { t0: w(0, 9), t1: w(1, 0), sale: 0.2, x: 290, y: -270, size: 46, pre: 'PAGADO ', suf: ' €', pop: true,
  v: [[w(0, 10), 0], [w(0, 11) + 0.4, 50000, 'out']], caja: [-190, -26, 380, 52] });
E.obj('debe0', 'contador', { t0: w(0, 13), t1: w(1, 0), sale: 0.2, x: 290, y: -460, size: 64, suf: ' €', col: ROJO, pop: true,
  v: [[w(0, 13), 200000], [w(0, 16) + 0.5, 177813, 'out']], caja: [-200, -36, 400, 72] });
E.obj('rotDebe', 'rotulo', { t0: w(0, 14), t1: w(1, 0), sale: 0.2, x: 290, y: -400, texto: 'TODAVÍA DEBES', size: 24, col: ROJO, peso: 700, pop: true, caja: [-100, -15, 200, 30] });
E.temblor(w(0, 16) + 0.5, 10, 0.35); E.golpe(w(0, 16) + 0.5, 0.04);
// «es el sistema francés»
E.obj('rotNombre', 'rotulo', { t0: w(1, 7), t1: w(2, 0), sale: 0.25, x: 220, y: -420, texto: 'SISTEMA FRANCÉS', size: 40, col: AM, peso: 700, pop: true, caja: [-200, -24, 400, 48] });
E.obj('chNombre', 'chispas', { t0: w(1, 9), t1: w(1, 9) + 0.8, x: 220, y: -420, r0: 180, r1: 290, inspeccion: false });
E.golpe(w(1, 9), 0.05); E.destello(w(1, 9), 0.1);
// «La cuota es fija, pero al principio pagas sobre todo intereses»
E.obj('cuotaN', 'contador', { t0: w(2, 0), t1: w(3, 0), sale: 0.2, x: 220, y: -470, size: 58, suf: ' € AL MES', miles: false, pop: true, v: [[w(2, 0), 0], [w(2, 3) + 0.3, 843, 'out']], caja: [-200, -32, 400, 64] });
E.obj('cuota2', 'cuota', { t0: w(2, 4), t1: w(3, 0), sale: 0.2, x: 220, y: -360, w: 400, h: 56, k: 0.59, pop: true, p: [[w(2, 5), 0], [w(2, 10) + 0.3, 1, 'out']], caja: [-200, -28, 400, 100] });
E.sfx(w(2, 5), 'fill');
E.obj('pct2', 'contador', { t0: w(2, 18), t1: w(3, 0), sale: 0.2, x: 250, y: -230, size: 50, suf: ' % AL BANCO', miles: false, col: ROJO, pop: true, v: [[w(2, 18), 0], [w(2, 21) + 0.4, 59, 'out']], caja: [-190, -28, 380, 56] });
E.temblor(w(2, 30), 8, 0.3);
// «Tres reglas»
[0, 1, 2].forEach(i => { const a = w(3, 0) + 0.3 + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 30 + i * 120, y: -460, r: 40, n: '€', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 0.4]], caja: [-40, -40, 80, 80] }); });
E.destello(wf(3, -1), 0.12);

// ---------- 1 · amortiza antes de tiempo, y cuanto antes, mejor ----------
// 4: La(0) primera(1) amortiza(2) antes(3) de(4) tiempo(5) y(6) cuanto(7) antes(8) mejor(9)
// 5: Adelantar(0) diez(1) mil(2) euros(3) el(4) primer(5) año(6) te(7) ahorra(8) más(9) de(10) 12.000(11) euros(12) de(13) intereses(14)
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'casa1' });
E.figura('yo1', { t0: N[0].S - 0.1, t1: fin(1), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(4, 2), 'meter'], [w(4, 7), 'senalar'], [w(5, 0), 'meter'], [w(5, 7), 'senalar'], [w(5, 11), 'celebrar']],
  sonrisa: [[0, 0.4], [w(4, 2), 0.8], [w(5, 0), 1], [w(5, 11), 1.6]] });
E.obj('casa1', 'casa', { t0: N[0].S - 0.1, t1: fin(1), x: CX, y: 0, w: 200, h: 170, pop: true, sobrevive: true,
  llena: [[0, 0.02], [w(5, 0), 0.02], [w(5, 3) + 0.4, 0.07, 'back']], caja: [-100, -255, 200, 255] });
E.obj('adel1', 'contador', { t0: w(5, 0), t1: fin(1), sale: 0.2, x: 290, y: -460, size: 56, pre: '+', suf: ' €', col: 'txt', pop: true, v: [[w(5, 1), 0], [w(5, 3) + 0.3, 10000, 'out']], caja: [-170, -32, 340, 64] });
E.obj('rotAdel', 'rotulo', { t0: w(5, 4), t1: fin(1), sale: 0.2, x: 290, y: -410, texto: 'EL PRIMER AÑO', size: 24, col: GRIS, peso: 700, pop: true, caja: [-100, -15, 200, 30] });
[0, 1, 2].forEach(i => E.obj('vuela' + i, 'moneda', { t0: w(5, 1) + i * 0.25, t1: w(5, 1) + i * 0.25 + 0.55, r: 24, n: '€', inspeccion: false,
  x: [[w(5, 1) + i * 0.25, 290], [w(5, 1) + i * 0.25 + 0.5, CX, 'in']], y: [[w(5, 1) + i * 0.25, -440], [w(5, 1) + i * 0.25 + 0.5, -120, 'in']] }));
E.sfx(w(5, 1), 'whoosh');
E.obj('ahorro1', 'contador', { t0: w(5, 7), t1: fin(1), sale: 0.2, x: 290, y: -300, size: 64, suf: ' €', pop: true, v: [[w(5, 8), 0], [w(5, 11) + 0.4, 12000, 'out']], barrido: [w(5, 12)], caja: [-180, -36, 360, 72] });
E.obj('rotAhorro', 'rotulo', { t0: w(5, 8), t1: fin(1), sale: 0.2, x: 290, y: -245, texto: 'MENOS DE INTERESES', size: 24, col: AM, peso: 700, pop: true, caja: [-130, -15, 260, 30] });
E.obj('ch1', 'chispas', { t0: w(5, 11) + 0.4, t1: w(5, 11) + 1.2, x: 290, y: -300, r0: 140, r1: 240, inspeccion: false });
E.golpe(w(5, 11) + 0.4, 0.04);

// ---------- 2 · si adelantas dinero, reduce el plazo, no la cuota ----------
// 6: La(0) segunda(1) si(2) adelantas(3) dinero(4) reduce(5) el(6) plazo(7) no(8) la(9) cuota(10)
// 7: Bajar(0) la(1) cuota(2) te(3) da(4) un(5) respiro(6) cada(7) mes(8) Acortar(9) el(10) plazo(11) es(12) lo(13) que(14) ahorra(15) intereses(16)
E.numero(2, N[1].T, N[1].S, { desde: 'casa1', hacia: 'plazo2' });
E.figura('yo2', { t0: N[1].S - 0.1, t1: fin(2), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(6, 2), 'meter'], [w(6, 5), 'senalar'], [w(6, 8), 'apartarse'], [w(7, 0), 'pensar'], [w(7, 9), 'senalar'], [w(7, 15), 'celebrar']],
  sonrisa: [[0, 0.4], [w(6, 5), 1], [w(6, 8), 0], [w(7, 0), 0.2], [w(7, 9), 0.8], [w(7, 15), 1.6]] });
E.obj('plazo2', 'rotulo', { t0: N[1].S - 0.1, t1: fin(2), x: 20, y: -470, texto: 'PLAZO', size: 50, col: AM, peso: 700, pop: true, sobrevive: true, caja: [-90, -28, 180, 56] });
E.obj('okPlazo', 'pulso', { t0: w(6, 7), t1: w(6, 7) + 0.7, x: 20, y: -470, r0: 60, r1: 160, inspeccion: false });
E.obj('cuotaX', 'tachon', { t0: w(6, 8), t1: fin(2), sale: 0.2, x: 280, y: -470, texto: 'CUOTA', size: 50, ancho: 190, pop: true, p: [[w(6, 10), 0], [w(6, 10) + 0.4, 1, 'out']], caja: [-100, -28, 200, 56] });
E.sfx(w(6, 7), 'fill');
// «Bajar la cuota te da un respiro cada mes»: la cuota baja un poco
E.obj('cuota7', 'contador', { t0: w(7, 0), t1: fin(2), sale: 0.2, x: 300, y: -370, size: 44, suf: ' €/MES', miles: false, col: 'txt', pop: true,
  v: [[w(7, 1), 843], [w(7, 6) + 0.3, 790, 'out']], caja: [-130, -26, 260, 52] });
// «Acortar el plazo es lo que ahorra intereses»: caen 27 cuotas
E.obj('meses7', 'contador', { t0: w(7, 9), t1: fin(2), sale: 0.2, x: -10, y: -370, size: 50, pre: '−', suf: ' CUOTAS', miles: false, pop: true,
  v: [[w(7, 10), 0], [w(7, 16) + 0.3, 27, 'out']], barrido: [w(7, 16) + 0.3], caja: [-150, -28, 300, 56] });
E.obj('barraPlazo', 'barra', { t0: w(7, 9), t1: fin(2), sale: 0.2, x: 120, y: -240, w: 520, h: 50, pop: true, f: [[w(7, 10), 1], [w(7, 16) + 0.3, 0.925, 'out']], caja: [-260, -25, 520, 50] });
E.obj('rot30', 'rotulo', { t0: w(7, 9), t1: fin(2), sale: 0.2, x: 120, y: -180, texto: '30 AÑOS', size: 24, col: GRIS, peso: 700, pop: true, caja: [-60, -15, 120, 30] });
E.sfx(w(7, 10), 'fill');

// ---------- 3 · compara por la TAE, no por el interés que anuncian ----------
// 8: La(0) tercera(1) compara(2) por(3) la(4) TAE(5) no(6) por(7) el(8) interés(9) que(10) anuncian(11)
// 9: La(0) TAE(1) incluye(2) el(3) interés(4) y(5) las(6) comisiones(7) es(8) lo(9) que(10) te(11) cuesta(12) de(13) verdad(14) la(15) hipoteca(16) cada(17) año(18)
E.numero(3, N[2].T, N[2].S, { desde: 'plazo2', hacia: 'tae' });
E.figura('yo3', { t0: N[2].S - 0.1, t1: TC, sale: 0.2, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(8, 2), 'pensar'], [w(8, 5), 'senalar'], [w(8, 9), 'apartarse'], [w(9, 0), 'ofrecer'], [w(9, 8), 'senalar'], [w(9, 15), 'celebrar']],
  sonrisa: [[0, 0.4], [w(8, 5), 0.8], [w(8, 9), 0], [w(9, 8), 0.8], [w(9, 15), 1.5]] });
E.obj('tae', 'rotulo', { t0: N[2].S - 0.1, t1: TC, x: 100, y: -470, texto: 'TAE', size: 76, col: AM, peso: 700, pop: true, caja: [-90, -42, 180, 84] });
E.obj('anun', 'tachon', { t0: w(8, 8), t1: w(9, 0), sale: 0.2, x: 100, y: -360, texto: 'INTERÉS ANUNCIADO', size: 32, ancho: 340, pop: true, p: [[w(8, 10), 0], [w(8, 11) + 0.4, 1, 'out']], caja: [-175, -20, 350, 40] });
E.obj('pInt', 'rotulo', { t0: w(9, 3), t1: TC, sale: 0.2, x: -20, y: -360, texto: 'INTERÉS', size: 32, col: '#c9ccca', peso: 700, pop: true, caja: [-80, -20, 160, 40] });
E.obj('pMas', 'rotulo', { t0: w(9, 5), t1: TC, sale: 0.2, x: 85, y: -360, texto: '+', size: 40, col: AM, peso: 700, pop: true, caja: [-20, -22, 40, 44] });
E.obj('pCom', 'rotulo', { t0: w(9, 6), t1: TC, sale: 0.2, x: 255, y: -360, texto: 'COMISIONES', size: 32, col: '#c9ccca', peso: 700, pop: true, caja: [-110, -20, 220, 40] });
E.sfx(w(9, 3), 'fill'); E.sfx(w(9, 6), 'fill');
E.obj('coste9', 'relleno', { t0: w(9, 8), t1: TC, sale: 0.2, x: 100, y: -240, w: 440, h: 52, pop: true, rotulo: 'LO QUE CUESTA DE VERDAD', f: [[w(9, 9), 0], [w(9, 18) + 0.3, 1, 'out']], caja: [-220, -60, 440, 86] });
E.sfx(w(9, 9), 'fill');
E.obj('ch3', 'chispas', { t0: wf(9, -1), t1: wf(9, -1) + 0.8, x: 100, y: -470, r0: 100, r1: 200, inspeccion: false });

// ---------- cierre: resumen y envío ----------
// 10: Cada(0) año(1) que(2) le(3) quitas(4) a(5) la(6) hipoteca(7) son(8) miles(9) de(10) euros(11) que(12) no(13) se(14) lleva(15) el(16) banco(17)
// 11: Mándaselo(0) a(1) ese(2) amigo(3) que(4) está(5) a(6) punto(7) de(8) firmar(9) una(10) hipoteca(11)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(10, 8), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, items: ['Amortiza', 'Plazo', 'TAE'], gap: 270,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [w(10, 17)], caja: [-400, -60, 800, 200] });
E.obj('confC', 'confeti', { t0: wf(10, -1), t1: wf(10, -1) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(wf(10, -1), 0.22); E.golpe(wf(10, -1), 0.04);
E.figura('yoF', { t0: w(11, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(11, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(11, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(11, 11)], vuelo: [[wf(11, -1), 0], [wf(11, -1) + 0.5, 1, 'in']] });
