// L48 · La ley de Parkinson (estilo B; reglas 15, 20, 21, 24), escena rehecha a mano el 08-12-2026.
// Idea visual: una semana de cinco casillas (L-V) que se rellenan con el trabajo. En el gancho todo se queda vacío hasta
// el viernes, que se llena de golpe la noche de antes; luego la barra «TRABAJO» se estira hasta ocupar la semana entera.
// Punto 1: se tachan jueves y viernes, el contador baja de 5 a 3 días y la semana corta se llena igual. Punto 2: el jefe
// gris espera el miércoles; la banderita del plazo se mueve cada mañana hasta que alguien espera y se queda clavada.
// Punto 3: alarma de una hora, el móvil se va por la puerta y la tarea para a medias y sigue al día siguiente. Final: duerme.
// Regla 20: «Aún tengo tiempo.» va en bocadillo del muñeco durante el gancho; la voz solo narra.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
const DB = E.dib;
E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.15 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(3, 0), gap: 70, y: 360 } });

const N = [4, 7, 10].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(13, 0) - 0.1;   // resumen
const AM = '#e6ce46', GRIS = '#9a9c9b', ROJO = '#e4574f';
const YX = -390, TALLA = 420;
const K01 = v => Math.max(0, Math.min(1, v));

// semana: casillas con letra que se rellenan de abajo arriba (llena, desde la casilla `desde`), una casilla «hoy»
// remarcada y aspas rojas por casilla (tach: {índice: keyframes 0..1})
E.tipo('semana', (c, o, t) => {
  const L = o.letras || ['L', 'M', 'X', 'J', 'V'], gap = o.gap || 100, s = o.lado || 88, llena = E.kf(o.llena, t, 0), desde = E.kf(o.desde, t, 0), hoy = E.kf(o.hoy, t, -1);
  L.forEach((d, i) => {
    const x = (i - (L.length - 1) / 2) * gap, f = i < desde - 0.01 ? 0 : K01(llena - i), h = K01(1 - Math.abs(hoy - i)), tx = K01(E.kf((o.tach || {})[i], t, 0));
    c.fillStyle = '#121714'; DB.lineaObj(c, 4, DB.mix('#3a4540', '#f4d955', Math.max(h, f > 0.99 ? 0.6 : 0))); c.beginPath(); c.roundRect(x - s / 2, -s / 2, s, s, 12); c.fill(); c.stroke();
    if (f > 0) { const g = c.createLinearGradient(0, -s / 2, 0, s / 2); g.addColorStop(0, DB.C.amL); g.addColorStop(1, DB.C.amD); c.fillStyle = g; c.beginPath(); c.roundRect(x - s / 2 + 7, s / 2 - 7 - (s - 14) * f, s - 14, (s - 14) * f, 7); c.fill(); }
    DB.texto(c, d, x, 2, 32, f > 0.55 ? DB.C.amOsc : DB.mix('#7d8682', '#f4d955', h), 800);
    if (tx > 0) { c.globalAlpha *= 0.35 + 0.65 * tx; DB.lineaObj(c, 9, ROJO); const a = s * 0.42, k1 = K01(tx * 2), k2 = K01(tx * 2 - 1); c.beginPath(); c.moveTo(x - a, -a); c.lineTo(x - a + 2 * a * k1, -a + 2 * a * k1); c.stroke(); if (k2 > 0) { c.beginPath(); c.moveTo(x + a, -a); c.lineTo(x + a - 2 * a * k2, -a + 2 * a * k2); c.stroke(); } c.globalAlpha /= 0.35 + 0.65 * tx; }
  });
});
// barra de trabajo anclada a la izquierda que se estira (ancho en px) con su rótulo dentro
E.tipo('tarea', (c, o, t) => {
  const a = E.kf(o.ancho, t, 200), h = o.h || 64;
  const g = c.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, DB.C.amL); g.addColorStop(1, DB.C.amD); c.fillStyle = g; c.beginPath(); c.roundRect(0, -h / 2, a, h, 14); c.fill();
  c.save(); c.beginPath(); c.rect(0, -h / 2, a, h); c.clip(); DB.texto(c, o.texto || 'TRABAJO', Math.max(a / 2, 90), 2, 30, DB.C.amOsc, 800, 'center', false, 'middle', 4); c.restore();
});
// luna en cuarto creciente
E.tipo('luna', (c, o, t) => { const r = E.kf(o.r, t, 40); c.save(); c.fillStyle = DB.C.amL; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.arc(r * 0.45, -r * 0.3, r * 0.85, 0, 7); c.fill(); c.restore(); });
// banderita del plazo (on 0..1 gris→amarillo)
E.tipo('bandera', (c, o, t) => { const on = K01(E.kf(o.on, t, 1)); DB.lineaObj(c, 6, DB.mix('#7d8682', '#f4d955', on)); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -70); c.stroke(); c.fillStyle = DB.mix('#5d6160', DB.C.am, on); c.beginPath(); c.moveTo(0, -70); c.lineTo(46, -56); c.lineTo(0, -40); c.closePath(); c.fill(); });

E.camara([
  [0, [0, -380, 1.04]], [w(0, 5), [-5, -385, 1.06]], [w(0, 11), [-10, -390, 1.07]], [w(1, 0), [0, -380, 1.03]], [w(1, 6), [-10, -385, 1.05]],
  [w(2, 0), [0, -380, 1.02]], [w(2, 7), [10, -385, 1.05]], [w(2, 12), [-5, -390, 1.06]], [w(3, 0), [0, -385, 1.04]],
  [N[0].T, [5, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(5, 0), [10, -385, 1.04]], [w(6, 4), [-10, -385, 1.06]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(8, 0), [-10, -385, 1.04]], [w(9, 6), [10, -385, 1.06]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(11, 0), [-10, -385, 1.04]], [w(12, 4), [10, -385, 1.06]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
  [w(13, 7), [0, -380, 1.02]], [w(14, 0), [0, -385, 1.04]],
]);

// ---------- gancho ----------
// 0: Te(0) dan(1) una(2) semana(3) para(4) entregar(5) algo(6) y(7) lo(8) terminas(9) la(10) noche(11) de(12) antes(13)   [bocadillo «Aún tengo tiempo.»]
// 1: Siempre(0) No(1) es(2) que(3) seas(4) un(5) desastre(6) es(7) una(8) ley(9)
// 2: La(0) ley(1) de(2) Parkinson(3) el(4) trabajo(5) se(6) estira(7) hasta(8) ocupar(9) todo(10) el(11) tiempo(12) que(13) le(14) das(15)
// 3: Tres(0) trucos(1) para(2) que(3) no(4) se(5) estire(6)
const SX = 165, SY = -440;      // la semana del gancho
const dx = i => SX + (i - 2) * 100;
E.figura('yo', { t0: 0, t1: N[0].T, sale: 0.25, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(0, 3), 'senalar'], [w(0, 5), 'celebrar'], [w(0, 9), 'meter'], [w(0, 13), 'manos_cabeza'],
    [w(1, 0), 'meter'], [w(1, 4), 'triste'], [w(1, 7), 'senalar'],
    [w(2, 0), 'pensar'], [w(2, 5), 'senalar'], [w(2, 12), 'encoger'],
    [w(3, 0), 'pensar'], [w(3, 1), 'senalar']],
  sonrisa: [[0, 1], [w(0, 5), 1.5], [w(0, 9), -0.6], [w(0, 13), -1.4], [w(1, 4), -1.2], [w(1, 7), 0.4], [w(2, 0), 0.5], [w(2, 12), -0.3], [w(3, 0), 0.6]] });
E.obj('mesa', 'escritorio', { t0: 0, t1: w(2, 0), sale: 0.25, x: -110, refl: true, caja: [-170, -232, 340, 232] });
E.obj('papeles0', 'papeles', { t0: 0, t1: w(2, 0), sale: 0.25, x: -110, y: -238, n: 7,
  k: [[0, 1], [w(0, 9), 1], [w(0, 13), 7, 'lin'], [w(1, 0), 7], [w(1, 0) + 0.25, 1], [w(1, 1), 1], [w(1, 3), 7, 'lin']], caja: [-90, -125, 180, 125] });
E.obj('sem0', 'semana', { t0: 0, t1: w(3, 0), sale: 0.25, x: SX, y: SY, pop: true,
  hoy: [[0, 0], [w(0, 3), 0], [w(0, 9), 4, 'lin'], [w(1, 0), 4], [w(1, 0) + 0.2, 0], [w(1, 1), 0], [w(1, 3), 4, 'lin'], [w(2, 0), 4], [w(2, 5), -1]],
  desde: [[0, 4], [w(2, 4), 4], [w(2, 5), 0]],
  llena: [[0, 4], [w(0, 10), 4], [w(0, 13), 5, 'lin'], [w(1, 0), 5], [w(1, 0) + 0.2, 4], [w(1, 2), 4], [w(1, 3) + 0.2, 5, 'lin'], [w(2, 4), 5], [w(2, 5), 0], [w(2, 7), 0], [w(2, 12) + 0.3, 5, 'inout']],
  barrido: [w(0, 3)], caja: [-244, -44, 488, 88] });
E.sfx(w(0, 10), 'fill'); E.sfx(w(1, 2), 'fill');
E.obj('luna0', 'luna', { t0: w(0, 11) - 0.1, t1: w(1, 6), sale: 0.25, x: dx(4), y: -330, r: 30, pop: true, caja: [-30, -30, 60, 60] });
E.obj('boca', 'bocadillo', { t0: w(0, 4), t1: w(0, 10), sale: 0.2, x: -245, y: -490, w: 300, h: 76, texto: 'Aún tengo tiempo.', size: 30, pop: true,
  on: [[w(0, 4), 0], [w(0, 4) + 0.3, 1]], caja: [-150, -38, 300, 102] });
E.temblor(w(0, 13), 12, 0.4); E.golpe(w(0, 13), 0.05);
E.temblor(w(1, 0), 10, 0.35);
E.obj('maraña1', 'maraña', { t0: w(1, 4), t1: w(2, 0), sale: 0.2, x: YX, y: -490, r: 40, p: [[w(1, 4), 0], [w(1, 6), 1, 'out']], rot: [[w(1, 4), 0], [w(2, 0), 0.7, 'lin']], caja: [-55, -32, 110, 64] });
E.obj('rotLey', 'rotulo', { t0: w(1, 7) - 0.1, t1: w(2, 1) - 0.1, sale: 0.2, x: SX, y: -330, texto: 'ES UNA LEY', size: 46, col: AM, peso: 800, pop: true, caja: [-150, -26, 300, 52] });
E.golpe(w(1, 9), 0.05); E.destello(w(1, 9), 0.1);
// «La ley de Parkinson: el trabajo se estira hasta ocupar todo el tiempo que le das»
E.obj('rotPark', 'rotulo', { t0: w(2, 1) - 0.1, t1: w(3, 0), sale: 0.25, x: SX, y: -150, texto: 'LEY DE PARKINSON', size: 44, col: AM, peso: 800, pop: true, caja: [-215, -26, 430, 52] });
E.obj('chPark', 'chispas', { t0: w(2, 3), t1: w(2, 3) + 0.8, x: SX, y: -150, r0: 150, r1: 260, inspeccion: false });
E.obj('tarea0', 'tarea', { t0: w(2, 5) - 0.1, t1: w(3, 0), sale: 0.25, x: dx(0) - 44, y: -300, pop: true,
  ancho: [[0, 120], [w(2, 7), 120], [w(2, 12) + 0.3, 488, 'inout']], barrido: [w(2, 12) + 0.35], caja: [0, -32, 488, 64] });
E.sfx(w(2, 7), 'fill');
E.obj('ch2', 'chispas', { t0: w(2, 12) + 0.3, t1: w(2, 12) + 1.1, x: dx(4), y: -300, r0: 60, r1: 150, inspeccion: false });
// «Tres trucos para que no se estire»
[0, 1, 2].forEach(i => { const a = w(3, 0) + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 50 + i * 120, y: -330, r: 38, n: '?', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 0.4]], caja: [-38, -38, 76, 76] }); });
E.destello(wf(3, -1), 0.12);

// ---------- 1 · quítale días ----------
// 4: El(0) primero(1) quítale(2) días(3)
// 5: Si(0) crees(1) que(2) necesitas(3) cinco(4) ponte(5) tres(6)
// 6: Al(0) principio(1) parece(2) imposible(3) Luego(4) descubres(5) que(6) te(7) sobraban(8) dos(9) días(10)
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'sem1' });
E.figura('yo1', { t0: N[0].S - 0.1, t1: fin(1), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(4, 2), 'senalar'], [w(5, 1), 'pensar'], [w(5, 5), 'senalar'], [w(6, 0), 'manos_cabeza'], [w(6, 4), 'coger'], [w(6, 8), 'celebrar']],
  sonrisa: [[0, 0.4], [w(4, 2), 0.8], [w(6, 0), -1.3], [w(6, 4), 0.4], [w(6, 8), 1.6]] });
E.obj('sem1', 'semana', { t0: N[0].S - 0.1, t1: fin(1), x: SX, y: SY, pop: true, llena: [[0, 0], [w(6, 4), 0], [w(6, 8) + 0.3, 3, 'out']],
  tach: { 3: [[w(4, 2), 0], [w(4, 3) + 0.2, 1]], 4: [[w(4, 2) + 0.2, 0], [w(4, 3) + 0.4, 1]] }, barrido: [w(6, 8) + 0.35], caja: [-244, -44, 488, 88] });
E.sfx(w(4, 2), 'thud'); E.sfx(w(4, 3), 'thud'); E.sfx(w(6, 4), 'fill');
E.obj('cnt1', 'contador', { t0: w(5, 3), t1: fin(1), x: SX, y: -170, size: 110, suf: ' DÍAS', miles: false, pop: true, sobrevive: true,
  v: [[w(5, 4), 5], [w(5, 6) + 0.4, 3, 'out']], barrido: [w(5, 6) + 0.45], caja: [-200, -60, 400, 120] });
E.obj('chC1', 'chispas', { t0: w(5, 6) + 0.4, t1: w(5, 6) + 1.2, x: SX, y: -170, r0: 100, r1: 200, inspeccion: false });
E.golpe(w(5, 6) + 0.4, 0.04);
// «parece imposible»: el trabajo de cinco días apretado en tres
E.obj('tarea1', 'tarea', { t0: w(5, 6), t1: w(6, 5), sale: 0.25, x: dx(0) - 44, y: -320, pop: true,
  ancho: [[0, 488], [w(6, 0), 488], [w(6, 3), 288, 'inout']], caja: [0, -32, 488, 64] });
E.temblor(w(6, 3), 12, 0.4);
E.obj('rotSobra', 'rotulo', { t0: w(6, 7), t1: fin(1), x: SX, y: -320, texto: 'TE SOBRABAN DOS', size: 38, col: AM, peso: 800, pop: true, caja: [-200, -22, 400, 44] });
E.obj('ch1', 'chispas', { t0: w(6, 8) + 0.3, t1: w(6, 8) + 1.1, x: dx(1), y: SY, r0: 90, r1: 190, inspeccion: false });

// ---------- 2 · que alguien te esté esperando ----------
// 7: El(0) segundo(1) que(2) alguien(3) te(4) esté(5) esperando(6)
// 8: Dile(0) a(1) tu(2) jefe(3) que(4) el(5) miércoles(6) lo(7) tiene(8)
// 9: Un(0) plazo(1) que(2) solo(3) conoces(4) tú(5) se(6) mueve(7) cada(8) mañana(9) Si(10) alguien(11) te(12) espera(13) no(14)
E.numero(2, N[1].T, N[1].S, { desde: 'cnt1', hacia: 'sem2' });
const S2 = 80, ex = i => S2 + (i - 2) * 100;
E.figura('yo2', { t0: N[1].S - 0.1, t1: fin(2), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(7, 2), 'pensar'], [w(8, 0), 'senalar'], [w(9, 0), 'pensar'], [w(9, 6), 'encoger'], [w(9, 10), 'senalar'], [w(9, 14), 'celebrar']],
  sonrisa: [[0, 0.3], [w(8, 0), 0.9], [w(9, 6), -0.5], [w(9, 10), 0.6], [w(9, 14), 1.5]] });
E.figura('jefe', { t0: w(7, 3) - 0.1, t1: fin(2), x: 410, talla: 400, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(8, 6), 'senalar'], [w(9, 0), 'de_pie'], [w(9, 11), 'senalar']], sonrisa: [[0, 0.6], [w(9, 11), 1]] });
E.obj('sem2', 'semana', { t0: N[1].S - 0.1, t1: fin(2), x: S2, y: SY, pop: true,
  hoy: [[0, -1], [w(8, 5), -1], [w(8, 6) + 0.2, 2]], llena: [[0, 0], [w(9, 13), 0], [w(9, 14) + 0.5, 3, 'out']], barrido: [w(9, 14) + 0.55], caja: [-244, -44, 488, 88] });
E.obj('rotMie', 'rotulo', { t0: w(8, 6), t1: w(9, 0), sale: 0.2, x: S2, y: -160, texto: 'EL MIÉRCOLES', size: 40, col: AM, peso: 800, pop: true, caja: [-150, -24, 300, 48] });
E.golpe(w(8, 6) + 0.1, 0.04);
const BX = [[0, ex(2)], [w(9, 6), ex(2)], [w(9, 6) + 0.35, ex(3), 'inout'], [w(9, 9), ex(3)], [w(9, 9) + 0.35, ex(4), 'inout'], [w(9, 13), ex(4)], [w(9, 13) + 0.35, ex(2), 'inout']];
E.obj('pin', 'bandera', { t0: w(8, 6), t1: fin(2), x: BX, y: -318, pop: true, sobrevive: true, on: [[0, 1], [w(9, 1), 1], [w(9, 2), 0.2], [w(9, 13), 0.2], [w(9, 13) + 0.35, 1]], caja: [-10, -74, 60, 74] });
E.obj('rotSolo', 'rotulo', { t0: w(9, 1), t1: w(9, 11), sale: 0.2, x: S2, y: -160, texto: 'SOLO TÚ', size: 40, col: GRIS, peso: 800, pop: true, caja: [-100, -24, 200, 48] });
[w(9, 6), w(9, 9)].forEach(a => E.sfx(a, 'whoosh'));
E.obj('pulsoP', 'pulso', { t0: w(9, 13) + 0.35, t1: w(9, 13) + 1.0, x: ex(2), y: -360, r0: 30, r1: 120, inspeccion: false });
E.sfx(w(9, 13) + 0.35, 'thud'); E.golpe(w(9, 14), 0.05);
E.sfx(w(9, 14), 'fill');

// ---------- 3 · trabaja con alarma ----------
// 10: El(0) tercero(1) trabaja(2) con(3) alarma(4)
// 11: Pon(0) una(1) alarma(2) de(3) una(4) hora(5) y(6) deja(7) el(8) móvil(9) en(10) otra(11) habitación(12)
// 12: Cuando(0) suena(1) la(2) alarma(3) paras(4) aunque(5) estés(6) a(7) medias(8) Al(9) día(10) siguiente(11) sabes(12) exactamente(13) por(14) dónde(15) seguir(16)
E.numero(3, N[2].T, N[2].S, { desde: 'pin', hacia: 'alarma' });
E.figura('yo3', { t0: N[2].S - 0.1, t1: TC, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(10, 2), 'coger'], [w(11, 0), 'senalar'], [w(11, 7), 'ofrecer'], [w(11, 12), 'de_pie'], [w(12, 0), 'coger'], [w(12, 4), 'apartarse'], [w(12, 9), 'pensar'], [w(12, 12), 'senalar'], [wf(12, -1), 'celebrar']],
  sonrisa: [[0, 0.4], [w(11, 0), 0.8], [w(12, 1), -0.3], [w(12, 9), 0.5], [wf(12, -1), 1.5]] });
E.obj('alarma', 'temporizador', { t0: N[2].S - 0.1, t1: TC, x: 170, y: -390, r: 95, texto: '1', sub: 'HORA', pop: true,
  p: [[w(11, 5), 0], [w(12, 1), 1, 'lin']], s: [[w(12, 1), 1], [w(12, 1) + 0.1, 1.1], [w(12, 1) + 0.2, 0.95], [w(12, 1) + 0.3, 1.06], [w(12, 1) + 0.45, 1]], caja: [-115, -115, 230, 230] });
E.sfx(w(11, 5), 'fill');
[0, 0.25, 0.5].forEach((d, i) => E.obj('ring' + i, 'pulso', { t0: w(12, 1) + d, t1: w(12, 1) + d + 0.6, x: 170, y: -390, r0: 110, r1: 210, inspeccion: false }));
E.temblor(w(12, 1), 12, 0.4);
// «deja el móvil en otra habitación»: el móvil cruza hasta la puerta y la puerta se cierra
E.obj('movil3', 'telefono', { t0: w(11, 7) - 0.1, t1: w(11, 12) - 0.1, sale: 0.25, w: 90, h: 160, pop: true,
  x: [[0, -150], [w(11, 9), -150], [w(11, 12), 270, 'inout']], y: [[0, -290], [w(11, 9), -290], [w(11, 9) + 0.4, -110, 'out']], caja: [-45, -80, 90, 160] });
E.sfx(w(11, 9), 'whoosh');
E.obj('puerta3', 'puerta', { t0: w(11, 7) - 0.1, t1: w(12, 0), sale: 0.25, x: 400, w: 140, h: 320, pop: true, refl: true,
  p: [[w(11, 8), 0], [w(11, 9), 0.7, 'out'], [w(11, 12) + 0.1, 0.7], [w(11, 12) + 0.4, 0, 'in']], caja: [-70, -320, 140, 320] });
E.sfx(w(11, 12) + 0.4, 'thud');
// «paras, aunque estés a medias… al día siguiente sabes por dónde seguir»
E.obj('tareaB', 'barra', { t0: w(12, 0), t1: TC, x: 150, y: -140, w: 440, h: 56, pop: true, marca: 0.5, rotMarca: 'SEGUIR',
  f: [[w(12, 0), 0.2], [w(12, 4), 0.5, 'out'], [w(12, 12), 0.5], [wf(12, -1), 1, 'inout']], barrido: [w(12, 13), wf(12, -1) + 0.05], caja: [-220, -106, 440, 134] });
E.sfx(w(12, 0), 'fill'); E.sfx(w(12, 12), 'fill');
E.obj('rotMedias', 'rotulo', { t0: w(12, 6), t1: w(12, 11), sale: 0.2, x: 150, y: -40, texto: 'A MEDIAS', size: 34, col: GRIS, peso: 800, pop: true, caja: [-90, -20, 180, 40] });
E.obj('chB', 'chispas', { t0: wf(12, -1), t1: wf(12, -1) + 0.8, x: 360, y: -140, r0: 50, r1: 140, inspeccion: false });
E.golpe(wf(12, -1), 0.04);

// ---------- cierre: resumen, duerme y envío ----------
// 13: Y(0) la(1) noche(2) antes(3) de(4) la(5) entrega(6) por(7) primera(8) vez(9) duermes(10)
// 14: Mándaselo(0) a(1) ese(2) compañero(3) que(4) siempre(5) lo(6) tiene(7) casi(8)
const TZ = w(13, 7) - 0.05;
E.obj('rayosC', 'rayos', { t0: TC, t1: TZ, capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(13, 3), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: TZ, capa: 'pantalla', x: 540, y: 960, items: ['Quita días', 'Que te esperen', 'Con alarma'], gap: 270,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [w(13, 5)], caja: [-400, -60, 800, 200] });
E.figura('yoZ', { t0: TZ, t1: w(14, 0), sale: 0.2, x: -120, talla: TALLA, cara: true, poses: [[0, 'triste']], sonrisa: 1.2 });
E.obj('lunaZ', 'luna', { t0: TZ, t1: w(14, 0), sale: 0.2, x: 330, y: -400, r: 70, pop: true, caja: [-70, -70, 140, 140] });
[0, 1, 2].forEach(i => { const a = TZ + 0.2 + i * 0.3;
  E.obj('z' + i, 'rotulo', { t0: a, t1: w(14, 0), sale: 0.2, texto: 'Z', size: 34 + i * 12, col: AM, peso: 800, pop: true,
    x: [[a, 40 + i * 65], [w(14, 0), 50 + i * 65]], y: [[a, -395 - i * 40], [w(14, 0), -405 - i * 40]], caja: [-20, -24, 40, 48] }); });
E.obj('confC', 'confeti', { t0: w(13, 10), t1: w(13, 10) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(w(13, 10), 0.18); E.golpe(w(13, 10), 0.04);
E.figura('yoF', { t0: w(14, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(14, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(14, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(14, 8)], vuelo: [[wf(14, -1), 0], [wf(14, -1) + 0.5, 1, 'in']] });
