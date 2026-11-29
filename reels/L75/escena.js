// L75 · El efecto del dígito izquierdo (estilo B; reglas 15, 20, 21, 24)
// Idea visual: dos pilas de monedas bajo «9,99 €» y «10 €»: la primera parece mucho más baja y, al decir «un céntimo»,
// sube hasta quedar igual. El 9,99 se lee en fichas de izquierda a derecha y solo la primera cifra se queda encendida.
// Tres reglas: redondear hacia arriba (el 19,95 sube a un contador que rueda hasta 20 €), sumar el total (tres cosas de
// 9,99 se marcan y el total rueda hasta 30 €) y redondear al millar (la etiqueta del coche rueda de 19.900 € a 20.000 €).
// Regla 20: «No llega ni a diez.» va en bocadillo del muñeco durante el gancho; la voz solo narra.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.25 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(3, 0), gap: 70, y: 360 } });

// «La primera: // …» → T en «La», S en la primera palabra del punto
const N = [4, 6, 8].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(10, 0) - 0.1;   // resumen
const AM = '#e6ce46';
const ROJO = '#e4574f';
const GRIS = '#9a9c9b';

E.camara([
  [0, [0, -380, 1.04]], [w(0, 5), [10, -385, 1.06]], [w(0, 12), [-15, -390, 1.07]], [w(1, 0), [0, -380, 1.02]], [w(1, 8), [-10, -385, 1.04]],
  [w(1, 16), [15, -390, 1.06]], [w(2, 0), [0, -380, 1.02]], [w(2, 7), [10, -385, 1.05]], [w(3, 0), [0, -385, 1.03]], [N[0].T, [10, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(5, 0), [15, -385, 1.04]], [w(5, 4), [-10, -385, 1.05]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(7, 0), [-15, -385, 1.04]], [w(7, 5), [15, -385, 1.05]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(9, 0), [-10, -385, 1.04]], [w(9, 6), [10, -385, 1.05]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// ---------- gancho ----------
// 0: 9,99(0) euros(1) te(2) parece(3) mucho(4) menos(5) que(6) diez(7) y(8) la(9) diferencia(10) es(11) un(12) céntimo(13)   [bocadillo «No llega ni a diez.»]
// dos pilas de monedas: la del 9,99 se ve baja («mucho menos»), la del 10 alta; «un céntimo»: la primera sube y quedan iguales
const PA = 40, PB = 320;
E.figura('yo', { t0: 0, t1: w(1, 0), sale: 0.25, x: -340, cara: true,
  poses: [[0, 'senalar'], [w(0, 3), 'pensar'], [w(0, 6), 'celebrar'], [w(0, 8), 'de_pie'], [w(0, 10), 'senalar'], [w(0, 13), 'manos_cabeza']],
  sonrisa: [[0, 0.8], [w(0, 6), 1.5], [w(0, 10), 0.2], [w(0, 13), -1.2]] });
E.obj('bocaH', 'bocadillo', { t0: 0.2, t1: w(0, 10), sale: 0.2, x: -150, y: -490, w: 310, h: 76, texto: 'No llega ni a diez.', size: 28, pop: true,
  on: [[0.2, 0], [0.7, 1]], caja: [-155, -38, 310, 102] });
E.obj('precioA', 'rotulo', { t0: 0, t1: w(1, 0), sale: 0.25, x: PA, y: -330, texto: '9,99 €', size: 56, col: AM, peso: 700, caja: [-110, -30, 220, 60] });
E.obj('precioB', 'rotulo', { t0: w(0, 6) - 0.15, t1: w(1, 0), sale: 0.25, x: PB, y: -330, texto: '10 €', size: 56, col: GRIS, peso: 700, pop: true, caja: [-80, -30, 160, 60] });
E.obj('pilaA', 'pila', { t0: 0, t1: w(1, 0), sale: 0.25, x: PA, n: 10, w: 150, hh: 24, refl: true,
  k: [[0, 2], [w(0, 3), 5, 'out'], [w(0, 12), 5], [wf(0, -1) + 0.2, 9.99, 'inout']], barrido: [wf(0, -1) + 0.25], caja: [-75, -220, 150, 220] });
E.obj('pilaB', 'pila', { t0: w(0, 6) - 0.15, t1: w(1, 0), sale: 0.25, x: PB, n: 10, w: 150, hh: 24, refl: true, luz: 0.55,
  k: [[0, 0], [w(0, 7) + 0.3, 10, 'out']], caja: [-75, -220, 150, 220] });
E.sfx(0.1, 'fill'); E.sfx(w(0, 6), 'fill');
E.obj('menos', 'rotulo', { t0: w(0, 4), t1: w(0, 10), sale: 0.2, x: PA, y: -270, texto: 'MUCHO MENOS', size: 24, col: GRIS, pop: true, caja: [-90, -14, 180, 28] });
E.temblor(w(0, 5), 8, 0.3);
E.obj('centimo', 'rotulo', { t0: w(0, 12), t1: w(1, 0), sale: 0.2, x: 180, y: -470, texto: 'UN CÉNTIMO', size: 36, col: AM, peso: 700, pop: true, caja: [-130, -20, 260, 40] });
E.obj('chH', 'chispas', { t0: wf(0, -1) + 0.2, t1: wf(0, -1) + 1.0, x: 180, y: -470, r0: 110, r1: 210, inspeccion: false });
E.golpe(w(0, 13), 0.05); E.destello(w(0, 13), 0.15); E.sfx(w(0, 13), 'thud');

// 1: Se(0) llama(1) efecto(2) del(3) dígito(4) izquierdo(5) leemos(6) de(7) izquierda(8) a(9) derecha(10) y(11) nos(12) quedamos(13) con(14) la(15) primera(16) cifra(17)
// el 9,99 en fichas: se encienden de izquierda a derecha y solo la primera se queda encendida (y crece)
E.figura('yo1', { t0: w(1, 0) - 0.05, t1: w(2, 0), sale: 0.25, x: -360, cara: true,
  poses: [[0, 'de_pie'], [w(1, 1), 'senalar'], [w(1, 6), 'pensar'], [w(1, 8), 'senalar'], [w(1, 12), 'encoger'], [w(1, 16), 'senalar']],
  sonrisa: [[0, 0.3], [w(1, 2), 0.8], [w(1, 6), 0.2], [w(1, 12), -0.4], [w(1, 16), 0.6]] });
E.obj('rotEfecto', 'rotulo', { t0: w(1, 2) - 0.1, t1: w(2, 0), sale: 0.25, x: 120, y: -470, texto: 'EFECTO DEL DÍGITO IZQUIERDO', size: 28, col: AM, peso: 700, pop: true, caja: [-250, -18, 500, 36] });
E.obj('chEf', 'chispas', { t0: w(1, 5), t1: w(1, 5) + 0.8, x: 120, y: -470, r0: 150, r1: 260, inspeccion: false });
E.golpe(w(1, 5), 0.04);
const FX = [-70, 70, 210], FY = -250;
const barre = w(1, 8);
[0, 1, 2].forEach(i => {
  const a = barre + i * 0.28;
  E.obj('ficha' + i, 'pieza', { t0: w(1, 0) + 0.1 + i * 0.12, t1: w(2, 0), sale: 0.25, x: FX[i], y: FY, r: 55, texto: '9', pop: true,
    on: i === 0 ? [[0, 0], [a, 0], [a + 0.15, 1]] : [[0, 0], [a, 0], [a + 0.15, 1], [w(1, 13), 1], [w(1, 16), 0.0, 'inout']],
    s: i === 0 ? [[0, 1], [w(1, 16), 1], [w(1, 16) + 0.3, 1.2, 'back']] : [[0, 1], [w(1, 13), 1], [w(1, 16), 0.85, 'inout']],
    luz: i === 0 ? 1 : [[0, 1], [w(1, 13), 1], [w(1, 16), 0.45]], caja: [-55, -55, 110, 110] });
});
E.obj('coma', 'rotulo', { t0: w(1, 0) + 0.2, t1: w(2, 0), sale: 0.25, x: 0, y: FY + 40, texto: ',', size: 60, col: GRIS, peso: 700, caja: [-10, -20, 20, 40] });
E.obj('flechaL', 'flecha', { t0: barre - 0.1, t1: w(2, 0), sale: 0.25, de: [-130, -150], hasta: [270, -150], curva: 0, p: [[barre - 0.1, 0], [barre + 0.7, 1, 'inout']], caja: [-130, -175, 400, 50] });
E.sfx(barre, 'whoosh');
E.obj('primera', 'rotulo', { t0: w(1, 16) - 0.05, t1: w(2, 0), sale: 0.2, x: -70, y: -365, texto: 'LA PRIMERA', size: 24, col: AM, pop: true, caja: [-85, -14, 170, 28] });
E.obj('pulsoF', 'pulso', { t0: w(1, 16) + 0.3, t1: w(1, 16) + 0.9, x: -70, y: FY, r0: 60, r1: 150, inspeccion: false });
E.temblor(w(1, 17), 8, 0.3);

// 2: Por(0) eso(1) casi(2) nada(3) cuesta(4) veinte(5) euros(6) y(7) casi(8) todo(9) cuesta(10) 19,95(11)
// estantería: un único 20 € gris; luego todas las etiquetas pasan a 19,95 €
E.figura('yo2', { t0: w(2, 0) - 0.05, t1: w(3, 0) + 0.1, sale: 0.2, x: [[0, -380], [w(2, 2), -380], [w(2, 6), -330, 'inout']], cara: true,
  poses: [[0, 'de_pie'], [w(2, 2), 'andar'], [w(2, 6), 'senalar'], [w(2, 8), 'pensar'], [w(2, 11), 'manos_cabeza']],
  sonrisa: [[0, 0.3], [w(2, 6), 0.4], [w(2, 8), 0], [w(2, 11), -1]] });
const SX = [-80, 130, 340], SH = [120, 170, 140];
SX.forEach((x, i) => {
  E.obj('prod' + i, 'bloques', { t0: w(2, 0) + 0.05 + i * 0.12, t1: w(3, 0) + 0.1, sale: 0.2, x, y: -SH[i] / 2, n: 1, w: 130, h: SH[i], pop: true, refl: true, caja: [-65, -SH[i] / 2, 130, SH[i]] });
  const a = w(2, 9) + i * 0.15;
  E.obj('tag' + i, 'rotulo', { t0: i === 1 ? w(2, 4) - 0.1 : a, t1: w(3, 0) + 0.1, sale: 0.2, x, y: -SH[i] - 50, size: 32, peso: 700, pop: true,
    texto: i === 1 ? [[0, '20 €'], [a, '19,95 €']] : '19,95 €', col: AM, luz: i === 1 ? [[0, 0.5], [a, 0.5], [a + 0.1, 1]] : 1, caja: [-70, -18, 140, 36] });
});
E.obj('casiNada', 'rotulo', { t0: w(2, 3) - 0.1, t1: w(2, 8), sale: 0.2, x: 130, y: -470, texto: 'CASI NADA', size: 28, col: GRIS, pop: true, caja: [-90, -16, 180, 32] });
E.obj('casiTodo', 'rotulo', { t0: w(2, 9) - 0.1, t1: w(3, 0) + 0.1, sale: 0.2, x: 130, y: -470, texto: 'CASI TODO', size: 28, col: AM, pop: true, caja: [-90, -16, 180, 32] });
E.temblor(w(2, 11), 10, 0.35); E.destello(w(2, 11), 0.1);

// 3: Tres(0) reglas(1) para(2) que(3) la(4) etiqueta(5) no(6) te(7) engañe(8)
E.figura('yo3', { t0: w(3, 0) - 0.05, t1: fin(0), x: -340, cara: true,
  poses: [[0, 'de_pie'], [w(3, 0), 'senalar'], [w(3, 4), 'pensar'], [w(3, 6), 'ofrecer'], [wf(3, -1), 'celebrar']],
  sonrisa: [[0, 0.4], [w(3, 4), 0.1], [w(3, 6), 0.8], [wf(3, -1), 1.4]] });
E.obj('tag3', 'rotulo', { t0: w(3, 4) - 0.1, t1: N[0].T, sale: 0.2, x: 130, y: -250, texto: '19,95 €', size: 44, col: GRIS, peso: 700, pop: true,
  luz: [[0, 1], [w(3, 8), 1], [wf(3, -1) + 0.2, 0.5]], caja: [-100, -26, 200, 52] });
E.temblor(w(3, 8), 8, 0.3);
[0, 1, 2].forEach(i => { const a = w(3, 0) + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 30 + i * 100, y: -470, r: 32, n: '?', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 0.4]], caja: [-32, -32, 64, 64] }); });
E.destello(wf(3, -1), 0.12);

// ---------- 1 · redondea siempre hacia arriba ----------
// 4: La(0) primera(1) redondea(2) siempre(3) hacia(4) arriba(5)
// 5: 19,95(0) son(1) veinte(2) Dilo(3) así(4) antes(5) de(6) decidir(7)
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'arriba' });
E.figura('yoP1', { t0: N[0].S - 0.1, t1: fin(1), x: -355, cara: true,
  poses: [[0, 'de_pie'], [w(4, 2), 'levantar'], [w(4, 5), 'senalar'], [w(5, 0), 'pensar'], [w(5, 2), 'celebrar'], [w(5, 3), 'ofrecer'], [w(5, 6), 'pensar'], [wf(5, -1), 'senalar']],
  sonrisa: [[0, 0.3], [w(4, 2), 0.8], [w(5, 0), 0.2], [w(5, 2), 1.5], [w(5, 3), 0.8], [w(5, 6), 0.3], [wf(5, -1), 1.2]] });
E.obj('arriba', 'relleno', { t0: N[0].S - 0.1, t1: fin(1), x: 130, y: -120, w: 340, h: 44, pop: true, rotulo: 'HACIA ARRIBA',
  f: [[w(4, 3), 0], [wf(4, -1) + 0.2, 1, 'out']], barrido: [wf(4, -1) + 0.25], caja: [-170, -56, 340, 78] });
E.sfx(w(4, 3), 'fill');
E.obj('p1950', 'rotulo', { t0: w(5, 0) - 0.1, t1: fin(1), x: 130, y: -240, texto: '19,95 €', size: 40, col: GRIS, peso: 700, pop: true, caja: [-90, -24, 180, 48] });
E.obj('flechaA', 'flecha', { t0: w(5, 0), t1: fin(1), de: [250, -240], hasta: [250, -420], curva: -0.35, p: [[w(5, 0), 0], [w(5, 2), 1, 'inout']], caja: [200, -425, 90, 190] });
E.obj('veinte', 'contador', { t0: w(5, 1) - 0.05, t1: fin(1), x: 110, y: -440, size: 90, suf: ' €', miles: false, pop: true, sobrevive: true, r: 70,
  v: [[w(5, 1), 0], [w(5, 2) + 0.4, 20, 'out']], barrido: [w(5, 2) + 0.45], caja: [-110, -50, 220, 100] });
E.obj('chV', 'chispas', { t0: w(5, 2) + 0.4, t1: w(5, 2) + 1.2, x: 110, y: -440, r0: 100, r1: 190, inspeccion: false });
E.golpe(w(5, 2) + 0.4, 0.04);
// «Dilo así antes de decidir»: el muñeco lo dice (bocadillo sin texto) y se marca una casilla
E.obj('bocaP1', 'bocadillo', { t0: w(5, 3), t1: fin(1) - 0.1, sale: 0.2, x: -230, y: -480, w: 130, h: 64, on: 1, pop: true, caja: [-65, -32, 130, 90] });
E.obj('decide', 'lista', { t0: w(5, 5) - 0.1, t1: fin(1), x: 380, y: -240, n: 1, w: 150, gap: 70, pop: true, p: [[wf(5, -1) - 0.2, 0], [wf(5, -1) + 0.2, 1, 'out']], brillo: [[wf(5, -1) - 0.2, 0], [wf(5, -1) + 0.3, 1]], caja: [-75, -20, 150, 40] });
E.destello(wf(5, -1) + 0.1, 0.1);

// ---------- 2 · suma el total ----------
// 6: La(0) segunda(1) suma(2) el(3) total(4) no(5) los(6) precios(7) sueltos(8)
// 7: Tres(0) cosas(1) de(2) 9,99(3) son(4) treinta(5) euros(6) no(7) veintitantos(8)
E.numero(2, N[1].T, N[1].S, { desde: 'veinte', hacia: 'total' });
E.figura('yoP2', { t0: N[1].S - 0.1, t1: fin(2), x: -370, cara: true,
  poses: [[0, 'de_pie'], [w(6, 2), 'coger'], [w(6, 5), 'encoger'], [w(7, 0), 'senalar'], [w(7, 4), 'pensar'], [w(7, 5), 'celebrar'], [w(7, 7), 'senalar']],
  sonrisa: [[0, 0.3], [w(6, 2), 0.8], [w(6, 5), -0.2], [w(7, 0), 0.5], [w(7, 5), 1.5], [w(7, 7), 0.6]] });
const CX = [-120, 60, 240];
E.obj('cosas', 'bloques', { t0: N[1].S - 0.05, t1: fin(2), x: 60, y: -55, n: 3, w: 480, h: 110, pop: true, refl: true,
  parte: [[N[1].S, 0], [w(6, 5), 0], [w(6, 7) + 0.3, 1, 'inout']], hechos: [[w(7, 0), 0], [w(7, 3) + 0.3, 3, 'lin']], caja: [-240, -65, 480, 130] });
E.sfx(w(7, 0), 'fill');
E.obj('sueltos', 'rotulo', { t0: w(6, 7) - 0.1, t1: w(7, 0), sale: 0.2, x: 60, y: -175, texto: 'PRECIOS SUELTOS', size: 26, col: GRIS, pop: true, caja: [-120, -15, 240, 30] });
CX.forEach((x, i) => { const a = w(7, 1) + i * 0.2;
  E.obj('pr' + i, 'rotulo', { t0: a, t1: fin(2), x, y: -175, texto: '9,99 €', size: 30, col: GRIS, peso: 700, pop: true, caja: [-62, -17, 124, 34] }); });
E.obj('total', 'relleno', { t0: N[1].S - 0.05, t1: fin(2), x: 60, y: -290, w: 420, h: 44, pop: true, rotulo: 'EL TOTAL',
  f: [[w(6, 3), 0], [w(6, 4) + 0.4, 0.3, 'out'], [w(7, 1), 0.3], [w(7, 4), 1, 'inout']], caja: [-210, -56, 420, 78] });
E.sfx(w(6, 3), 'fill');
E.obj('treinta', 'contador', { t0: w(7, 4) - 0.1, t1: fin(2), x: 60, y: -440, size: 84, suf: ' €', miles: false, pop: true, sobrevive: true, r: 70,
  v: [[w(7, 4), 0], [w(7, 5) + 0.45, 30, 'out']], barrido: [w(7, 5) + 0.5], caja: [-110, -46, 220, 92] });
E.obj('chT', 'chispas', { t0: w(7, 5) + 0.45, t1: w(7, 5) + 1.25, x: 60, y: -440, r0: 100, r1: 190, inspeccion: false });
E.golpe(w(7, 5) + 0.45, 0.04);
E.obj('veinti', 'rotulo', { t0: w(7, 8) - 0.1, t1: fin(2), x: 330, y: -380, texto: 'VEINTITANTOS', size: 24, col: ROJO, pop: true, caja: [-90, -14, 180, 28] });
E.temblor(w(7, 8), 10, 0.35);

// ---------- 3 · en lo caro, redondea al millar ----------
// 8: La(0) tercera(1) en(2) lo(3) caro(4) redondea(5) al(6) millar(7)
// 9: Un(0) coche(1) de(2) 19.900(3) euros(4) es(5) un(6) coche(7) de(8) veinte(9) mil(10)
E.numero(3, N[2].T, N[2].S, { desde: 'treinta', hacia: 'millar' });
E.figura('yoP3', { t0: N[2].S - 0.1, t1: TC, x: -370, cara: true,
  poses: [[0, 'de_pie'], [w(8, 2), 'pensar'], [w(8, 5), 'levantar'], [w(9, 0), 'senalar'], [w(9, 3), 'pensar'], [w(9, 5), 'senalar'], [wf(9, -1), 'celebrar']],
  sonrisa: [[0, 0.2], [w(8, 5), 0.8], [w(9, 3), 0.1], [w(9, 5), 0.8], [wf(9, -1), 1.5]] });
// coche: carrocería y cabina en gris, ruedas amarillas
E.obj('carro', 'bloques', { t0: w(8, 2) - 0.1, t1: TC, x: 110, y: -62, n: 1, w: 320, h: 80, pop: true, refl: true, caja: [-160, -40, 320, 80] });
E.obj('cabina', 'bloques', { t0: w(8, 2), t1: TC, x: 100, y: -142, n: 1, w: 180, h: 80, pop: true, caja: [-90, -40, 180, 80] });
[0, 1].forEach(i => E.obj('rueda' + i, 'bola', { t0: w(8, 2) + 0.1, t1: TC, x: i ? 210 : 10, y: -24, r: 26, inspeccion: false }));
E.obj('caro', 'rotulo', { t0: w(8, 3), t1: w(9, 0), sale: 0.2, x: 110, y: -235, texto: 'LO CARO', size: 28, col: GRIS, pop: true, caja: [-70, -16, 140, 32] });
E.obj('millar', 'relleno', { t0: N[2].S - 0.05, t1: TC, x: 110, y: -330, w: 360, h: 44, pop: true, rotulo: 'AL MILLAR',
  f: [[w(8, 5), 0], [wf(8, -1) + 0.3, 1, 'out']], barrido: [wf(8, -1) + 0.35], caja: [-180, -56, 360, 78] });
E.sfx(w(8, 5), 'fill');
E.obj('precioC', 'etiqueta', { t0: w(9, 2), t1: TC, x: 110, y: -460, w: 420, h: 110, pop: true, miles: '.',
  on: [[0, 0], [w(9, 9), 0], [w(9, 9) + 0.3, 1]], v: [[0, 19900], [w(9, 9), 19900], [w(9, 10) + 0.4, 20000, 'inout']], caja: [-210, -55, 420, 110] });
E.obj('chC', 'chispas', { t0: w(9, 10) + 0.4, t1: w(9, 10) + 1.2, x: 110, y: -460, r0: 150, r1: 260, inspeccion: false });
E.golpe(w(9, 10) + 0.4, 0.05); E.destello(w(9, 10) + 0.4, 0.12);

// ---------- cierre: resumen y envío ----------
// 10: Un(0) céntimo(1) menos(2) en(3) la(4) etiqueta(5) no(6) es(7) un(8) euro(9) menos(10) en(11) tu(12) bolsillo(13)
// 11: Mándaselo(0) a(1) ese(2) amigo(3) que(4) dice(5) que(6) le(7) costó(8) «diecinueve(9) y(10) pico»(11)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(10, 6), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, items: ['Redondea', 'Suma el total', 'Al millar'], gap: 270,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [w(10, 9)], caja: [-400, -60, 800, 200] });
E.obj('confC', 'confeti', { t0: wf(10, -1), t1: wf(10, -1) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(wf(10, -1), 0.22); E.golpe(wf(10, -1), 0.04);
E.figura('yoF', { t0: w(11, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(11, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(11, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(11, 11)], vuelo: [[wf(11, -1), 0], [wf(11, -1) + 0.5, 1, 'in']] });
