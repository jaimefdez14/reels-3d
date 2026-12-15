// L59 · El método Ivy Lee (estilo B; reglas 15, 20, 21, 24), escena hecha a mano el 15-12-2026.
// Idea visual: el móvil se llena de avisos de correo mientras el reloj llega a las doce y la barra de «lo importante» sigue
// vacía. El año rueda hasta 1918 y el contador hasta 25.000 dólares. Un pósit amarillo hace todo el método: punto 1, se
// escriben seis líneas (siete y veinte, tachados); punto 2, la línea marcada sube arriba; punto 3, se marcan de una en una,
// el móvil queda tachado y las dos que faltan vuelan al pósit de mañana. Cierre: resumen y envío.
// Regla 20: «Ahora me pongo.» va en bocadillo del muñeco durante el gancho; la voz solo narra.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
const AM = '#e6ce46', GRIS = '#9a9c9b', ROJO = '#e4574f', OSC = '#3b3214';
const YX = -370, TALLA = 430;
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

// ---------- objetos propios ----------
// reloj de agujas: h = hora (float); am 0..1 colorea la esfera de amarillo
E.tipo('reloj', (c, o, t) => {
  const r = o.r || 90, h = E.kf(o.h, t, 9), a = cl(E.kf(o.am, t, 0));
  c.fillStyle = mix(C.relleno, '#3a3216', a); c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();
  lineaObj(c, 6, mix(C.linea, AM, a)); c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke();
  for (let i = 0; i < 12; i++) { const an = i / 12 * 2 * Math.PI; lineaObj(c, 4, '#8d9692'); c.beginPath(); c.moveTo(Math.cos(an) * r * 0.84, Math.sin(an) * r * 0.84); c.lineTo(Math.cos(an) * r * 0.97, Math.sin(an) * r * 0.97); c.stroke(); }
  const ah = -Math.PI / 2 + (h % 12) / 12 * 2 * Math.PI, am = -Math.PI / 2 + (h % 1) * 2 * Math.PI;
  lineaObj(c, 9, C.txt); c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(ah) * r * 0.5, Math.sin(ah) * r * 0.5); c.stroke();
  lineaObj(c, 6, mix(C.txt, AM, a)); c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(am) * r * 0.78, Math.sin(am) * r * 0.78); c.stroke();
  c.fillStyle = C.txt; c.beginPath(); c.arc(0, 0, 9, 0, 7); c.fill();
});
// pósit amarillo con n líneas: p líneas escritas; de = línea marcada (la que da pereza) y sube 0..1 la lleva arriba;
// marco 0..1 enmarca la primera; k casillas marcadas; quita 0..m hace volar las m últimas; titulo arriba
E.tipo('posit', (c, o, t) => {
  const n = o.n || 6, W = o.w || 300, H = o.h || 340, p = E.kf(o.p, t, 0), s = EASE.inout(cl(E.kf(o.sube, t, 0))), k = E.kf(o.k, t, 0),
    mq = E.kf(o.quita, t, 0), mk = cl(E.kf(o.marco, t, 0)), de = o.de == null ? -1 : o.de;
  c.fillStyle = 'rgba(0,0,0,0.35)'; c.beginPath(); c.roundRect(-W / 2 + 8, -H / 2 + 10, W, H, 6); c.fill();
  const g = c.createLinearGradient(0, -H / 2, 0, H / 2); g.addColorStop(0, C.amL); g.addColorStop(1, C.amD); c.fillStyle = g;
  c.beginPath(); c.moveTo(-W / 2, -H / 2); c.lineTo(W / 2, -H / 2); c.lineTo(W / 2, H / 2 - 34); c.lineTo(W / 2 - 34, H / 2); c.lineTo(-W / 2, H / 2); c.closePath(); c.fill();
  c.fillStyle = 'rgba(120,95,20,0.5)'; c.beginPath(); c.moveTo(W / 2, H / 2 - 34); c.lineTo(W / 2 - 34, H / 2 - 34); c.lineTo(W / 2 - 34, H / 2); c.closePath(); c.fill();
  let y0 = -H / 2 + 46; if (o.titulo) { texto(c, o.titulo, 0, -H / 2 + 34, 26, OSC, 700); y0 += 34; }
  const gap = (H / 2 - 30 - y0) / (n - 1 || 1);
  for (let i = 0; i < n; i++) {
    const kk = cl(p - i); if (kk <= 0) continue;
    let pos = i; if (de >= 0) { if (i === de) pos = de + (0 - de) * s; else if (i < de) pos = i + s; }
    const fu = cl(mq - (n - 1 - i)); const y = y0 + pos * gap;
    c.save(); c.globalAlpha *= 1 - fu; c.translate(fu * 120, -fu * 40);
    const x0 = -W / 2 + 30, bx = x0 + 52, bw = (W - 110) * (i % 3 === 1 ? 0.75 : i % 3 === 2 ? 0.88 : 1) * kk;
    lineaObj(c, 4, OSC); c.beginPath(); c.roundRect(x0, y - 15, 30, 30, 6); c.stroke();
    check(c, x0 + 15, y, 24, cl(k - i), OSC, 5);
    lineaObj(c, i === de ? 9 : 6, cl(k - i) > 0.9 ? 'rgba(59,50,20,0.4)' : OSC); c.beginPath(); c.moveTo(bx, y); c.lineTo(bx + bw, y); c.stroke();
    if (i === de && kk > 0.9) { c.fillStyle = ROJO; c.beginPath(); c.arc(W / 2 - 26, y, 9, 0, 7); c.fill(); }
    c.restore();
  }
  if (mk > 0) { lineaObj(c, 5, ROJO); c.beginPath(); c.roundRect(-W / 2 + 14, y0 - 26, (W - 28) * mk, 52, 12); c.stroke(); }
});
// aspa roja que se dibuja (p 0..1)
E.tipo('cruz', (c, o, t) => {
  const r = o.r || 90, p = cl(E.kf(o.p, t, 0)); lineaObj(c, 12, ROJO);
  const a = cl(p * 2), b = cl(p * 2 - 1);
  c.beginPath(); c.moveTo(-r, -r); c.lineTo(-r + 2 * r * a, -r + 2 * r * a); c.stroke();
  if (b > 0) { c.beginPath(); c.moveTo(r, -r); c.lineTo(r - 2 * r * b, -r + 2 * r * b); c.stroke(); }
});
// rótulo que se tacha con una línea roja (p 0..1)
E.tipo('tachon', (c, o, t) => {
  const s = o.size || 44, p = cl(E.kf(o.p, t, 0)); texto(c, o.texto, 0, 0, s, o.col || GRIS, 700, 'center', false, 'middle', 4);
  if (p > 0) { const hw = (o.ancho || 200) / 2; lineaObj(c, 8, ROJO); c.beginPath(); c.moveTo(-hw, 2); c.lineTo(-hw + 2 * hw * p, -2); c.stroke(); }
});

E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.2 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(3, 5), gap: 70, y: 360 } });

const N = [4, 6, 8].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(10, 0) - 0.1;
const PX = 40, PY = -250;   // pósit

E.camara([
  [0, [0, -380, 1.04]], [w(0, 5), [10, -390, 1.07]], [w(0, 8), [0, -385, 1.05]], [w(1, 0), [-5, -380, 1.03]], [w(1, 5), [5, -390, 1.06]],
  [w(2, 0), [0, -380, 1.03]], [w(2, 9), [-5, -390, 1.06]], [w(2, 16), [5, -385, 1.05]], [w(3, 0), [0, -385, 1.04]], [N[0].T, [5, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(5, 0), [10, -385, 1.04]], [w(5, 6), [-10, -385, 1.06]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(7, 0), [-10, -385, 1.04]], [w(7, 5), [10, -390, 1.07]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(9, 0), [-10, -385, 1.04]], [w(9, 9), [10, -390, 1.07]], [w(9, 13), [0, -385, 1.05]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// ---------- gancho ----------
// 0: Llegas(0) a(1) la(2) oficina(3) y(4) abres(5) el(6) correo(7) A(8) las(9) doce(10) lo(11) importante(12) sigue(13) sin(14) empezar(15)
// 1: Hace(0) un(1) siglo(2) a(3) un(4) empresario(5) del(6) acero(7) le(8) pasaba(9) exactamente(10) lo(11) mismo(12)
// 2: Un(0) asesor(1) llamado(2) Ivy(3) Lee(4) le(5) propuso(6) un(7) método(8) Según(9) se(10) cuenta(11) el(12) empresario(13) le(14) pagó(15) 25.000(16) dólares(17) por(18) esa(19) idea(20)
// 3: Es(0) el(1) método(2) Ivy(3) Lee(4) tres(5) pasos(6) que(7) caben(8) en(9) un(10) pósit(11)
E.figura('yo', { t0: 0, t1: N[0].T, sale: 0.25, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(0, 5), 'escribir'], [w(0, 8), 'pensar'], [w(0, 11), 'manos_cabeza'], [w(1, 0), 'encoger'], [w(1, 9), 'senalar'],
    [w(2, 0), 'ofrecer'], [w(2, 9), 'pensar'], [w(2, 15), 'celebrar'], [w(3, 0), 'senalar'], [w(3, 8), 'ofrecer']],
  sonrisa: [[0, 0.6], [w(0, 5), 0.2], [w(0, 11), -1.3], [w(1, 0), -0.4], [w(2, 0), 0.4], [w(2, 15), 1.4], [w(3, 0), 0.8]] });
E.obj('boca', 'bocadillo', { t0: w(0, 0) + 0.2, t1: w(0, 8), sale: 0.2, x: -125, y: -480, w: 260, h: 70, texto: 'Ahora me pongo.', size: 27, pop: true,
  on: [[w(0, 0) + 0.2, 0], [w(0, 0) + 0.5, 1]], caja: [-130, -35, 260, 96] });
E.obj('movil0', 'telefono', { t0: w(0, 5), t1: w(1, 0), sale: 0.2, x: 320, y: -350, w: 150, h: 260, pop: true,
  avisos: [[w(0, 6), 0], [w(0, 15), 38, 'lin']], vibra: [[w(0, 6), 0], [w(0, 6) + 0.1, 1], [w(0, 8), 1], [w(0, 8) + 0.2, 0]], caja: [-75, -130, 150, 260] });
E.sfx(w(0, 6), 'fill');
E.obj('reloj0', 'reloj', { t0: w(0, 8), t1: w(1, 0), sale: 0.2, x: 40, y: -370, r: 85, pop: true, h: [[w(0, 8), 9], [w(0, 10) + 0.3, 12, 'out']], caja: [-85, -85, 170, 170] });
E.sfx(w(0, 8), 'whoosh');
E.obj('imp0', 'barra', { t0: w(0, 11), t1: w(1, 0), sale: 0.2, x: 100, y: -140, w: 380, h: 44, pop: true, f: 0, caja: [-190, -22, 380, 44] });
E.obj('rotImp', 'rotulo', { t0: w(0, 11), t1: w(1, 0), sale: 0.2, x: 100, y: -195, texto: 'LO IMPORTANTE: 0 %', size: 28, col: ROJO, peso: 700, pop: true, caja: [-160, -17, 320, 34] });
E.temblor(w(0, 15), 8, 0.3); E.golpe(w(0, 15), 0.04);
// «Hace un siglo, a un empresario del acero…»
E.obj('anio1', 'contador', { t0: w(1, 0), t1: w(2, 3), sale: 0.2, x: 140, y: -420, size: 96, miles: false, pop: true, v: [[w(1, 0), 2026], [w(1, 2) + 0.5, 1918, 'out']], caja: [-140, -50, 280, 100] });
E.obj('acero1', 'rotulo', { t0: w(1, 5), t1: w(2, 3), sale: 0.2, x: 140, y: -320, texto: 'EMPRESARIO DEL ACERO', size: 30, col: GRIS, peso: 700, pop: true, caja: [-190, -18, 380, 36] });
E.obj('reloj1', 'reloj', { t0: w(1, 10), t1: w(2, 3), sale: 0.2, x: 140, y: -170, r: 70, pop: true, h: [[w(1, 10), 9], [w(1, 12) + 0.4, 12, 'out']], caja: [-70, -70, 140, 140] });
// «Un asesor llamado Ivy Lee… le pagó 25.000 dólares»
E.obj('ivy2', 'rotulo', { t0: w(2, 3), t1: w(3, 5), sale: 0.2, x: 140, y: -440, texto: 'IVY LEE', size: 72, col: AM, peso: 700, pop: true, caja: [-150, -40, 300, 80] });
E.obj('chIvy', 'chispas', { t0: w(2, 4), t1: w(2, 4) + 0.8, x: 140, y: -440, r0: 150, r1: 250, inspeccion: false });
E.destello(w(2, 4), 0.1);
E.obj('pago2', 'contador', { t0: w(2, 14), t1: w(3, 0), sale: 0.2, x: 140, y: -300, size: 80, suf: ' $', pop: true, v: [[w(2, 15), 0], [w(2, 17) + 0.3, 25000, 'out']], barrido: [w(2, 20)], caja: [-180, -44, 360, 88] });
E.obj('ch2', 'chispas', { t0: w(2, 17) + 0.3, t1: w(2, 17) + 1.1, x: 140, y: -300, r0: 150, r1: 240, inspeccion: false });
E.golpe(w(2, 17) + 0.3, 0.04);
E.obj('pos3', 'posit', { t0: w(3, 8), t1: N[0].T, sale: 0.2, x: 140, y: -230, w: 200, h: 200, n: 3, pop: true, p: [[w(3, 10), 0], [w(3, 11) + 0.4, 3, 'out']], caja: [-100, -100, 210, 210] });
// «tres pasos»
[0, 1, 2].forEach(i => { const a = w(3, 5) + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 20 + i * 120, y: -440, r: 40, n: '€', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 0.4]], caja: [-40, -40, 80, 80] }); });

// ---------- 1 · por la noche, apunta seis tareas ----------
// 4: El(0) primero(1) por(2) la(3) noche(4) apunta(5) seis(6) tareas(7)
// 5: Las(0) seis(1) más(2) importantes(3) de(4) mañana(5) Ni(6) siete(7) ni(8) veinte(9) seis(10)
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'pos1' });
E.figura('yo1', { t0: N[0].S - 0.1, t1: fin(1), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(4, 5), 'escribir'], [w(5, 0), 'senalar'], [w(5, 6), 'apartarse'], [w(5, 10), 'celebrar']],
  sonrisa: [[0, 0.4], [w(4, 5), 0.8], [w(5, 6), 0], [w(5, 10), 1.5]] });
E.obj('luna1', 'rotulo', { t0: w(4, 2), t1: w(5, 0), sale: 0.2, x: 330, y: -440, texto: 'POR LA NOCHE', size: 28, col: GRIS, peso: 700, pop: true, caja: [-110, -17, 220, 34] });
E.obj('pos1', 'posit', { t0: N[0].S - 0.1, t1: fin(1), x: PX, y: PY, w: 300, h: 340, n: 6, pop: true, sobrevive: true,
  p: [[w(4, 5), 0], [w(4, 7) + 0.6, 6, 'lin']], caja: [-150, -170, 310, 350] });
E.sfx(w(4, 5), 'fill');
E.obj('siete1', 'tachon', { t0: w(5, 6), t1: fin(1), sale: 0.2, x: 330, y: -400, texto: 'SIETE', size: 40, ancho: 160, pop: true, p: [[w(5, 7), 0], [w(5, 7) + 0.3, 1, 'out']], caja: [-85, -24, 170, 48] });
E.obj('veinte1', 'tachon', { t0: w(5, 8), t1: fin(1), sale: 0.2, x: 330, y: -320, texto: 'VEINTE', size: 40, ancho: 180, pop: true, p: [[w(5, 9), 0], [w(5, 9) + 0.3, 1, 'out']], caja: [-95, -24, 190, 48] });
E.obj('seis1', 'contador', { t0: w(5, 10), t1: fin(1), sale: 0.2, x: 330, y: -210, size: 110, miles: false, pop: true, v: [[w(5, 10), 0], [w(5, 10) + 0.4, 6, 'out']], caja: [-50, -58, 100, 116] });
E.obj('ch1', 'chispas', { t0: w(5, 10) + 0.3, t1: w(5, 10) + 1.1, x: 330, y: -210, r0: 90, r1: 170, inspeccion: false });
E.golpe(w(5, 10) + 0.3, 0.04);

// ---------- 2 · ordénalas ----------
// 6: El(0) segundo(1) ordénalas(2)
// 7: Arriba(0) la(1) que(2) más(3) importa(4) Casi(5) siempre(6) es(7) la(8) que(9) más(10) pereza(11) te(12) da(13)
E.numero(2, N[1].T, N[1].S, { desde: 'pos1', hacia: 'pos2' });
E.figura('yo2', { t0: N[1].S - 0.1, t1: fin(2), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(6, 2), 'meter'], [w(7, 0), 'levantar'], [w(7, 5), 'encoger'], [w(7, 11), 'manos_cabeza']],
  sonrisa: [[0, 0.4], [w(7, 0), 1], [w(7, 5), 0], [w(7, 11), -1]] });
E.obj('pos2', 'posit', { t0: N[1].S - 0.1, t1: fin(2), x: PX, y: PY, w: 300, h: 340, n: 6, de: 3, p: 6, pop: true, sobrevive: true,
  sube: [[w(7, 0), 0], [w(7, 4) + 0.2, 1]], marco: [[w(7, 4), 0], [w(7, 4) + 0.4, 1, 'out']], caja: [-150, -170, 310, 350] });
E.sfx(w(7, 0), 'whoosh');
E.obj('rot2', 'rotulo', { t0: w(6, 2), t1: fin(2), sale: 0.2, x: 330, y: -440, texto: 'ORDÉNALAS', size: 34, col: AM, peso: 700, pop: true, caja: [-110, -20, 220, 40] });
E.obj('flecha2', 'flecha', { t0: w(7, 0), t1: fin(2), sale: 0.2, x: 0, y: 0, de: [260, -180], hasta: [250, -330], curva: 0, w: 7, p: [[w(7, 0), 0], [w(7, 3), 1, 'out']], caja: [225, -345, 60, 180] });
E.obj('pereza2', 'rotulo', { t0: w(7, 9), t1: fin(2), sale: 0.2, x: 330, y: -120, texto: 'DA PEREZA', size: 26, col: ROJO, peso: 700, pop: true, caja: [-100, -16, 200, 32] });
E.temblor(w(7, 11), 6, 0.25);

// ---------- 3 · de una en una ----------
// 8: El(0) tercero(1) de(2) una(3) en(4) una(5)
// 9: No(0) pases(1) a(2) la(3) segunda(4) hasta(5) acabar(6) la(7) primera(8) Ni(9) correo(10) ni(11) móvil(12) Lo(13) que(14) no(15) acabes(16)
//    pasa(17) a(18) la(19) lista(20) de(21) mañana(22)
E.numero(3, N[2].T, N[2].S, { desde: 'pos2', hacia: 'pos3b' });
E.figura('yo3', { t0: N[2].S - 0.1, t1: TC, sale: 0.2, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(8, 2), 'escribir'], [w(9, 0), 'apartarse'], [w(9, 6), 'escribir'], [w(9, 9), 'apartarse'], [w(9, 13), 'senalar'], [w(9, 20), 'ofrecer']],
  sonrisa: [[0, 0.4], [w(8, 2), 0.8], [w(9, 0), 0], [w(9, 6), 1], [w(9, 9), 0], [w(9, 13), 0.8]] });
E.obj('pos3b', 'posit', { t0: N[2].S - 0.1, t1: TC, sale: 0.2, x: PX, y: PY, w: 300, h: 340, n: 6, p: 6, pop: true,
  k: [[w(8, 3), 0], [w(8, 5) + 0.3, 1, 'out'], [w(9, 6), 1], [w(9, 8) + 0.3, 2, 'out'], [w(9, 13), 2], [w(9, 15) + 0.3, 4, 'lin']],
  quita: [[w(9, 17), 0], [w(9, 20) + 0.3, 2, 'in']], caja: [-150, -170, 310, 350] });
E.sfx(w(8, 3), 'fill'); E.sfx(w(9, 6), 'fill'); E.sfx(w(9, 13), 'fill');
E.obj('movil3', 'telefono', { t0: w(9, 9), t1: w(9, 13), sale: 0.2, x: 330, y: -300, w: 130, h: 220, pop: true, avisos: 12, vibra: 1, caja: [-65, -110, 130, 220] });
E.obj('cruz3', 'cruz', { t0: w(9, 10), t1: w(9, 13), sale: 0.2, x: 330, y: -300, r: 80, p: [[w(9, 10), 0], [w(9, 12) + 0.2, 1, 'out']], inspeccion: false });
E.golpe(w(9, 12), 0.04);
E.obj('man3', 'posit', { t0: w(9, 17), t1: TC, sale: 0.2, x: 330, y: -280, w: 190, h: 190, n: 2, titulo: 'MAÑANA', pop: true,
  p: [[w(9, 19), 0], [w(9, 22) + 0.3, 2, 'out']], caja: [-95, -95, 200, 200] });
E.sfx(w(9, 17), 'whoosh');

// ---------- cierre: resumen y envío ----------
// 10: Al(0) día(1) siguiente(2) a(3) las(4) doce(5) lo(6) importante(7) ya(8) está(9) hecho(10) Y(11) el(12) correo(13) sigue(14) ahí(15) Siempre(16) sigue(17) ahí(18)
// 11: Mándaselo(0) a(1) ese(2) compañero(3) que(4) tiene(5) veinte(6) pestañas(7) abiertas(8)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(10, 10), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, items: ['Seis tareas', 'En orden', 'Una a una'], gap: 270,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [w(10, 10)], caja: [-400, -60, 800, 200] });
E.obj('confC', 'confeti', { t0: w(10, 10), t1: w(10, 10) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(w(10, 10), 0.22); E.golpe(w(10, 10), 0.04);
E.figura('yoF', { t0: w(11, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(11, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(11, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(11, 8)], vuelo: [[wf(11, -1), 0], [wf(11, -1) + 0.5, 1, 'in']] });
