// L70 · La fatiga de decisión (estilo B; reglas 15, 20, 21, 24), escena hecha a mano el 16-12-2026.
// Idea visual: una batería que se vacía con cada decisión. Gancho: el reloj corre hasta las once de la noche, el contador
// de decisiones del día sube y el muñeco pulsa «comprar» en una oferta del 50 % («Total, está rebajado.» en bocadillo).
// «FATIGA DE DECISIÓN» con la batería que baja mientras suben las decisiones. 2011, jueces: dos barras, recién comidos 67 %
// frente a casi 0 antes del descanso. Punto 1: reloj de mañana en amarillo, piso, coche y trabajo, y la batería llena; a las
// once, aspa. Punto 2: los días de la semana fijados una vez y la barra de energía que sube. Punto 3: hambre y sueño
// tachados, aspa sobre la compra, y la batería que se recarga al dormir. Cierre: resumen y envío.
// Dato: Danziger, Levav y Avnaim-Pesso (PNAS, 2011): 1.112 decisiones; ~65 % favorables tras comer, cerca de 0 al final de cada tramo.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
const AM = '#e6ce46', GRIS = '#9a9c9b', ROJO = '#e4574f';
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
  if (o.rot) texto(c, o.rot, 0, r + 32, 24, GRIS, 700, 'center', false, 'middle', 3);
});
// batería horizontal: nivel 0..1 (amarilla; roja por debajo de 0,3)
E.tipo('bateria', (c, o, t) => {
  const W = o.w || 240, H = o.h || 110, n = cl(E.kf(o.nivel, t, 1));
  c.fillStyle = C.relleno; lineaObj(c, 6, C.linea); c.beginPath(); c.roundRect(-W / 2, -H / 2, W - 18, H, 16); c.fill(); c.stroke();
  c.fillStyle = C.linea; c.beginPath(); c.roundRect(W / 2 - 16, -H * 0.2, 16, H * 0.4, 4); c.fill();
  if (n > 0.01) { const g = c.createLinearGradient(0, -H / 2, 0, H / 2); const r = n < 0.3;
    g.addColorStop(0, r ? '#f07a72' : C.amL); g.addColorStop(1, r ? '#b83d36' : C.amD); c.fillStyle = g;
    c.beginPath(); c.roundRect(-W / 2 + 10, -H / 2 + 10, (W - 38) * n, H - 20, 8); c.fill(); }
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
  progreso: { n: 3, estilo: 'puntos', aparece: w(4, 0), gap: 70, y: 360 } });

const N = [5, 7, 9].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(11, 0) - 0.1;
const BX = 140;

E.camara([
  [0, [0, -380, 1.04]], [w(0, 6), [10, -390, 1.07]], [w(0, 12), [0, -385, 1.05]], [w(1, 0), [-5, -380, 1.03]], [w(2, 0), [5, -390, 1.06]],
  [w(2, 5), [0, -380, 1.03]], [w(3, 0), [-5, -390, 1.06]], [w(3, 15), [5, -385, 1.05]], [w(3, 26), [-5, -390, 1.06]], [w(4, 0), [0, -385, 1.04]], [N[0].T, [5, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(6, 0), [10, -385, 1.04]], [w(6, 8), [-10, -385, 1.06]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(8, 0), [-10, -385, 1.04]], [w(8, 6), [10, -390, 1.07]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(10, 0), [-10, -385, 1.04]], [w(10, 3), [10, -390, 1.07]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// ---------- gancho ----------
// 0: Son(0) las(1) once(2) de(3) la(4) noche(5) Llevas(6) todo(7) el(8) día(9) decidiendo(10) y(11) acabas(12) comprando(13) algo(14) rebajado(15) que(16) no(17) necesitas(18)
// 1: No(0) es(1) falta(2) de(3) cabeza(4) Es(5) cansancio(6) y(7) tiene(8) nombre(9)
// 2: Se(0) llama(1) fatiga(2) de(3) decisión(4) cuantas(5) más(6) decisiones(7) tomas(8) peor(9) tomas(10) la(11) siguiente(12)
// 3: En(0) 2011(1) unos(2) investigadores(3) revisaron(4) más(5) de(6) mil(7) decisiones(8) de(9) jueces(10) israelíes(11) sobre(12) libertad(13) condicional(14)
//    Recién(15) comidos(16) concedían(17) la(18) libertad(19) en(20) dos(21) de(22) cada(23) tres(24) casos(25) Justo(26) antes(27) del(28) descanso(29) casi(30) nunca(31)
// 4: Tres(0) reglas(1) para(2) decidir(3) mejor(4)
E.figura('yo', { t0: 0, t1: N[0].T, sale: 0.25, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(0, 6), 'pensar'], [w(0, 12), 'coger'], [w(0, 16), 'encoger'], [w(1, 0), 'triste'], [w(1, 8), 'senalar'],
    [w(2, 5), 'manos_cabeza'], [w(3, 0), 'ofrecer'], [w(3, 15), 'celebrar'], [w(3, 26), 'triste'], [w(4, 0), 'senalar']],
  sonrisa: [[0, 0.2], [w(0, 6), -0.4], [w(0, 12), 1], [w(0, 16), -0.6], [w(1, 0), -1.2], [w(1, 8), 0.2], [w(2, 5), -1], [w(3, 0), 0.4], [w(3, 15), 1.2], [w(3, 26), -1], [w(4, 0), 0.8]] });
E.obj('reloj0', 'reloj', { t0: w(0, 0), t1: w(1, 0), sale: 0.2, x: 110, y: -385, r: 75, pop: true, h: [[w(0, 0), 9], [w(0, 2) + 0.5, 23, 'out']], caja: [-75, -75, 150, 150] });
E.sfx(w(0, 0) + 0.1, 'whoosh');
E.obj('dec0', 'contador', { t0: w(0, 6), t1: w(1, 0), sale: 0.2, x: 110, y: -230, size: 60, miles: false, pop: true, v: [[w(0, 6), 0], [w(0, 10) + 0.4, 150, 'out']], caja: [-80, -34, 160, 68] });
E.obj('rDec0', 'rotulo', { t0: w(0, 6), t1: w(1, 0), sale: 0.2, x: 110, y: -175, texto: 'DECISIONES', size: 24, col: GRIS, peso: 700, pop: true, caja: [-90, -15, 180, 30] });
E.obj('compra0', 'compra', { t0: w(0, 12), t1: w(1, 0), sale: 0.2, x: 330, y: -300, w: 190, h: 260, pop: true, pulsa: [[w(0, 13), 0], [w(0, 13) + 0.2, 1], [w(0, 13) + 0.45, 0]], ok: [[w(0, 14), 0], [w(0, 14) + 0.3, 1]], caja: [-95, -130, 190, 260] });
E.obj('rebaja0', 'rotulo', { t0: w(0, 14), t1: w(1, 0), sale: 0.2, x: 330, y: -470, texto: '−50 %', size: 40, col: ROJO, peso: 700, pop: true, caja: [-65, -24, 130, 48] });
E.obj('boca', 'bocadillo', { t0: w(0, 14), t1: w(1, 0), sale: 0.2, x: -125, y: -480, w: 300, h: 70, texto: 'Total, está rebajado.', size: 26, pop: true,
  on: [[w(0, 14), 0], [w(0, 14) + 0.3, 1]], caja: [-150, -35, 300, 96] });
E.sfx(w(0, 13), 'fill'); E.temblor(w(0, 18), 6, 0.25);
// «Es cansancio» / «fatiga de decisión»: la batería
E.obj('bat1', 'bateria', { t0: w(1, 0), t1: w(3, 0), sale: 0.2, x: BX, y: -300, w: 260, h: 110, pop: true,
  nivel: [[w(1, 0), 0.8], [w(1, 5), 0.8], [w(1, 6) + 0.5, 0.2, 'out'], [w(2, 4), 0.2], [w(2, 5) + 0.3, 1, 'out'], [w(2, 6), 1], [w(2, 12) + 0.3, 0.08, 'lin']], caja: [-130, -55, 260, 110] });
E.obj('cans1', 'rotulo', { t0: w(1, 5), t1: w(2, 0), sale: 0.2, x: BX, y: -440, texto: 'CANSANCIO', size: 44, col: ROJO, peso: 700, pop: true, caja: [-130, -26, 260, 52] });
E.sfx(w(1, 6), 'fill');
E.obj('fatiga2', 'rotulo', { t0: w(2, 1), t1: w(3, 0), sale: 0.2, x: BX, y: -440, texto: 'FATIGA DE DECISIÓN', size: 40, col: AM, peso: 700, pop: true, caja: [-245, -24, 490, 48] });
E.obj('ch2', 'chispas', { t0: w(2, 4), t1: w(2, 4) + 0.8, x: BX, y: -440, r0: 220, r1: 320, inspeccion: false });
E.golpe(w(2, 4), 0.05); E.destello(w(2, 4), 0.1);
E.obj('dec2', 'contador', { t0: w(2, 6), t1: w(3, 0), sale: 0.2, x: BX, y: -170, size: 50, pre: 'DECISIONES: ', miles: false, col: 'txt', pop: true, v: [[w(2, 6), 1], [w(2, 12) + 0.3, 20, 'lin']], caja: [-200, -28, 400, 56] });
E.sfx(w(2, 6), 'fill');
// «En 2011… jueces… dos de cada tres / casi nunca»
E.obj('anio3', 'contador', { t0: w(3, 0), t1: w(4, 0), sale: 0.2, x: BX, y: -450, size: 70, miles: false, pop: true, v: [[w(3, 0), 2026], [w(3, 1) + 0.4, 2011, 'out']], caja: [-100, -38, 200, 76] });
E.obj('jue3', 'contador', { t0: w(3, 5), t1: w(4, 0), sale: 0.2, x: BX, y: -375, size: 30, pre: '+ ', suf: ' DECISIONES DE JUECES', col: 'txt', pop: true, v: [[w(3, 5), 0], [w(3, 10) + 0.3, 1000, 'out']], caja: [-230, -18, 460, 36] });
E.obj('rCom3', 'rotulo', { t0: w(3, 15), t1: w(4, 0), sale: 0.2, x: BX, y: -305, texto: 'RECIÉN COMIDOS', size: 24, col: AM, peso: 700, pop: true, caja: [-120, -15, 240, 30] });
E.obj('bCom3', 'barra', { t0: w(3, 15), t1: w(4, 0), sale: 0.2, x: BX - 30, y: -255, w: 360, h: 44, pop: true, f: [[w(3, 17), 0], [w(3, 25) + 0.3, 0.67, 'out']], caja: [-180, -22, 360, 44] });
E.obj('pCom3', 'contador', { t0: w(3, 17), t1: w(4, 0), sale: 0.2, x: 370, y: -255, size: 32, suf: ' %', miles: false, pop: true, v: [[w(3, 17), 0], [w(3, 25) + 0.3, 67, 'out']], caja: [-45, -18, 90, 36] });
E.obj('rDes3', 'rotulo', { t0: w(3, 26), t1: w(4, 0), sale: 0.2, x: BX, y: -180, texto: 'ANTES DEL DESCANSO', size: 24, col: ROJO, peso: 700, pop: true, caja: [-145, -15, 290, 30] });
E.obj('bDes3', 'barra', { t0: w(3, 26), t1: w(4, 0), sale: 0.2, x: BX - 30, y: -130, w: 360, h: 44, pop: true, f: [[w(3, 26), 0], [w(3, 31), 0.04]], caja: [-180, -22, 360, 44] });
E.obj('pDes3', 'rotulo', { t0: w(3, 30), t1: w(4, 0), sale: 0.2, x: 370, y: -130, texto: '≈ 0', size: 32, col: ROJO, peso: 700, pop: true, caja: [-40, -18, 80, 36] });
E.sfx(w(3, 17), 'fill'); E.golpe(w(3, 31), 0.04);
// «Tres reglas»
[0, 1, 2].forEach(i => { const a = w(4, 0) + 0.3 + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 30 + i * 120, y: -440, r: 40, n: '€', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(4, -1), 1], [wf(4, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(4, -1), 1], [wf(4, -1) + 0.3, 0.4]], caja: [-40, -40, 80, 80] }); });
E.destello(wf(4, -1), 0.12);

// ---------- 1 · lo importante, por la mañana ----------
// 5: La(0) primera(1) lo(2) importante(3) por(4) la(5) mañana(6)
// 6: El(0) piso(1) el(2) coche(3) el(4) cambio(5) de(6) trabajo(7) Nunca(8) a(9) las(10) once(11) de(12) la(13) noche(14)
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'reloj1' });
E.figura('yo1', { t0: N[0].S - 0.1, t1: fin(1), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(5, 4), 'celebrar'], [w(6, 0), 'senalar'], [w(6, 8), 'apartarse']],
  sonrisa: [[0, 0.4], [w(5, 4), 1.4], [w(6, 0), 0.8], [w(6, 8), -0.4]] });
E.obj('reloj1', 'reloj', { t0: N[0].S - 0.1, t1: fin(1), x: BX, y: -400, r: 80, pop: true, sobrevive: true,
  h: [[0, 6], [w(5, 4), 6], [w(5, 6) + 0.3, 9, 'out'], [w(6, 8), 9], [w(6, 11) + 0.4, 23, 'out']], am: [[w(5, 4), 0], [w(5, 6) + 0.3, 1], [w(6, 8), 1], [w(6, 11), 0]], caja: [-80, -80, 160, 160] });
E.obj('bat5', 'bateria', { t0: w(5, 4), t1: fin(1), sale: 0.2, x: BX, y: -140, w: 220, h: 90, pop: true, nivel: [[w(5, 4), 0.2], [w(5, 6) + 0.4, 1, 'out'], [w(6, 8), 1], [w(6, 14), 0.15, 'lin']], caja: [-110, -45, 220, 90] });
E.sfx(w(5, 4), 'fill');
[['PISO', 1, -20], ['COCHE', 3, 140], ['TRABAJO', 5, 320]].forEach(([s, k, x]) =>
  E.obj('cosa' + k, 'rotulo', { t0: w(6, k), t1: fin(1), sale: 0.2, x, y: -265, texto: s, size: 30, col: '#c9ccca', peso: 700, pop: true, caja: [-s.length * 12 - 10, -18, s.length * 24 + 20, 36] }));
E.obj('cruz1', 'cruz', { t0: w(6, 11), t1: fin(1), sale: 0.2, x: BX, y: -400, r: 70, p: [[w(6, 11), 0], [w(6, 13) + 0.2, 1, 'out']], inspeccion: false });
E.golpe(w(6, 13), 0.04);

// ---------- 2 · lo que se repite, decídelo una sola vez ----------
// 7: La(0) segunda(1) lo(2) que(3) se(4) repite(5) decídelo(6) una(7) sola(8) vez(9)
// 8: Qué(0) desayunas(1) o(2) qué(3) días(4) entrenas(5) Lo(6) dejas(7) fijo(8) y(9) no(10) lo(11) piensas(12) más(13)
E.numero(2, N[1].T, N[1].S, { desde: 'reloj1', hacia: 'dias2' });
E.figura('yo2', { t0: N[1].S - 0.1, t1: fin(2), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(7, 2), 'pensar'], [w(7, 6), 'meter'], [w(8, 0), 'senalar'], [w(8, 6), 'meter'], [w(8, 10), 'celebrar']],
  sonrisa: [[0, 0.4], [w(7, 6), 0.8], [w(8, 6), 1], [w(8, 10), 1.5]] });
E.obj('dias2', 'dias', { t0: N[1].S - 0.1, t1: fin(2), x: 110, y: -440, gap: 78, pop: true, sobrevive: true,
  luz: [[w(7, 2), -1], [w(7, 5) + 0.4, 7, 'lin'], [w(8, 3), 0], [w(8, 5) + 0.3, 2, 'out'], [w(8, 6), 2], [w(8, 6) + 0.1, -1]], caja: [-270, -32, 540, 64] });
E.obj('vez2', 'contador', { t0: w(7, 6), t1: fin(2), sale: 0.2, x: 110, y: -350, size: 44, pre: 'DECIDES ', suf: ' VEZ', miles: false, pop: true, v: 1, caja: [-160, -26, 320, 52] });
E.obj('des2', 'rotulo', { t0: w(8, 1), t1: fin(2), sale: 0.2, x: 0, y: -265, texto: 'DESAYUNO ✓', size: 28, col: '#c9ccca', peso: 700, pop: true, caja: [-110, -17, 220, 34] });
E.obj('ent2', 'rotulo', { t0: w(8, 5), t1: fin(2), sale: 0.2, x: 260, y: -265, texto: 'ENTRENO ✓', size: 28, col: '#c9ccca', peso: 700, pop: true, caja: [-100, -17, 200, 34] });
E.obj('rEn2', 'rotulo', { t0: w(8, 9), t1: fin(2), sale: 0.2, x: 110, y: -195, texto: 'ENERGÍA', size: 24, col: GRIS, peso: 700, pop: true, caja: [-60, -15, 120, 30] });
E.obj('bEn2', 'barra', { t0: w(8, 9), t1: fin(2), sale: 0.2, x: 110, y: -145, w: 380, h: 44, pop: true, f: [[w(8, 9), 0.4], [w(8, 13) + 0.3, 0.95, 'out']], caja: [-190, -22, 380, 44] });
E.sfx(w(7, 6), 'fill'); E.sfx(w(8, 9), 'fill');

// ---------- 3 · con hambre o con sueño no se decide ----------
// 9: La(0) tercera(1) con(2) hambre(3) o(4) con(5) sueño(6) no(7) se(8) decide(9)
// 10: Cena(0) duerme(1) y(2) mañana(3) seguirá(4) rebajado(5)
E.numero(3, N[2].T, N[2].S, { desde: 'dias2', hacia: 'compra3' });
E.figura('yo3', { t0: N[2].S - 0.1, t1: TC, sale: 0.2, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(9, 2), 'triste'], [w(9, 7), 'apartarse'], [w(10, 0), 'ofrecer'], [w(10, 3), 'celebrar']],
  sonrisa: [[0, 0.4], [w(9, 2), -0.8], [w(9, 7), 0], [w(10, 0), 0.6], [w(10, 3), 1.5]] });
E.obj('compra3', 'compra', { t0: N[2].S - 0.1, t1: TC, sale: 0.2, x: 310, y: -300, w: 190, h: 260, pop: true, caja: [-95, -130, 190, 260] });
E.obj('reb3', 'rotulo', { t0: N[2].S + 0.6, t1: TC, sale: 0.2, x: 310, y: -478, texto: '−50 %', size: 40, col: ROJO, peso: 700, pop: true, caja: [-65, -24, 130, 48] });
E.obj('ham3', 'tachon', { t0: w(9, 3), t1: TC, sale: 0.2, x: 30, y: -440, texto: 'HAMBRE', size: 36, col: '#c9ccca', ancho: 170, pop: true, p: [[w(9, 7), 0], [w(9, 7) + 0.3, 1, 'out']], caja: [-90, -22, 180, 44] });
E.obj('sue3', 'tachon', { t0: w(9, 6), t1: TC, sale: 0.2, x: 30, y: -360, texto: 'SUEÑO', size: 36, col: '#c9ccca', ancho: 150, pop: true, p: [[w(9, 8), 0], [w(9, 8) + 0.3, 1, 'out']], caja: [-80, -22, 160, 44] });
E.obj('cruz3', 'cruz', { t0: w(9, 8), t1: w(10, 3), sale: 0.2, x: 310, y: -300, r: 80, p: [[w(9, 8), 0], [w(9, 9) + 0.3, 1, 'out']], inspeccion: false });
E.golpe(w(9, 9), 0.04);
E.obj('bat3', 'bateria', { t0: w(10, 0), t1: TC, sale: 0.2, x: 30, y: -200, w: 220, h: 90, pop: true, nivel: [[w(10, 0), 0.1], [w(10, 3) + 0.4, 1, 'out']], caja: [-110, -45, 220, 90] });
E.obj('ok3', 'rotulo', { t0: w(10, 3), t1: TC, sale: 0.2, x: 310, y: -130, texto: 'MAÑANA', size: 32, col: AM, peso: 700, pop: true, caja: [-75, -19, 150, 38] });
E.sfx(w(10, 0), 'fill'); E.destello(w(10, 5), 0.1);

// ---------- cierre: resumen y envío ----------
// 11: No(0) decidías(1) mal(2) por(3) no(4) saber(5) Decidías(6) mal(7) a(8) las(9) once(10) de(11) la(12) noche(13)
// 12: Mándaselo(0) a(1) ese(2) amigo(3) que(4) compra(5) por(6) internet(7) de(8) madrugada(9)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(12, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(11, 6), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(12, 0), capa: 'pantalla', x: 540, y: 960, items: ['Por la mañana', 'Una sola vez', 'Ni hambre ni sueño'], gap: 290,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [w(11, 13)], caja: [-420, -60, 840, 200] });
E.obj('confC', 'confeti', { t0: wf(11, -1), t1: wf(11, -1) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(wf(11, -1), 0.22); E.golpe(wf(11, -1), 0.04);
E.figura('yoF', { t0: w(12, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(12, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(12, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(12, 9)], vuelo: [[wf(12, -1), 0], [wf(12, -1) + 0.5, 1, 'in']] });
