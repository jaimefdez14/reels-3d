// L46 · El efecto de dotación (estilo B; reglas 15, 20, 21, 24), escena hecha a mano el 19-12-2026.
// Idea visual: el coche anunciado, «3 MESES» que rueda y el móvil que recibe mensajes y se queda a cero. «EL COCHE» se
// tacha y sale «TUYO». «EFECTO DE DOTACIÓN»: la barra de lo tuyo se llena entera y la de uno igual se queda a medias. Las
// tazas de café: PEDÍAN frente a OFRECÍAN y «×2» que rueda. Punto 1: barras de ANUNCIADOS y VENDIDOS y «LO QUE ALGUIEN
// PAGA». Punto 2: el coche de otro, «¿PAGARÍAS?» y la barra de la DUDA. Punto 3: los días hasta 14, la barra del plazo y
// «−10 %». Cierre: resumen y envío.
// Regla 20: «Vale mucho más.» va en bocadillo del muñeco durante el gancho; la voz solo narra.
// Dato: Kahneman, Knetsch y Thaler (1990), tazas: los dueños pedían unos 7 $ y los compradores ofrecían menos de 3 $.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
const AM = '#e6ce46', GRIS = '#9a9c9b', ROJO = '#e4574f', CLARO = '#c9ccca';
const YX = -370, TALLA = 430;
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

// ---------- objetos propios ----------
E.tipo('coche', (c, o, t) => {
  const W = o.w || 300, hu = cl(E.kf(o.humo, t, 0));
  c.fillStyle = '#3a4540'; c.beginPath(); c.roundRect(-W / 2, -110, W, 70, 22); c.fill();
  c.beginPath(); c.moveTo(-W * 0.3, -110); c.lineTo(-W * 0.18, -170); c.lineTo(W * 0.2, -170); c.lineTo(W * 0.32, -110); c.closePath(); c.fill();
  c.fillStyle = '#121714'; c.beginPath(); c.moveTo(-W * 0.24, -114); c.lineTo(-W * 0.15, -158); c.lineTo(-W * 0.01, -158); c.lineTo(-W * 0.01, -114); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(W * 0.03, -114); c.lineTo(W * 0.03, -158); c.lineTo(W * 0.17, -158); c.lineTo(W * 0.26, -114); c.closePath(); c.fill();
  c.fillStyle = mix(CLARO, AM, 0.5); c.beginPath(); c.roundRect(W / 2 - 22, -96, 16, 16, 4); c.fill();
  for (const x of [-W * 0.3, W * 0.3]) { c.fillStyle = '#0b0e0c'; c.beginPath(); c.arc(x, -40, 36, 0, 7); c.fill(); lineaObj(c, 6, '#7d8a83'); c.beginPath(); c.arc(x, -40, 30, 0, 7); c.stroke(); }
  if (hu > 0) for (let i = 0; i < 4; i++) { const k = ((t * 0.9 + i * 0.25) % 1), a = hu * (1 - k);
    c.fillStyle = `rgba(150,156,155,${0.55 * a})`; c.beginPath(); c.arc(-W * 0.55 - k * 60, -60 - k * 50 + Math.sin(i * 2 + t * 2) * 8, 14 + k * 22, 0, 7); c.fill(); }
});
// raya roja que tacha un texto (p 0..1)
E.tipo('tachon', (c, o, t) => {
  const W = o.w || 200, p = cl(E.kf(o.p, t, 0)); if (p <= 0) return; lineaObj(c, 9, ROJO);
  c.beginPath(); c.moveTo(-W / 2, 4); c.lineTo(-W / 2 + W * p, -4); c.stroke();
});
// taza de café con vapor
E.tipo('taza', (c, o, t) => {
  const W = o.w || 90, H = o.h || 80;
  c.fillStyle = o.col || '#e9ebea'; c.beginPath(); c.moveTo(-W / 2, -H / 2); c.lineTo(W / 2, -H / 2); c.lineTo(W / 2 - 8, H / 2); c.lineTo(-W / 2 + 8, H / 2); c.closePath(); c.fill();
  lineaObj(c, 9, o.col || '#e9ebea'); c.beginPath(); c.arc(W / 2 + 6, 0, 18, -1.2, 1.2); c.stroke();
  lineaObj(c, 4, 'rgba(200,204,202,0.5)');
  for (let i = -1; i <= 1; i++) { c.beginPath(); const x = i * 20; c.moveTo(x, -H / 2 - 10); c.bezierCurveTo(x + 10, -H / 2 - 24 + Math.sin(t * 3 + i) * 4, x - 10, -H / 2 - 38, x, -H / 2 - 52); c.stroke(); }
});

E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.2 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(4, 0), gap: 70, y: 360 } });

const N = [5, 7, 9].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(11, 0) - 0.1;

E.camara([
  [0, [0, -380, 1.04]], [w(0, 7), [10, -390, 1.07]], [w(1, 0), [-5, -380, 1.03]], [w(1, 6), [5, -390, 1.06]],
  [w(2, 0), [0, -380, 1.03]], [w(2, 8), [-5, -390, 1.06]], [w(3, 0), [5, -385, 1.04]], [w(3, 10), [-5, -390, 1.06]], [w(4, 0), [0, -385, 1.04]],
  [N[0].T, [5, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(6, 0), [10, -385, 1.04]], [w(6, 10), [-10, -385, 1.06]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(8, 0), [-10, -385, 1.04]], [w(8, 10), [10, -390, 1.07]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(10, 0), [-10, -385, 1.04]], [w(10, 8), [10, -390, 1.07]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// ---------- gancho ----------
// 0: Llevas(0) tres(1) meses(2) con(3) el(4) coche(5) anunciado(6) Te(7) escriben(8) preguntan(9) el(10) precio(11) y(12) desaparecen(13)
// 1: El(0) problema(1) no(2) es(3) el(4) coche(5) es(6) que(7) es(8) tuyo(9)
// 2: Se(0) llama(1) efecto(2) de(3) dotación(4) lo(5) que(6) tienes(7) te(8) parece(9) que(10) vale(11) más(12) solo(13) por(14) tenerlo(15)
// 3: En(0) un(1) experimento(2) famoso(3) con(4) tazas(5) de(6) café(7) los(8) dueños(9) pedían(10) más(11) del(12) doble(13) de(14) lo(15) que(16) ofrecían(17) los(18) compradores(19)
// 4: Tres(0) reglas(1) para(2) ponerle(3) precio(4)
E.figura('yo', { t0: 0, t1: N[0].T, sale: 0.25, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(0, 3), 'senalar'], [w(0, 7), 'coger'], [w(0, 13), 'encoger'], [w(1, 0), 'pensar'], [w(1, 6), 'senalar'],
    [w(2, 0), 'senalar'], [w(2, 5), 'levantar'], [w(3, 0), 'pensar'], [w(3, 9), 'senalar'], [w(4, 0), 'senalar']],
  sonrisa: [[0, 0.6], [w(0, 13), -1], [w(1, 0), 0], [w(1, 8), 0.8], [w(2, 0), 0.4], [w(3, 0), 0.2], [w(4, 0), 0.8]] });
E.obj('boca', 'bocadillo', { t0: w(0, 3), t1: w(1, 0), sale: 0.2, x: -150, y: -480, w: 230, h: 70, texto: 'Vale mucho más.', size: 26, pop: true,
  on: [[w(0, 3), 0], [w(0, 3) + 0.3, 1]], caja: [-115, -35, 230, 96] });
E.obj('coche0', 'coche', { t0: w(0, 4), t1: w(2, 0), sale: 0.2, x: 120, y: 0, w: 260, pop: true, caja: [-130, -170, 260, 170] });
E.sfx(w(0, 4), 'whoosh');
E.obj('meses0', 'contador', { t0: w(0, 1), t1: w(1, 0), sale: 0.2, x: 170, y: -460, size: 56, suf: ' MESES', miles: false, pop: true, v: [[w(0, 1), 0], [w(0, 2) + 0.4, 3, 'out']], caja: [-160, -32, 320, 64] });
E.obj('se0', 'rotulo', { t0: w(0, 5), t1: w(1, 0), sale: 0.2, x: 120, y: -230, texto: 'SE VENDE', size: 30, col: AM, peso: 700, pop: true, caja: [-90, -18, 180, 36] });
E.sfx(w(0, 1), 'fill');
E.obj('movil0', 'telefono', { t0: w(0, 7), t1: w(1, 0), sale: 0.2, x: 360, y: -295, w: 120, h: 210, pop: true,
  avisos: [[w(0, 8), 0], [w(0, 11) + 0.2, 6, 'lin'], [w(0, 13), 6], [w(0, 13) + 0.4, 0, 'in']], vibra: [[w(0, 8), 0], [w(0, 8) + 0.1, 1], [w(0, 11), 1], [w(0, 11) + 0.2, 0]],
  brillo: [[w(0, 13), 1], [w(0, 13) + 0.4, 0]], caja: [-60, -105, 120, 210] });
E.sfx(w(0, 8), 'fill'); E.temblor(w(0, 13), 6, 0.25);
// «El problema no es el coche: es que es tuyo.»
E.obj('coche1', 'rotulo', { t0: w(1, 3), t1: w(2, 0), sale: 0.2, x: 170, y: -460, texto: 'EL COCHE', size: 38, col: CLARO, peso: 700, pop: true, caja: [-110, -23, 220, 46] });
E.obj('tach1', 'tachon', { t0: w(1, 5), t1: w(2, 0), sale: 0.2, x: 170, y: -460, w: 220, p: [[w(1, 5), 0], [w(1, 6) + 0.2, 1, 'out']], inspeccion: false });
E.obj('tuyo1', 'rotulo', { t0: w(1, 9), t1: w(2, 0), sale: 0.2, x: 170, y: -370, texto: 'ES TUYO', size: 50, col: AM, peso: 700, pop: true, caja: [-130, -30, 260, 60] });
E.golpe(w(1, 9), 0.05); E.destello(w(1, 9), 0.08);
// «efecto de dotación»
E.obj('dot2', 'rotulo', { t0: w(2, 2), t1: w(3, 0), sale: 0.2, x: 130, y: -470, texto: 'EFECTO DE DOTACIÓN', size: 38, col: AM, peso: 700, pop: true, caja: [-235, -23, 470, 46] });
E.obj('ch2', 'chispas', { t0: w(2, 4), t1: w(2, 4) + 0.8, x: 130, y: -470, r0: 220, r1: 320, inspeccion: false });
E.golpe(w(2, 4), 0.05); E.destello(w(2, 4), 0.1);
E.obj('rTuy2', 'rotulo', { t0: w(2, 5), t1: w(3, 0), sale: 0.2, x: 130, y: -370, texto: 'EL TUYO', size: 26, col: AM, peso: 700, pop: true, caja: [-70, -16, 140, 32] });
E.obj('bTuy2', 'barra', { t0: w(2, 5), t1: w(3, 0), sale: 0.2, x: 130, y: -320, w: 380, h: 44, pop: true, f: [[w(2, 7), 0], [w(2, 12) + 0.4, 1, 'out']], caja: [-190, -22, 380, 44] });
E.obj('rIgu2', 'rotulo', { t0: w(2, 5), t1: w(3, 0), sale: 0.2, x: 130, y: -240, texto: 'UNO IGUAL', size: 26, col: CLARO, peso: 700, pop: true, caja: [-85, -16, 170, 32] });
E.obj('bIgu2', 'barra', { t0: w(2, 5), t1: w(3, 0), sale: 0.2, x: 130, y: -190, w: 380, h: 44, pop: true, f: [[w(2, 7), 0], [w(2, 12) + 0.4, 0.55, 'out']], caja: [-190, -22, 380, 44] });
E.sfx(w(2, 7), 'fill'); E.destello(w(2, 15), 0.08);
// «tazas de café… más del doble»
E.obj('taza3', 'taza', { t0: w(3, 1), t1: w(4, 0), sale: 0.2, x: 0, y: -440, pop: true, caja: [-50, -95, 125, 140] });
E.obj('taza3b', 'taza', { t0: w(3, 2), t1: w(4, 0), sale: 0.2, x: 260, y: -440, col: AM, pop: true, caja: [-50, -95, 125, 140] });
E.sfx(w(3, 1), 'fill');
E.obj('rPed3', 'rotulo', { t0: w(3, 9), t1: w(4, 0), sale: 0.2, x: 30, y: -330, texto: 'PEDÍAN', size: 28, col: AM, peso: 700, pop: true, caja: [-65, -17, 130, 34] });
E.obj('bPed3', 'barra', { t0: w(3, 9), t1: w(4, 0), sale: 0.2, x: 30, y: -270, w: 200, h: 44, pop: true, f: [[w(3, 10), 0], [w(3, 13) + 0.3, 1, 'out']], caja: [-100, -22, 200, 44] });
E.obj('rOfr3', 'rotulo', { t0: w(3, 16), t1: w(4, 0), sale: 0.2, x: 290, y: -330, texto: 'OFRECÍAN', size: 28, col: CLARO, peso: 700, pop: true, caja: [-80, -17, 160, 34] });
E.obj('bOfr3', 'barra', { t0: w(3, 16), t1: w(4, 0), sale: 0.2, x: 290, y: -270, w: 200, h: 44, pop: true, f: [[w(3, 17), 0], [w(3, 19) + 0.3, 0.4, 'out']], caja: [-100, -22, 200, 44] });
E.obj('x3', 'contador', { t0: w(3, 11), t1: w(4, 0), sale: 0.2, x: 160, y: -160, size: 64, pre: '×', miles: false, pop: true, v: [[w(3, 11), 1], [w(3, 13) + 0.4, 2, 'out']], caja: [-70, -36, 140, 72] });
E.sfx(w(3, 10), 'fill'); E.golpe(w(3, 13) + 0.4, 0.04); E.sfx(w(3, 17), 'fill');
// «Tres reglas»
[0, 1, 2].forEach(i => { const a = w(4, 0) + 0.3 + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 30 + i * 120, y: -440, r: 40, n: '€', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(4, -1), 1], [wf(4, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(4, -1), 1], [wf(4, -1) + 0.3, 0.4]], caja: [-40, -40, 80, 80] }); });
E.destello(wf(4, -1), 0.12);

// ---------- 1 · lo que se vende, no lo que se anuncia ----------
// 5: La(0) primera(1) mira(2) por(3) cuánto(4) se(5) venden(6) los(7) coches(8) como(9) el(10) tuyo(11) no(12) por(13) cuánto(14) se(15) anuncian(16)
// 6: En(0) un(1) anuncio(2) se(3) puede(4) pedir(5) lo(6) que(7) se(8) quiera(9) El(10) precio(11) de(12) verdad(13) es(14) el(15) que(16) alguien(17) paga(18)
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'preg1' });
E.figura('yo1', { t0: N[0].S - 0.1, t1: fin(1), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(5, 2), 'senalar'], [w(5, 12), 'apartarse'], [w(6, 0), 'encoger'], [w(6, 10), 'senalar'], [w(6, 17), 'celebrar']],
  sonrisa: [[0, 0.4], [w(5, 2), 0.8], [w(6, 0), 0], [w(6, 10), 0.8], [w(6, 17), 1.4]] });
E.obj('preg1', 'rotulo', { t0: N[0].S - 0.1, t1: fin(1), x: 150, y: -460, texto: 'LO VENDIDO', size: 42, col: AM, peso: 700, pop: true, sobrevive: true, caja: [-160, -25, 320, 50] });
E.obj('rVen1', 'rotulo', { t0: w(5, 6), t1: fin(1), sale: 0.2, x: 130, y: -380, texto: 'SE VENDEN POR', size: 26, col: AM, peso: 700, pop: true, caja: [-110, -16, 220, 32] });
E.obj('bVen1', 'barra', { t0: w(5, 6), t1: fin(1), sale: 0.2, x: 130, y: -330, w: 380, h: 44, pop: true, f: [[w(5, 7), 0], [w(5, 10) + 0.3, 0.7, 'out']], caja: [-190, -22, 380, 44] });
E.obj('rAnu1', 'rotulo', { t0: w(5, 14), t1: fin(1), sale: 0.2, x: 130, y: -250, texto: 'SE ANUNCIAN POR', size: 26, col: CLARO, peso: 700, pop: true, caja: [-130, -16, 260, 32] });
E.obj('bAnu1', 'barra', { t0: w(5, 14), t1: fin(1), sale: 0.2, x: 130, y: -200, w: 380, h: 44, pop: true, f: [[w(5, 15), 0], [w(5, 16) + 0.3, 1, 'out'], [w(6, 4), 1], [w(6, 9), 0.85, 'inout'], [w(6, 9) + 0.3, 1, 'out']], caja: [-190, -22, 380, 44] });
E.sfx(w(5, 7), 'fill'); E.sfx(w(5, 15), 'fill');
E.obj('paga1', 'rotulo', { t0: w(6, 16), t1: fin(1), sale: 0.2, x: 130, y: -110, texto: 'EL QUE VALE', size: 32, col: AM, peso: 700, pop: true, caja: [-110, -19, 220, 38] });
E.obj('fl1', 'flecha', { t0: w(6, 16), t1: fin(1), sale: 0.2, x: 0, y: 0, de: [130, -140], hasta: [130, -300], curva: 0, w: 6, col: AM, p: [[w(6, 16), 0], [w(6, 18) + 0.2, 1, 'out']], inspeccion: false });
E.golpe(w(6, 18), 0.04);

// ---------- 2 · ¿lo comprarías tú? ----------
// 7: La(0) segunda(1) pregúntate(2) si(3) lo(4) comprarías(5) tú(6)
// 8: Si(0) ese(1) anuncio(2) fuera(3) de(4) otro(5) pagarías(6) lo(7) que(8) pides(9) Si(10) dudas(11) ya(12) tienes(13) la(14) respuesta(15)
E.numero(2, N[1].T, N[1].S, { desde: 'preg1', hacia: 'preg2' });
E.figura('yo2', { t0: N[1].S - 0.1, t1: fin(2), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(7, 2), 'pensar'], [w(8, 0), 'senalar'], [w(8, 6), 'pensar'], [w(8, 10), 'encoger'], [w(8, 12), 'senalar']],
  sonrisa: [[0, 0.4], [w(7, 2), 0], [w(8, 6), -0.2], [w(8, 10), -0.6], [w(8, 12), 0.8]] });
E.obj('preg2', 'rotulo', { t0: N[1].S - 0.1, t1: fin(2), x: 160, y: -460, texto: '¿LO COMPRARÍAS TÚ?', size: 38, col: AM, peso: 700, pop: true, sobrevive: true, caja: [-235, -23, 470, 46] });
E.obj('coche2', 'coche', { t0: w(7, 4), t1: fin(2), sale: 0.2, x: 150, y: 0, w: 240, pop: true, caja: [-120, -170, 240, 170] });
E.obj('otro2', 'rotulo', { t0: w(8, 4), t1: fin(2), sale: 0.2, x: 150, y: -220, texto: 'DE OTRO', size: 30, col: CLARO, peso: 700, pop: true, caja: [-80, -18, 160, 36] });
E.sfx(w(7, 4), 'whoosh');
E.obj('pag2', 'rotulo', { t0: w(8, 6), t1: fin(2), sale: 0.2, x: 150, y: -380, texto: '¿PAGARÍAS ESO?', size: 32, col: CLARO, peso: 700, pop: true, caja: [-150, -19, 300, 38] });
E.obj('duda2', 'rotulo', { t0: w(8, 10), t1: fin(2), sale: 0.2, x: 360, y: -230, texto: '?', size: 70, col: ROJO, peso: 700, pop: true, caja: [-28, -38, 56, 76] });
E.obj('bDud2', 'barra', { t0: w(8, 10), t1: fin(2), sale: 0.2, x: 150, y: -310, w: 300, h: 40, pop: true, f: [[w(8, 11), 0], [w(8, 15) + 0.3, 1, 'out']], caja: [-150, -20, 300, 40] });
E.sfx(w(8, 11), 'fill'); E.temblor(w(8, 11), 6, 0.25);

// ---------- 3 · ponle fecha de caducidad a tu precio ----------
// 9: La(0) tercera(1) ponle(2) fecha(3) de(4) caducidad(5) a(6) tu(7) precio(8)
// 10: Si(0) en(1) dos(2) semanas(3) no(4) hay(5) ninguna(6) oferta(7) bájalo(8) un(9) diez(10) por(11) ciento(12) y(13) vuelve(14) a(15) probar(16)
E.numero(3, N[2].T, N[2].S, { desde: 'preg2', hacia: 'preg3' });
E.figura('yo3', { t0: N[2].S - 0.1, t1: TC, sale: 0.2, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(9, 2), 'senalar'], [w(10, 0), 'pensar'], [w(10, 8), 'meter'], [w(10, 14), 'celebrar']],
  sonrisa: [[0, 0.4], [w(9, 2), 0.8], [w(10, 0), 0], [w(10, 8), 0.6], [w(10, 14), 1.4]] });
E.obj('preg3', 'rotulo', { t0: N[2].S - 0.1, t1: TC, x: 160, y: -460, texto: 'FECHA DE CADUCIDAD', size: 38, col: AM, peso: 700, pop: true, sobrevive: true, caja: [-235, -23, 470, 46] });
E.obj('dias3', 'contador', { t0: w(9, 4), t1: TC, sale: 0.2, x: 150, y: -380, size: 50, suf: ' DÍAS', miles: false, pop: true, v: [[w(10, 1), 0], [w(10, 3) + 0.4, 14, 'lin']], caja: [-130, -28, 260, 56] });
E.obj('bDia3', 'barra', { t0: w(9, 4), t1: TC, sale: 0.2, x: 150, y: -320, w: 380, h: 40, pop: true, f: [[w(10, 1), 0], [w(10, 3) + 0.4, 1, 'lin']], caja: [-190, -20, 380, 40] });
E.obj('cero3', 'contador', { t0: w(10, 5), t1: TC, sale: 0.2, x: 150, y: -250, size: 34, pre: 'OFERTAS: ', miles: false, col: ROJO, pop: true, v: 0, caja: [-110, -20, 220, 40] });
E.sfx(w(10, 1), 'fill');
E.obj('baja3', 'contador', { t0: w(10, 8), t1: TC, sale: 0.2, x: 150, y: -150, size: 70, pre: '−', suf: ' %', miles: false, pop: true, v: [[w(10, 9), 0], [w(10, 12) + 0.3, 10, 'out']], barrido: [w(10, 14)], caja: [-120, -40, 240, 80] });
E.sfx(w(10, 9), 'fill'); E.golpe(w(10, 12) + 0.3, 0.04);

// ---------- cierre: resumen y envío ----------
// 11: Los(0) recuerdos(1) que(2) tienes(3) en(4) ese(5) coche(6) no(7) los(8) paga(9) nadie(10)
// 12: Mándaselo(0) a(1) ese(2) amigo(3) que(4) lleva(5) meses(6) con(7) el(8) coche(9) en(10) venta(11)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(12, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(11, 4), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(12, 0), capa: 'pantalla', x: 540, y: 960, items: ['Lo vendido', '¿Lo comprarías?', 'Con fecha'], gap: 280,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [wf(11, -1)], caja: [-410, -60, 820, 200] });
E.obj('confC', 'confeti', { t0: w(11, 7), t1: w(11, 7) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(w(11, 7), 0.22); E.golpe(w(11, 7), 0.04);
E.figura('yoF', { t0: w(12, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(12, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(12, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(12, 11)], vuelo: [[wf(12, -1), 0], [wf(12, -1) + 0.5, 1, 'in']] });
