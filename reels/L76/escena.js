// L76 · El coste por uso (estilo B; reglas 15, 20, 21, 24), escena hecha a mano el 19-12-2026.
// Idea visual: la zapatilla de 30 € se rompe a los 3 meses; la de 90 dura 24 meses y la barra de lo que cuesta al mes
// queda casi tres veces más corta. «COSTE POR USO» como fracción PRECIO / USOS. Punto 1: los usos que ruedan y la semana
// sin ningún día encendido. Punto 2: colchón, zapatos y silla; 120 € que se convierten en menos de 20 céntimos al día en
// 730 días. Punto 3: el traje de la boda, USOS: 1 y la barra entera en rojo. Cierre: resumen y envío.
// Regla 20: «Las baratas, que son iguales.» va en bocadillo del muñeco durante el gancho; la voz solo narra.
// Cuentas: 30 € / 3 meses = 10 €/mes; 90 € / 24 meses = 3,75 €/mes (×2,7); 120 € / 730 días ≈ 0,16 €/día.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
const AM = '#e6ce46', GRIS = '#9a9c9b', ROJO = '#e4574f', CLARO = '#c9ccca';
const YX = -370, TALLA = 430;
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

// ---------- objetos propios ----------
// zapatilla de perfil; rota 0..1 abre una grieta en la suela
E.tipo('zapa', (c, o, t) => {
  const col = o.col || '#e9ebea', r = cl(E.kf(o.rota, t, 0));
  c.fillStyle = col; c.beginPath(); c.moveTo(-80, 10); c.lineTo(-80, -40); c.quadraticCurveTo(-70, -62, -40, -60); c.lineTo(-10, -50);
  c.quadraticCurveTo(30, -30, 70, -22); c.quadraticCurveTo(90, -18, 90, 0); c.lineTo(90, 10); c.closePath(); c.fill();
  c.fillStyle = '#3a4540'; c.fillRect(-82, 6, 174, 14);
  lineaObj(c, 4, '#7d8a83'); for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-30 + i * 18, -46 + i * 6); c.lineTo(-18 + i * 18, -36 + i * 6); c.stroke(); }
  if (r > 0) { lineaObj(c, 6, ROJO); c.beginPath(); c.moveTo(10, 20); c.lineTo(18, 4 - 20 * r); c.lineTo(4, -14 * r - 8); c.lineTo(14, -40 * r); c.stroke(); }
});
// fracción: numerador, raya y denominador (p 0..3)
E.tipo('fraccion', (c, o, t) => {
  const p = E.kf(o.p, t, 0), W = o.w || 260;
  if (p > 0) { c.save(); c.globalAlpha *= cl(p); texto(c, o.arriba, 0, -48, 44, AM, 700, 'center', false, 'middle', 3); c.restore(); }
  if (p > 1) { lineaObj(c, 7, CLARO); c.beginPath(); c.moveTo(-W / 2, 0); c.lineTo(-W / 2 + W * cl(p - 1), 0); c.stroke(); }
  if (p > 2) { c.save(); c.globalAlpha *= cl(p - 2); texto(c, o.abajo, 0, 48, 44, CLARO, 700, 'center', false, 'middle', 3); c.restore(); }
});
// traje en percha
E.tipo('traje', (c, o, t) => {
  lineaObj(c, 5, '#7d8a83'); c.beginPath(); c.moveTo(0, -110); c.lineTo(0, -95); c.moveTo(-70, -70); c.lineTo(0, -95); c.lineTo(70, -70); c.stroke();
  c.fillStyle = '#3a4540'; c.beginPath(); c.moveTo(-70, -70); c.lineTo(-25, -80); c.lineTo(0, -20); c.lineTo(25, -80); c.lineTo(70, -70); c.lineTo(80, 90); c.lineTo(-80, 90); c.closePath(); c.fill();
  c.fillStyle = '#e9ebea'; c.beginPath(); c.moveTo(-25, -80); c.lineTo(0, -20); c.lineTo(25, -80); c.closePath(); c.fill();
  c.fillStyle = AM; c.beginPath(); c.moveTo(-6, -66); c.lineTo(6, -66); c.lineTo(10, -20); c.lineTo(0, -10); c.lineTo(-10, -20); c.closePath(); c.fill();
});
// aspa roja que se dibuja (p 0..1)
E.tipo('cruz', (c, o, t) => {
  const r = o.r || 90, p = cl(E.kf(o.p, t, 0)); lineaObj(c, 12, ROJO);
  const a = cl(p * 2), b = cl(p * 2 - 1);
  c.beginPath(); c.moveTo(-r, -r); c.lineTo(-r + 2 * r * a, -r + 2 * r * a); c.stroke();
  if (b > 0) { c.beginPath(); c.moveTo(r, -r); c.lineTo(r - 2 * r * b, -r + 2 * r * b); c.stroke(); }
});

E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.2 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(3, 0), gap: 70, y: 360 } });

const N = [4, 6, 8].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(10, 0) - 0.1;

E.camara([
  [0, [0, -380, 1.04]], [w(0, 7), [10, -390, 1.07]], [w(1, 0), [-5, -380, 1.03]], [w(1, 8), [5, -390, 1.06]],
  [w(2, 0), [0, -380, 1.03]], [w(2, 8), [-5, -390, 1.06]], [w(3, 0), [0, -385, 1.04]],
  [N[0].T, [5, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(5, 0), [10, -385, 1.04]], [w(5, 9), [-10, -385, 1.06]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(7, 0), [-10, -385, 1.04]], [w(7, 10), [10, -390, 1.06]], [w(7, 20), [-5, -385, 1.05]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(9, 0), [-10, -385, 1.04]], [w(9, 8), [10, -390, 1.07]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// ---------- gancho ----------
// 0: Te(0) compras(1) unas(2) zapatillas(3) de(4) 30(5) euros(6) y(7) a(8) los(9) tres(10) meses(11) se(12) rompen(13)
// 1: Las(0) de(1) 90(2) te(3) habrían(4) durado(5) dos(6) años(7) Las(8) baratas(9) te(10) han(11) salido(12) casi(13) tres(14) veces(15) más(16) caras(17)
// 2: Se(0) llama(1) coste(2) por(3) uso(4) lo(5) que(6) pagas(7) dividido(8) entre(9) las(10) veces(11) que(12) lo(13) usas(14)
// 3: Tres(0) reglas(1) para(2) aplicarlo(3)
E.figura('yo', { t0: 0, t1: N[0].T, sale: 0.25, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(0, 1), 'coger'], [w(0, 13), 'manos_cabeza'], [w(1, 0), 'pensar'], [w(1, 8), 'encoger'],
    [w(2, 0), 'senalar'], [w(2, 8), 'pensar'], [w(3, 0), 'senalar']],
  sonrisa: [[0, 0.8], [w(0, 13), -1.2], [w(1, 0), -0.2], [w(1, 13), -0.8], [w(2, 0), 0.4], [w(3, 0), 0.8]] });
E.obj('boca', 'bocadillo', { t0: w(0, 2), t1: w(0, 12), sale: 0.2, x: -150, y: -480, w: 280, h: 70, texto: 'Las baratas, que son iguales.', size: 22, pop: true,
  on: [[w(0, 2), 0], [w(0, 2) + 0.3, 1]], caja: [-140, -35, 280, 96] });
E.obj('zapa0', 'zapa', { t0: w(0, 3), t1: w(1, 8), sale: 0.2, x: 40, y: -230, pop: true, rota: [[w(0, 13), 0], [w(0, 13) + 0.3, 1, 'out']], caja: [-85, -65, 180, 90] });
E.obj('p30', 'contador', { t0: w(0, 5), t1: w(1, 8), sale: 0.2, x: 40, y: -350, size: 50, suf: ' €', miles: false, pop: true, v: [[w(0, 5), 0], [w(0, 6) + 0.3, 30, 'out']], caja: [-80, -28, 160, 56] });
E.obj('m3', 'contador', { t0: w(0, 9), t1: w(1, 8), sale: 0.2, x: 40, y: -110, size: 40, suf: ' MESES', miles: false, col: ROJO, pop: true, v: [[w(0, 9), 0], [w(0, 11) + 0.3, 3, 'out']], caja: [-110, -24, 220, 48] });
E.sfx(w(0, 5), 'fill'); E.temblor(w(0, 13), 9, 0.3); E.golpe(w(0, 13), 0.05);
// «Las de 90 te habrían durado dos años… casi tres veces más caras»
E.obj('zapa1', 'zapa', { t0: w(1, 1), t1: w(2, 0), sale: 0.2, x: 300, y: -230, col: AM, pop: true, caja: [-85, -65, 180, 90] });
E.obj('p90', 'contador', { t0: w(1, 2), t1: w(1, 8), sale: 0.2, x: 300, y: -350, size: 50, suf: ' €', miles: false, pop: true, v: [[w(1, 2), 0], [w(1, 2) + 0.4, 90, 'out']], caja: [-80, -28, 160, 56] });
E.obj('m24', 'contador', { t0: w(1, 5), t1: w(2, 0), sale: 0.2, x: 300, y: -110, size: 40, suf: ' MESES', miles: false, pop: true, v: [[w(1, 5), 0], [w(1, 7) + 0.4, 24, 'out']], caja: [-110, -24, 220, 48] });
E.sfx(w(1, 2), 'fill'); E.sfx(w(1, 5), 'fill');
E.obj('rMes1', 'rotulo', { t0: w(1, 8), t1: w(2, 0), sale: 0.2, x: 150, y: -470, texto: 'CADA MES TE CUESTAN', size: 28, col: CLARO, peso: 700, pop: true, caja: [-185, -17, 370, 34] });
E.obj('bBar1', 'barra', { t0: w(1, 8), t1: w(2, 0), sale: 0.2, x: 40, y: -400, w: 200, h: 44, pop: true, f: [[w(1, 9), 0], [w(1, 11) + 0.3, 1, 'out']], caja: [-100, -22, 200, 44] });
E.obj('bBue1', 'barra', { t0: w(1, 8), t1: w(2, 0), sale: 0.2, x: 300, y: -400, w: 200, h: 44, pop: true, f: [[w(1, 9), 0], [w(1, 11) + 0.3, 0.37, 'out']], caja: [-100, -22, 200, 44] });
E.obj('x3', 'rotulo', { t0: w(1, 13), t1: w(2, 0), sale: 0.2, x: 40, y: -330, texto: 'CASI ×3', size: 40, col: ROJO, peso: 700, pop: true, caja: [-95, -24, 190, 48] });
E.sfx(w(1, 9), 'fill'); E.golpe(w(1, 14), 0.05); E.destello(w(1, 14), 0.08);
// «coste por uso: lo que pagas dividido entre las veces que lo usas»
E.obj('cpu2', 'rotulo', { t0: w(2, 2), t1: w(3, 0), sale: 0.2, x: 140, y: -470, texto: 'COSTE POR USO', size: 42, col: AM, peso: 700, pop: true, caja: [-200, -25, 400, 50] });
E.obj('ch2', 'chispas', { t0: w(2, 4), t1: w(2, 4) + 0.8, x: 140, y: -470, r0: 220, r1: 320, inspeccion: false });
E.golpe(w(2, 4), 0.05); E.destello(w(2, 4), 0.1);
E.obj('frac2', 'fraccion', { t0: w(2, 6), t1: w(3, 0), sale: 0.2, x: 140, y: -300, arriba: 'LO QUE PAGAS', abajo: 'VECES QUE LO USAS', w: 420,
  p: [[w(2, 6), 0], [w(2, 7) + 0.3, 1], [w(2, 8), 1], [w(2, 9) + 0.2, 2, 'out'], [w(2, 11), 2], [w(2, 13) + 0.3, 3]], caja: [-230, -80, 460, 160] });
E.sfx(w(2, 7), 'fill'); E.sfx(w(2, 11), 'fill');
// «Tres reglas»
[0, 1, 2].forEach(i => { const a = w(3, 0) + 0.3 + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 30 + i * 120, y: -440, r: 40, n: '€', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 0.4]], caja: [-40, -40, 80, 80] }); });
E.destello(wf(3, -1), 0.12);

// ---------- 1 · calcula cuántas veces lo vas a usar ----------
// 4: La(0) primera(1) calcula(2) cuántas(3) veces(4) lo(5) vas(6) a(7) usar(8) antes(9) de(10) pagar(11)
// 5: Si(0) no(1) sabes(2) cuándo(3) te(4) lo(5) vas(6) a(7) poner(8) ya(9) tienes(10) la(11) respuesta(12)
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'preg1' });
E.figura('yo1', { t0: N[0].S - 0.1, t1: fin(1), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(4, 2), 'pensar'], [w(4, 9), 'senalar'], [w(5, 0), 'encoger'], [w(5, 9), 'senalar']],
  sonrisa: [[0, 0.4], [w(4, 2), 0], [w(4, 9), 0.6], [w(5, 0), -0.6], [w(5, 9), 0.6]] });
E.obj('preg1', 'rotulo', { t0: N[0].S - 0.1, t1: fin(1), x: 150, y: -460, texto: '¿CUÁNTOS USOS?', size: 42, col: AM, peso: 700, pop: true, sobrevive: true, caja: [-205, -25, 410, 50] });
E.obj('usos1', 'contador', { t0: w(4, 3), t1: fin(1), sale: 0.2, x: 150, y: -370, size: 56, pre: 'USOS: ', miles: false, pop: true, v: [[w(4, 3), 0], [w(4, 8) + 0.3, 100, 'out'], [w(5, 0), 100], [w(5, 3) + 0.3, 0, 'inout']], caja: [-150, -32, 300, 64] });
E.sfx(w(4, 3), 'fill');
E.obj('sem1', 'dias', { t0: w(5, 2), t1: fin(1), sale: 0.2, x: 120, y: -260, gap: 66, luz: -1, pop: true, caja: [-235, -34, 470, 68] });
E.obj('cuando1', 'rotulo', { t0: w(5, 3), t1: fin(1), sale: 0.2, x: 120, y: -180, texto: '¿CUÁNDO?', size: 36, col: ROJO, peso: 700, pop: true, caja: [-95, -21, 190, 42] });
E.obj('no1', 'rotulo', { t0: w(5, 10), t1: fin(1), sale: 0.2, x: 120, y: -100, texto: 'NO LO COMPRES', size: 34, col: AM, peso: 700, pop: true, caja: [-150, -20, 300, 40] });
E.temblor(w(5, 3), 6, 0.25); E.golpe(w(5, 10), 0.04); E.destello(w(5, 12), 0.08);

// ---------- 2 · gasta más en lo de cada día ----------
// 6: La(0) segunda(1) gasta(2) más(3) en(4) lo(5) de(6) cada(7) día(8)
// 7: El(0) colchón(1) los(2) zapatos(3) la(4) silla(5) en(6) la(7) que(8) trabajas(9) Unos(10) zapatos(11) de(12) 120(13) euros(14) que(15) te(16) pones(17) a(18) diario(19) salen(20) a(21) menos(22) de(23) 20(24) céntimos(25) al(26) día(27) en(28) dos(29) años(30)
E.numero(2, N[1].T, N[1].S, { desde: 'preg1', hacia: 'preg2' });
E.figura('yo2', { t0: N[1].S - 0.1, t1: fin(2), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(6, 2), 'senalar'], [w(7, 0), 'ofrecer'], [w(7, 10), 'senalar'], [w(7, 20), 'pensar'], [w(7, 25), 'celebrar']],
  sonrisa: [[0, 0.4], [w(6, 2), 0.8], [w(7, 20), 0.4], [w(7, 25), 1.5]] });
E.obj('preg2', 'rotulo', { t0: N[1].S - 0.1, t1: fin(2), x: 150, y: -460, texto: 'LO DE CADA DÍA', size: 42, col: AM, peso: 700, pop: true, sobrevive: true, caja: [-205, -25, 410, 50] });
['COLCHÓN', 'ZAPATOS', 'SILLA'].forEach((s, i) => E.obj('c2' + i, 'rotulo', { t0: w(7, 1 + i * 2), t1: w(7, 10), sale: 0.2, x: 150, y: -370 + i * 70, texto: s, size: 36, col: CLARO, peso: 700, pop: true, caja: [-100, -21, 200, 42] }));
E.sfx(w(7, 1), 'fill');
E.obj('z120', 'contador', { t0: w(7, 10), t1: fin(2), sale: 0.2, x: 150, y: -370, size: 50, pre: 'ZAPATOS: ', suf: ' €', miles: false, pop: true, v: [[w(7, 12), 0], [w(7, 14) + 0.3, 120, 'out']], caja: [-185, -28, 370, 56] });
E.obj('dias2', 'contador', { t0: w(7, 17), t1: fin(2), sale: 0.2, x: 150, y: -290, size: 40, suf: ' DÍAS', miles: false, pop: true, v: [[w(7, 17), 0], [w(7, 19) + 0.4, 730, 'out']], caja: [-110, -24, 220, 48] });
E.obj('bDia2', 'barra', { t0: w(7, 17), t1: fin(2), sale: 0.2, x: 150, y: -230, w: 380, h: 40, pop: true, f: [[w(7, 17), 0], [w(7, 30) + 0.3, 1, 'lin']], caja: [-190, -20, 380, 40] });
E.obj('cent2', 'contador', { t0: w(7, 20), t1: fin(2), sale: 0.2, x: 150, y: -140, size: 56, pre: '< ', suf: ' CÉNT./DÍA', miles: false, pop: true, v: [[w(7, 21), 120], [w(7, 25) + 0.3, 20, 'out']], barrido: [w(7, 27)], caja: [-210, -32, 420, 64] });
E.sfx(w(7, 12), 'fill'); E.sfx(w(7, 17), 'fill'); E.sfx(w(7, 21), 'fill'); E.golpe(w(7, 25) + 0.3, 0.04);

// ---------- 3 · lo que vas a usar una vez, alquílalo ----------
// 8: La(0) tercera(1) lo(2) que(3) vas(4) a(5) usar(6) una(7) vez(8) alquílalo(9) o(10) pídelo(11) prestado(12)
// 9: Un(0) traje(1) que(2) compras(3) para(4) una(5) boda(6) lo(7) pagas(8) entero(9) por(10) un(11) solo(12) día(13)
E.numero(3, N[2].T, N[2].S, { desde: 'preg2', hacia: 'preg3' });
E.figura('yo3', { t0: N[2].S - 0.1, t1: TC, sale: 0.2, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(8, 2), 'senalar'], [w(8, 9), 'ofrecer'], [w(9, 0), 'pensar'], [w(9, 7), 'encoger'], [w(9, 12), 'manos_cabeza']],
  sonrisa: [[0, 0.4], [w(8, 9), 0.8], [w(9, 0), 0], [w(9, 7), -0.6], [w(9, 12), -1]] });
E.obj('preg3', 'rotulo', { t0: N[2].S - 0.1, t1: TC, x: 150, y: -460, texto: 'UNA VEZ: ALQUÍLALO', size: 38, col: AM, peso: 700, pop: true, sobrevive: true, caja: [-230, -23, 460, 46] });
E.obj('traje3', 'traje', { t0: w(8, 4), t1: TC, sale: 0.2, x: 20, y: -250, pop: true, caja: [-85, -115, 170, 210] });
E.sfx(w(8, 4), 'whoosh');
E.obj('alq3', 'rotulo', { t0: w(8, 9), t1: w(9, 4), sale: 0.2, x: 280, y: -370, texto: 'ALQUILA', size: 34, col: AM, peso: 700, pop: true, caja: [-85, -20, 170, 40] });
E.obj('pre3', 'rotulo', { t0: w(8, 11), t1: w(9, 4), sale: 0.2, x: 280, y: -300, texto: 'O PIDE', size: 30, col: CLARO, peso: 700, pop: true, caja: [-65, -18, 130, 36] });
E.sfx(w(8, 9), 'fill');
E.obj('boda3', 'rotulo', { t0: w(9, 5), t1: TC, sale: 0.2, x: 280, y: -370, texto: 'BODA', size: 34, col: CLARO, peso: 700, pop: true, caja: [-55, -20, 110, 40] });
E.obj('uso3', 'contador', { t0: w(9, 7), t1: TC, sale: 0.2, x: 280, y: -290, size: 44, pre: 'USOS: ', miles: false, col: ROJO, pop: true, v: [[w(9, 7), 0], [w(9, 12) + 0.2, 1, 'lin']], caja: [-110, -26, 220, 52] });
E.obj('rPag3', 'rotulo', { t0: w(9, 8), t1: TC, sale: 0.2, x: 280, y: -210, texto: 'PAGAS', size: 26, col: CLARO, peso: 700, pop: true, caja: [-55, -16, 110, 32] });
E.obj('bPag3', 'barra', { t0: w(9, 8), t1: TC, sale: 0.2, x: 280, y: -160, w: 220, h: 40, pop: true, f: [[w(9, 8), 0], [w(9, 9) + 0.4, 1, 'out']], caja: [-110, -20, 220, 40] });
E.obj('cr3', 'cruz', { t0: w(9, 12), t1: TC, sale: 0.2, x: 20, y: -250, r: 70, p: [[w(9, 12), 0], [w(9, 13) + 0.3, 1, 'out']], inspeccion: false });
E.sfx(w(9, 8), 'fill'); E.golpe(w(9, 13), 0.05);

// ---------- cierre: resumen y envío ----------
// 10: Barato(0) no(1) es(2) lo(3) que(4) cuesta(5) poco(6) es(7) lo(8) que(9) se(10) usa(11) mucho(12)
// 11: Mándaselo(0) a(1) ese(2) amigo(3) que(4) tiene(5) ropa(6) con(7) la(8) etiqueta(9) puesta(10)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(10, 4), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, items: ['Cuenta los usos', 'Lo de cada día', 'Una vez: alquila'], gap: 280,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [wf(10, -1)], caja: [-410, -60, 820, 200] });
E.obj('confC', 'confeti', { t0: w(10, 7), t1: w(10, 7) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(w(10, 7), 0.22); E.golpe(w(10, 7), 0.04);
E.figura('yoF', { t0: w(11, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(11, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(11, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(11, 10)], vuelo: [[wf(11, -1), 0], [wf(11, -1) + 0.5, 1, 'in']] });
