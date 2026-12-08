// L63 · La regla de los dos minutos (estilo B; reglas 15, 20, 21, 24), escena rehecha a mano el 08-12-2026.
// Idea visual: un correo grande que lleva una semana en la lista; cada vez que se abre la lista se lee, se piensa y se
// deja, y el contador de minutos gastados rueda hasta pasar de 2. La regla: un temporizador de 2 minutos que se completa.
// Punto 1: tres tareas cortas en la lista que se marcan y salen volando. Punto 2: el bloque largo se coloca en un día
// del calendario; el que no tiene fecha se queda criando telarañas. Punto 3: la carpeta pasa al compañero gris con todo
// lo que necesita (casillas que se llenan).
// Regla 20: «Luego lo hago.» es lo que dice el muñeco al dejar el correo; la voz solo narra.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
const Dd = E.dib;
E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.15 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(4, 0), gap: 70, y: 360 } });

const N = [5, 7, 9].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(11, 0) - 0.1;   // resumen
const AM = '#e6ce46', GRIS = '#9a9c9b', ROJO = '#e4574f';
const YX = -370, TALLA = 430;

// sobre de correo: on 0..1 gris→amarillo; abre 0..1 levanta la solapa
E.tipo('sobre', (c, o, t) => {
  const W = o.w || 240, H = o.h || 160, on = E.clamp(E.kf(o.on, t, 1)), ab = E.clamp(E.kf(o.abre, t, 0));
  const g = c.createLinearGradient(0, -H / 2, 0, H / 2); g.addColorStop(0, Dd.mix('#4a4f4d', Dd.C.amL, on)); g.addColorStop(1, Dd.mix('#33373a', Dd.C.amD, on)); c.fillStyle = g;
  c.beginPath(); c.roundRect(-W / 2, -H / 2, W, H, 12); c.fill();
  Dd.lineaObj(c, 5, Dd.mix('#26302b', '#8a7420', on)); c.beginPath(); c.moveTo(-W / 2 + 10, H / 2 - 10); c.lineTo(-W * 0.1, 0); c.moveTo(W / 2 - 10, H / 2 - 10); c.lineTo(W * 0.1, 0); c.stroke();
  const fy = -H / 2 + (H * 0.55) * (1 - 2 * ab);
  c.fillStyle = Dd.mix('#3e4342', '#d8b733', on); c.beginPath(); c.moveTo(-W / 2, -H / 2); c.lineTo(W / 2, -H / 2); c.lineTo(0, fy); c.closePath(); c.fill();
  c.stroke();
});
// lista de tareas con título; items [texto|''], vis: filas visibles, hl: fila encendida, tach[i]: marca, fuera[i]: sale volando
E.tipo('listaT', (c, o, t) => {
  const W = o.w || 440, rh = o.rh || 66, it = o.items, n = it.length, vis = E.kf(o.vis, t, n), hl = E.kf(o.hl, t, -1);
  const H = 70 + n * rh + 20;
  c.fillStyle = '#0e1311'; Dd.lineaObj(c, 4, '#56605a'); c.beginPath(); c.roundRect(-W / 2, -H, W, H, 20); c.fill(); c.stroke();
  Dd.texto(c, o.titulo || 'TU LISTA', -W / 2 + 28, -H + 40, 26, GRIS, 700, 'left', false, 'middle', 4);
  for (let i = 0; i < n; i++) {
    const v = E.clamp(vis - i); if (v <= 0) continue;
    const fu = E.clamp(E.kf((o.fuera || [])[i], t, 0)), tc = E.clamp(E.kf((o.tach || [])[i], t, 0)), k = E.clamp(1 - Math.abs(hl - i));
    const y = -H + 70 + i * rh + rh / 2;
    c.save(); c.globalAlpha *= v * (1 - fu); c.translate(fu * 260, -fu * 40);
    Dd.lineaObj(c, 4, Dd.mix('#56605a', AM, Math.max(k, tc))); c.beginPath(); c.roundRect(-W / 2 + 28, y - 18, 36, 36, 8); c.stroke();
    Dd.check(c, -W / 2 + 46, y, 26, tc, AM, 5);
    if (it[i]) Dd.texto(c, it[i], -W / 2 + 84, y + 1, 30, Dd.mix('#8d9692', '#f3ecd2', Math.max(k, tc * 0.6)), 700, 'left', false, 'middle', 2);
    else { Dd.lineaObj(c, 8, '#26302b'); c.beginPath(); c.moveTo(-W / 2 + 84, y); c.lineTo(W / 2 - 40 - (i % 2) * 60, y); c.stroke(); }
    if (tc > 0 && it[i]) { c.font = `700 30px Inter`; c.letterSpacing = '2px'; const tw = c.measureText(it[i]).width; c.letterSpacing = '0px'; Dd.lineaObj(c, 4, AM); c.beginPath(); c.moveTo(-W / 2 + 80, y); c.lineTo(-W / 2 + 84 + (tw + 6) * tc, y); c.stroke(); }
    c.restore();
  }
});

E.camara([
  [0, [0, -380, 1.04]], [w(0, 5), [-5, -385, 1.06]], [w(0, 10), [-15, -390, 1.07]], [w(1, 0), [0, -380, 1.03]], [w(1, 10), [-10, -385, 1.05]],
  [w(2, 0), [0, -380, 1.02]], [w(2, 6), [10, -390, 1.06]], [w(3, 0), [0, -380, 1.03]], [w(3, 12), [10, -385, 1.05]],
  [w(4, 0), [0, -385, 1.04]], [N[0].T, [5, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(6, 0), [10, -385, 1.04]], [w(6, 10), [-10, -385, 1.06]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(8, 0), [-10, -385, 1.04]], [w(8, 7), [10, -385, 1.06]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(10, 0), [-10, -385, 1.04]], [w(10, 6), [10, -385, 1.06]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// ---------- gancho ----------
// 0: Contestar(0) ese(1) correo(2) te(3) lleva(4) dos(5) minutos(6) Lleva(7) una(8) semana(9) en(10) tu(11) lista(12)
// 1: Y(0) cada(1) vez(2) que(3) abres(4) la(5) lista(6) lo(7) vuelves(8) a(9) leer(10) lo(11) vuelves(12) a(13) pensar(14) y(15) lo(16) vuelves(17) a(18) dejar(19)
// 2: Ya(0) has(1) gastado(2) más(3) de(4) dos(5) minutos(6) en(7) no(8) hacerlo(9)
// 3: David(0) Allen(1) tiene(2) una(3) regla(4) para(5) eso(6) si(7) algo(8) se(9) hace(10) en(11) menos(12) de(13) dos(14) minutos(15) se(16) hace(17) en(18) el(19) momento(20)
// 4: Tres(0) maneras(1) de(2) vaciar(3) esa(4) lista(5)
E.figura('yo', { t0: 0, t1: N[0].T, sale: 0.25, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'senalar'], [w(0, 7), 'pensar'], [w(0, 10), 'senalar'],
    [w(1, 4), 'coger'], [w(1, 8), 'senalar'], [w(1, 12), 'pensar'], [w(1, 17), 'apartarse'],
    [w(2, 0), 'encoger'], [w(2, 6), 'manos_cabeza'],
    [w(3, 0), 'senalar'], [w(3, 7), 'pensar'], [w(3, 16), 'celebrar'],
    [w(4, 0), 'pensar'], [w(4, 2), 'senalar']],
  sonrisa: [[0, 0.6], [w(0, 7), 0], [w(1, 4), 0.2], [w(1, 17), 0.8], [w(2, 0), -0.4], [w(2, 6), -1.4], [w(3, 0), 0.4], [w(3, 16), 1.5], [w(4, 0), 0.6]] });
// «Contestar ese correo te lleva dos minutos»
E.obj('sobre0', 'sobre', { t0: 0, t1: w(0, 10) + 0.15, sale: 0.15, x: 120, y: -250, w: 280, h: 180, pop: true,
  on: [[0, 1], [w(0, 7), 1], [w(0, 9), 0.5]], s: [[0, 1], [w(0, 10), 1], [w(0, 10) + 0.3, 0.5, 'in']],
  x: [[0, 120], [w(0, 10), 120], [w(0, 10) + 0.3, 140, 'in']], caja: [-140, -90, 280, 180] });
E.obj('reloj0', 'temporizador', { t0: w(0, 5) - 0.1, t1: w(0, 10), sale: 0.15, x: 380, y: -260, r: 66, texto: '2', sub: 'MIN', pop: true,
  p: [[w(0, 5), 0], [w(0, 6) + 0.4, 1, 'out']], caja: [-86, -86, 172, 172] });
E.golpe(w(0, 6), 0.04);
// «Lleva una semana en tu lista»: los días de la semana se encienden uno tras otro
E.obj('semana0', 'dias', { t0: w(0, 7) - 0.1, t1: w(1, 4), sale: 0.25, x: 120, y: -470, letras: ['L', 'M', 'X', 'J', 'V', 'S', 'D'], gap: 64, pop: true,
  luz: [[w(0, 8), -1], [w(0, 9) + 0.6, 6, 'lin']], caja: [-225, -32, 450, 64] });
// la lista: el correo arriba; se abre, se lee, se piensa y se deja
const LX = 150, LY = 30;
E.obj('lista0', 'listaT', { t0: w(0, 10) + 0.35, t1: w(3, 0), sale: 0.25, x: LX, y: LY - 40, w: 440, items: ['EL CORREO', '', '', ''], pop: true,
  vis: [[w(0, 10) + 0.35, 0], [w(0, 12) + 0.4, 4, 'out']],
  hl: [[0, -1], [w(1, 6), -1], [w(1, 6) + 0.1, 0], [w(1, 17), 0], [w(1, 19), -1]], caja: [-220, -354, 440, 354] });
E.sfx(w(0, 10), 'fill');
[w(1, 10), w(1, 14), w(1, 19)].forEach(a => { E.obj('pulsoL' + a.toFixed(2), 'pulso', { t0: a, t1: a + 0.6, x: LX - 100, y: LY - 40 - 354 + 70 + 33, r0: 30, r1: 110, inspeccion: false }); E.sfx(a, 'pop'); });
E.obj('boca', 'bocadillo', { t0: w(1, 17), t1: w(2, 4), sale: 0.2, x: -200, y: -480, w: 260, h: 76, texto: 'Luego lo hago.', size: 30, pop: true,
  on: [[w(1, 17), 0], [w(1, 17) + 0.3, 1]], caja: [-130, -38, 260, 102] });
// contador de minutos gastados en no hacerlo: rueda en cada lectura y pasa de 2
E.obj('gastados', 'contador', { t0: w(1, 8), t1: w(3, 0), sale: 0.25, x: 380, y: -470, size: 64, suf: ' MIN', miles: false, pop: true, col: 'txt',
  v: [[w(1, 10), 0], [w(1, 10) + 0.4, 1, 'out'], [w(1, 14), 1], [w(1, 14) + 0.4, 2, 'out'], [w(1, 19), 2], [w(1, 19) + 0.4, 3, 'out']],
  caja: [-120, -38, 240, 76] });
E.obj('rotMas', 'rotulo', { t0: w(2, 3) - 0.05, t1: w(3, 0), sale: 0.25, x: 380, y: -402, texto: 'MÁS DE 2', size: 32, col: ROJO, peso: 700, pop: true, caja: [-80, -20, 160, 40] });
E.temblor(w(2, 9), 12, 0.4); E.golpe(w(2, 6), 0.04);
// «David Allen tiene una regla»: el temporizador de 2 minutos se completa
E.obj('rotAllen', 'rotulo', { t0: w(3, 0) - 0.05, t1: N[0].T, sale: 0.25, x: 130, y: -480, texto: 'DAVID ALLEN', size: 44, col: AM, peso: 700, pop: true, caja: [-150, -26, 300, 52] });
E.obj('chAllen', 'chispas', { t0: w(3, 1), t1: w(3, 1) + 0.8, x: 130, y: -480, r0: 120, r1: 220, inspeccion: false });
E.golpe(w(3, 1), 0.04);
E.obj('regla', 'temporizador', { t0: w(3, 3) - 0.1, t1: w(4, 0), sale: 0.25, x: 150, y: -230, r: 120, texto: '2', sub: 'MIN', pop: true,
  p: [[w(3, 7), 0], [w(3, 15) + 0.2, 1, 'lin']], hecho: [[w(3, 17), 0], [w(3, 20), 0.995]], barrido: [w(3, 20)], caja: [-140, -140, 280, 280] });
E.sfx(w(3, 7), 'fill');
E.obj('chRegla', 'chispas', { t0: w(3, 20), t1: w(3, 20) + 0.8, x: 150, y: -230, r0: 140, r1: 240, inspeccion: false });
E.destello(w(3, 20), 0.1);
// «Tres maneras de vaciar esa lista»
[0, 1, 2].forEach(i => { const a = w(4, 0) + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 30 + i * 120, y: -350, r: 38, n: '✓', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(4, -1), 1], [wf(4, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(4, -1), 1], [wf(4, -1) + 0.3, 0.4]], caja: [-38, -38, 76, 76] }); });
E.destello(wf(4, -1), 0.12);

// ---------- 1 · lo corto, al momento ----------
// 5: La(0) primera(1) lo(2) corto(3) al(4) momento(5)
// 6: Contestar(0) ese(1) mensaje(2) pedir(3) cita(4) en(5) el(6) médico(7) pagar(8) ese(9) recibo(10) Lo(11) haces(12) y(13) desaparece(14)
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'lista1' });
E.figura('yo1', { t0: N[0].S - 0.1, t1: fin(1), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(5, 3), 'senalar'], [w(6, 0), 'coger'], [w(6, 3), 'senalar'], [w(6, 8), 'coger'], [w(6, 12), 'senalar'], [w(6, 14), 'celebrar']],
  sonrisa: [[0, 0.4], [w(5, 3), 1], [w(6, 0), 0.8], [w(6, 14), 1.6]] });
const T1 = [w(6, 2), w(6, 7), w(6, 10)];
E.obj('lista1', 'listaT', { t0: N[0].S - 0.1, t1: fin(1), x: LX, y: -60, w: 460, items: ['MENSAJE', 'CITA EN EL MÉDICO', 'RECIBO'], rh: 72, pop: true,
  vis: [[0, 0], [w(5, 3), 0], [w(5, 5) + 0.3, 3, 'out']], hl: [[0, -1], [w(6, 0), -1], [w(6, 0) + 0.1, 0], [T1[0] + 0.3, 0], [T1[0] + 0.5, 1], [T1[1] + 0.3, 1], [T1[1] + 0.5, 2], [T1[2] + 0.3, 2], [T1[2] + 0.5, -1]],
  tach: T1.map(a => [[a, 0], [a + 0.4, 1, 'out']]), fuera: [0, 1, 2].map(i => [[w(6, 13) + i * 0.12, 0], [w(6, 14) + 0.2 + i * 0.12, 1, 'in']]),
  caja: [-230, -306, 460, 306] });
T1.forEach(a => E.sfx(a, 'pop'));
[0, 1, 2].forEach(i => E.sfx(w(6, 13) + i * 0.12, 'whoosh'));
E.obj('hecho1', 'relleno', { t0: w(6, 0) - 0.1, t1: fin(1), x: LX, y: -440, w: 400, h: 50, pop: true, rotulo: 'HECHO', sobrevive: true,
  f: [[w(6, 0), 0], [T1[0] + 0.4, 0.33, 'out'], [T1[1] + 0.4, 0.66, 'out'], [T1[2] + 0.4, 1, 'out']], barrido: [w(6, 14) + 0.3], caja: [-200, -59, 400, 84] });
E.sfx(w(6, 0), 'fill');
E.obj('ch1', 'chispas', { t0: w(6, 14) + 0.3, t1: w(6, 14) + 1.1, x: LX, y: -440, r0: 120, r1: 230, inspeccion: false });
E.golpe(w(6, 14) + 0.3, 0.04);

// ---------- 2 · lo largo, con día y hora ----------
// 7: La(0) segunda(1) lo(2) largo(3) con(4) día(5) y(6) hora(7)
// 8: Una(0) tarea(1) sin(2) fecha(3) se(4) queda(5) en(6) la(7) lista(8) para(9) siempre(10)
E.numero(2, N[1].T, N[1].S, { desde: 'hecho1', hacia: 'largo' });
E.figura('yo2', { t0: N[1].S - 0.1, t1: fin(2), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(7, 2), 'senalar'], [w(7, 4), 'coger'], [w(7, 7), 'celebrar'], [w(8, 0), 'senalar'], [w(8, 5), 'pensar'], [w(8, 9), 'triste']],
  sonrisa: [[0, 0.4], [w(7, 7), 1.4], [w(8, 0), 0.3], [w(8, 9), -1.2]] });
E.obj('cal2', 'dias', { t0: N[1].S, t1: fin(2), x: 150, y: -470, letras: ['L', 'M', 'X', 'J', 'V'], gap: 84, pop: true,
  luz: [[0, -1], [w(7, 4), -1], [w(7, 5) + 0.3, 3, 'out']], caja: [-200, -32, 400, 64] });
E.obj('largo', 'bloques', { t0: N[1].S - 0.1, t1: fin(2), n: 1, w: 300, h: 110, texto: 'LO LARGO', pop: true, sobrevive: true,
  x: [[0, 120], [w(7, 4), 120], [w(7, 6) + 0.2, 150 + 84 * 1.5, 'inout']], y: [[0, -230], [w(7, 4), -230], [w(7, 6) + 0.2, -320, 'inout']],
  s: [[0, 1], [w(7, 4), 1], [w(7, 6) + 0.2, 0.8, 'inout']], hechos: [[w(7, 6), 0], [w(7, 7) + 0.3, 1, 'out']], caja: [-150, -55, 300, 110] });
E.sfx(w(7, 6), 'fill');
E.obj('rotDia', 'rotulo', { t0: w(7, 5), t1: fin(2), x: 150, y: -405, texto: 'DÍA Y HORA', size: 28, col: AM, peso: 700, pop: true, caja: [-90, -16, 180, 32] });
E.obj('ch2', 'chispas', { t0: w(7, 7) + 0.3, t1: w(7, 7) + 1.1, x: 276, y: -340, r0: 80, r1: 160, inspeccion: false });
// «Una tarea sin fecha se queda en la lista para siempre»: un bloque gris que no se mueve y cría telarañas
E.obj('sinFecha', 'bloques', { t0: w(8, 0) - 0.1, t1: fin(2), x: 120, y: -110, n: 1, w: 300, h: 110, texto: 'SIN FECHA', pop: true, refl: true, caja: [-150, -55, 300, 110] });
E.obj('tela2', 'maraña', { t0: w(8, 5), t1: fin(2), x: 120, y: -205, r: 44, col: '#6d7270', p: [[w(8, 5), 0], [w(8, 10), 1, 'lin']], rot: [[w(8, 5), 0], [fin(2), 0.6, 'lin']], caja: [-60, -36, 120, 72] });
E.obj('siempre', 'relleno', { t0: w(8, 6), t1: fin(2), x: 390, y: -150, w: 200, h: 40, pop: true, rotulo: 'PARA SIEMPRE', f: [[w(8, 8), 0], [w(8, 10) + 0.3, 1, 'lin']], caja: [-100, -54, 200, 74] });
E.sfx(w(8, 8), 'fill');
E.temblor(w(8, 10), 10, 0.35);

// ---------- 3 · lo que no es tuyo, pásalo hoy ----------
// 9: La(0) tercera(1) lo(2) que(3) no(4) es(5) tuyo(6) pásalo(7) hoy(8)
// 10: Dáselo(0) a(1) quien(2) le(3) toque(4) con(5) todo(6) lo(7) que(8) necesite(9)
E.numero(3, N[2].T, N[2].S, { desde: 'largo', hacia: 'carpeta' });
E.figura('yo3', { t0: N[2].S - 0.1, t1: TC, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(9, 2), 'senalar'], [w(9, 4), 'encoger'], [w(9, 7), 'ofrecer'], [w(10, 0), 'ofrecer'], [w(10, 5), 'senalar'], [wf(10, -1), 'celebrar']],
  sonrisa: [[0, 0.4], [w(9, 4), 0], [w(9, 7), 1], [wf(10, -1), 1.5]] });
E.figura('comp', { t0: w(9, 6) - 0.1, t1: TC, x: 400, talla: 390, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(9, 8), 'ofrecer'], [w(10, 4), 'coger'], [wf(10, -1), 'celebrar']], sonrisa: [[0, 0.4], [wf(10, -1), 1.4]] });
const PX0 = -110, PX1 = 160;
E.obj('carpeta', 'bloques', { t0: N[2].S - 0.1, t1: TC, n: 1, w: 190, h: 120, texto: '', pop: true,
  x: [[0, PX0], [w(9, 7), PX0], [w(9, 8) + 0.3, PX1, 'inout']], y: [[0, -270], [w(9, 7), -270], [w(9, 7) + 0.3, -330, 'out'], [w(9, 8) + 0.3, -200, 'in']],
  hechos: [[wf(10, -1), 0], [wf(10, -1) + 0.4, 1, 'out']], caja: [-95, -60, 190, 120] });
E.obj('rotTuyo', 'rotulo', { t0: w(9, 4), t1: w(9, 8) - 0.1, sale: 0.1, x: 60, y: -470, texto: 'NO ES TUYO', size: 40, col: GRIS, peso: 700, pop: true, caja: [-120, -24, 240, 48] });
E.obj('rotHoy', 'rotulo', { t0: w(9, 8), t1: w(10, 3), sale: 0.2, x: 60, y: -470, texto: 'HOY', size: 50, col: AM, peso: 800, pop: true, caja: [-60, -28, 120, 56] });
E.sfx(w(9, 7), 'whoosh'); E.golpe(w(9, 8) + 0.3, 0.04);
// «con todo lo que necesite»: las casillas de la carpeta se llenan
E.obj('todo', 'lista', { t0: w(10, 4), t1: TC, x: 60, y: -450, n: 3, w: 300, gap: 56, pop: true, p: [[w(10, 6), 0], [wf(10, -1), 3, 'lin']], brillo: [[w(10, 6), 0], [wf(10, -1), 3, 'lin']], caja: [-150, -78, 300, 156] });
E.sfx(w(10, 6), 'fill');
E.obj('ch3', 'chispas', { t0: wf(10, -1) + 0.3, t1: wf(10, -1) + 1.1, x: PX1, y: -200, r0: 90, r1: 180, inspeccion: false });
E.destello(wf(10, -1) + 0.3, 0.1);

// ---------- cierre: resumen y envío ----------
// 11: Una(0) lista(1) corta(2) no(3) es(4) de(5) quien(6) trabaja(7) menos(8) es(9) de(10) quien(11) no(12) deja(13) nada(14) a(15) medias(16)
// 12: Mándaselo(0) a(1) ese(2) amigo(3) que(4) tiene(5) cuarenta(6) mensajes(7) sin(8) contestar(9)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(12, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(11, 9), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(12, 0), capa: 'pantalla', x: 540, y: 960, items: ['Al momento', 'Día y hora', 'Pásalo hoy'], gap: 270,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [w(11, 13)], caja: [-400, -60, 800, 200] });
E.obj('confC', 'confeti', { t0: wf(11, -1), t1: wf(11, -1) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(wf(11, -1), 0.22); E.golpe(wf(11, -1), 0.04);
E.figura('yoF', { t0: w(12, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(12, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(12, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(12, 9)], vuelo: [[wf(12, -1), 0], [wf(12, -1) + 0.5, 1, 'in']] });
