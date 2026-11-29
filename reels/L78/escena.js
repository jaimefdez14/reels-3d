// L78 · El coste laboral (estilo B; reglas 15, 20, 21, 24)
// Idea visual: la nómina es una pila de monedas. En el gancho la empresa añade monedas (cotizaciones) y el contador rueda
// de 2.000 € a 2.600 €; luego la pila se vacía en el tarro de «tu cuenta», que solo llega a 1.600 €.
// Los tres puntos: los doce meses del bruto se encienden en cascada; Hacienda llena su tarro mes a mes (y en la renta te
// toca completarlo); la base de cotización se llena y reparte monedas a tres barras: paro, baja y pensión.
// Regla 20: «¿Y a mí por qué me llegan 1.600?» va en bocadillo del muñeco durante el gancho; la voz solo narra.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.25 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(3, 4), gap: 70, y: 360 } });

// «La primera: // …» → T en «La», S en la primera palabra del punto
const N = [4, 6, 8].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(10, 0) - 0.1;   // resumen
const ROJO = '#e4574f';
const GRIS = '#9a9c9b';
const AM = '#e6ce46';

E.camara([
  [0, [0, -380, 1.04]], [w(0, 6), [10, -385, 1.06]], [w(0, 12), [-15, -390, 1.07]], [w(1, 0), [0, -380, 1.02]], [w(1, 8), [10, -385, 1.04]],
  [wf(1, -1), [15, -390, 1.06]], [w(2, 0), [0, -380, 1.02]], [w(2, 7), [10, -385, 1.05]], [w(3, 0), [0, -380, 1.02]], [w(3, 6), [-10, -385, 1.05]],
  [N[0].T, [10, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(5, 0), [15, -385, 1.04]], [w(5, 12), [-10, -385, 1.05]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(7, 0), [-15, -385, 1.04]], [w(7, 9), [15, -385, 1.05]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(9, 0), [-10, -385, 1.03]], [w(9, 10), [10, -385, 1.05]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// monedas sueltas que vuelan de un sitio a otro (no las mide el inspector: van de paso)
const vuela = (id, a, de, hasta, dur = 0.45, r = 18) => E.obj(id, 'moneda', { t0: a, t1: a + dur + 0.08, entra: 0.06, sale: 0.12, r, n: '', libre: true, estela: 5, sfx: false, inspeccion: false,
  x: [[a, de[0]], [a + dur, hasta[0], 'inout']], y: [[a, de[1]], [a + dur * 0.5, Math.min(de[1], hasta[1]) - 60], [a + dur, hasta[1], 'in']] });

// ---------- gancho ----------
// 0: Si(0) cobras(1) 2.000(2) euros(3) brutos(4) al(5) mes(6) a(7) tu(8) empresa(9) le(10) cuestas(11) unos(12) 2.600(13)   [bocadillo «¿Y a mí por qué me llegan 1.600?»]
// fotograma 0: el muñeco y su nómina (pila) que se sigue llenando; «2.000»: el contador rueda; «empresa»: llega el jefe y
// añade monedas; «2.600»: el contador salta a 2.600 € con golpe
const PX = 180;
E.figura('yo', { t0: 0, t1: w(1, 0), sale: 0.25, x: -340, talla: 420, cara: true,
  poses: [[0, 'coger'], [w(0, 1), 'celebrar'], [w(0, 7), 'senalar'], [w(0, 13), 'manos_cabeza'], [wf(0, -1) + 0.2, 'pensar']],
  sonrisa: [[0, 0.8], [w(0, 1), 1.4], [w(0, 7), 0.4], [w(0, 13), -1.2], [wf(0, -1) + 0.2, -0.6]] });
E.obj('pila0', 'pila', { t0: 0, t1: w(1, 0), sale: 0.25, x: PX, n: 13, w: 160, hh: 22, refl: true,
  k: [[0, 6], [0.6, 10, 'lin'], [w(0, 12), 10], [w(0, 13) + 0.35, 13, 'out']], barrido: [w(0, 13) + 0.4], caja: [-80, -250, 160, 250] });
[0, 1, 2, 3].forEach(i => vuela('m0_' + i, 0.02 + i * 0.14, [PX + 220, -470], [PX, -130 - i * 18], 0.38));
E.obj('c0', 'contador', { t0: w(0, 2) - 0.15, t1: w(1, 0), sale: 0.25, x: PX, y: -330, size: 84, suf: ' €', pop: true,
  v: [[w(0, 2) - 0.1, 0], [w(0, 2) + 0.45, 2000, 'out'], [w(0, 12), 2000], [w(0, 13) + 0.4, 2600, 'out']], barrido: [w(0, 13) + 0.45], caja: [-165, -48, 330, 96] });
E.golpe(w(0, 2) + 0.45, 0.03);
E.figura('jefe0', { t0: w(0, 9) - 0.25, t1: w(1, 0), sale: 0.25, x: 395, talla: 300, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(0, 11), 'ofrecer'], [wf(0, -1), 'de_pie']], sonrisa: 0.6 });
[0, 1, 2].forEach(i => vuela('mj_' + i, w(0, 12) - 0.05 + i * 0.13, [360, -200], [PX, -200 - i * 18], 0.38));
E.obj('bocaH', 'bocadillo', { t0: w(0, 7), t1: w(1, 0) + 0.1, sale: 0.2, x: -60, y: -465, w: 470, h: 76, texto: '¿Y a mí por qué me llegan 1.600?', size: 28, pop: true,
  on: [[w(0, 7), 0], [w(0, 7) + 0.3, 1]], caja: [-235, -38, 470, 102] });
E.obj('chC0', 'chispas', { t0: w(0, 13) + 0.4, t1: w(0, 13) + 1.2, x: PX, y: -330, r0: 160, r1: 260, inspeccion: false });
E.temblor(w(0, 13) + 0.4, 14, 0.45); E.golpe(w(0, 13) + 0.4, 0.05); E.destello(w(0, 13) + 0.4, 0.12);

// 1: Se(0) llama(1) coste(2) laboral(3) tu(4) sueldo(5) bruto(6) más(7) las(8) cotizaciones(9) que(10) la(11) empresa(12) paga(13) por(14) ti(15)
// una barra: el bruto la llena hasta la marca; las cotizaciones (que paga el jefe) la completan
E.figura('yo1', { t0: w(1, 0) - 0.05, t1: w(2, 0), sale: 0.25, x: -360, talla: 420, cara: true,
  poses: [[0, 'de_pie'], [w(1, 2), 'senalar'], [w(1, 5), 'coger'], [w(1, 9), 'pensar'], [w(1, 13), 'senalar'], [wf(1, -1), 'celebrar']],
  sonrisa: [[0, 0], [w(1, 2), 0.8], [w(1, 5), 1], [w(1, 9), 0.3], [wf(1, -1), 1.4]] });
E.obj('rotCL', 'rotulo', { t0: w(1, 2) - 0.1, t1: w(2, 0), sale: 0.25, x: 60, y: -470, texto: 'COSTE LABORAL', size: 36, col: AM, peso: 700, pop: true, caja: [-190, -21, 380, 42] });
E.obj('chCL', 'chispas', { t0: w(1, 3), t1: w(1, 3) + 0.8, x: 60, y: -470, r0: 120, r1: 230, inspeccion: false });
E.golpe(w(1, 3), 0.04);
E.obj('bCL', 'barra', { t0: w(1, 0) + 0.15, t1: w(2, 0), sale: 0.25, x: 60, y: -300, w: 460, h: 50, pop: true,
  marca: [[w(1, 6) - 0.01, -1], [w(1, 6), 0.77]], rotMarca: 'BRUTO',
  f: [[w(1, 5), 0], [w(1, 6) + 0.4, 0.77, 'out'], [w(1, 9), 0.77], [w(1, 9) + 0.6, 1, 'out']], barrido: [w(1, 9) + 0.65, wf(1, -1)], caja: [-230, -100, 460, 130] });
E.sfx(w(1, 5), 'fill'); E.sfx(w(1, 9), 'fill');
E.obj('rotCot', 'rotulo', { t0: w(1, 9) - 0.05, t1: w(2, 0), sale: 0.25, x: 150, y: -222, texto: 'COTIZACIONES', size: 26, col: AM, pop: true, caja: [-120, -16, 240, 32] });
E.figura('jefe1', { t0: w(1, 9) - 0.3, t1: w(2, 0), sale: 0.25, x: 405, talla: 300, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(1, 12), 'ofrecer'], [wf(1, -1), 'de_pie']], sonrisa: 0.5 });
[0, 1, 2].forEach(i => vuela('mc_' + i, w(1, 12) + i * 0.15, [380, -200], [230, -300], 0.4));
E.obj('chCot', 'chispas', { t0: w(1, 9) + 0.6, t1: w(1, 9) + 1.4, x: 282, y: -300, r0: 40, r1: 120, inspeccion: false });

// 2: Y(0) de(1) esos(2) 2.000(3) a(4) tu(5) cuenta(6) llegan(7) unos(8) 1.600(9)
// la pila de 2.000 € se vacía hacia el tarro de tu cuenta, que se llena y cuenta hasta 1.600 €; dos monedas se van
E.figura('yo2', { t0: w(2, 0) - 0.05, t1: w(3, 0), sale: 0.25, x: -380, talla: 420, cara: true,
  poses: [[0, 'de_pie'], [w(2, 3), 'senalar'], [w(2, 6), 'ofrecer'], [w(2, 9), 'encoger'], [wf(2, -1), 'pensar']],
  sonrisa: [[0, 0.4], [w(2, 3), 0.8], [w(2, 6), 0.6], [w(2, 9), -0.6]] });
E.obj('pila2', 'pila', { t0: w(2, 0), t1: w(3, 0), sale: 0.25, x: -120, n: 10, w: 150, hh: 22, pop: true, refl: true,
  k: [[w(2, 0), 0], [w(2, 3), 10, 'out'], [w(2, 6), 10], [wf(2, -1), 0, 'lin']], caja: [-75, -205, 150, 205] });
E.obj('r2000', 'rotulo', { t0: w(2, 3) - 0.1, t1: w(3, 0), sale: 0.25, x: -120, y: -280, texto: '2.000 €', size: 44, col: AM, peso: 700, pop: true,
  luz: [[0, 1], [w(2, 9), 1], [wf(2, -1), 0.4]], caja: [-95, -24, 190, 48] });
E.obj('tarro2', 'tarro', { t0: w(2, 4) - 0.15, t1: w(3, 0), sale: 0.25, x: 240, w: 180, h: 210, pop: true, refl: true, rotulo: 'TU CUENTA',
  nivel: [[w(2, 7), 0], [wf(2, -1) + 0.2, 0.8, 'out']], caja: [-90, -210, 180, 210] });
E.sfx(w(2, 7), 'fill');
E.obj('c2', 'contador', { t0: w(2, 6), t1: w(3, 0), sale: 0.25, x: 240, y: -320, size: 76, suf: ' €', pop: true,
  v: [[w(2, 7), 0], [w(2, 9) + 0.45, 1600, 'out']], barrido: [w(2, 9) + 0.5], caja: [-150, -44, 300, 88] });
for (let i = 0; i < 6; i++) vuela('mk_' + i, w(2, 7) + i * 0.16, [-120, -150 + i * 12], [240, -110], 0.42);
[0, 1].forEach(i => vuela('mf_' + i, w(2, 9) + i * 0.15, [-120, -80], [-60 + i * 60, -470], 0.42));
E.obj('chC2', 'chispas', { t0: w(2, 9) + 0.45, t1: w(2, 9) + 1.25, x: 240, y: -320, r0: 140, r1: 240, inspeccion: false });
E.golpe(w(2, 9) + 0.45, 0.04);

// 3: De(0) tu(1) nómina(2) importan(3) tres(4) cifras(5) y(6) ninguna(7) es(8) lo(9) que(10) te(11) ingresan(12)
// la nómina con tres renglones que se encienden; tres monedas «?»; «lo que te ingresan» se apaga
E.figura('yo3', { t0: w(3, 0) - 0.05, t1: fin(0), x: -380, talla: 420, cara: true,
  poses: [[0, 'de_pie'], [w(3, 2), 'senalar'], [w(3, 4), 'levantar'], [w(3, 7), 'encoger'], [w(3, 12), 'pensar']],
  sonrisa: [[0, 0.3], [w(3, 4), 1], [w(3, 7), -0.4], [w(3, 12), 0.2]] });
E.obj('rotNom', 'rotulo', { t0: w(3, 1) - 0.1, t1: N[0].T, sale: 0.2, x: 110, y: -470, texto: 'TU NÓMINA', size: 32, col: '#c9ccca', pop: true, caja: [-110, -19, 220, 38] });
E.obj('nomina', 'lista', { t0: w(3, 0), t1: N[0].T, sale: 0.2, x: 110, y: -330, n: 3, w: 320, gap: 80, pop: true,
  brillo: [[w(3, 4), 0], [w(3, 5) + 0.3, 3, 'lin']], caja: [-160, -98, 320, 196] });
E.sfx(w(3, 4), 'fill');
[0, 1, 2].forEach(i => { const a = w(3, 4) + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 345, y: -410 + i * 80, r: 30, n: '?', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 1.25, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 0.4]], caja: [-30, -30, 60, 60] }); });
E.obj('ingresan', 'rotulo', { t0: w(3, 9) - 0.1, t1: N[0].T, sale: 0.2, x: 110, y: -170, texto: 'LO QUE TE INGRESAN', size: 26, col: ROJO, pop: true,
  luz: [[0, 1], [w(3, 12), 1], [wf(3, -1) + 0.2, 0.45]], caja: [-150, -16, 300, 32] });
E.temblor(w(3, 7), 10, 0.35);
E.destello(wf(3, -1), 0.1);

// ---------- 1 · el bruto de todo el año ----------
// 4: La(0) primera(1) el(2) bruto(3) de(4) todo(5) el(6) año(7)
// 5: Es(0) la(1) cifra(2) que(3) se(4) negocia(5) Con(6) el(7) mismo(8) bruto(9) dos(10) personas(11) cobran(12) distinto(13) según(14) lo(15) que(16) les(17) retengan(18)
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'anio' });
E.figura('yoP1', { t0: N[0].S - 0.1, t1: fin(1), x: -370, talla: 420, cara: true,
  poses: [[0, 'de_pie'], [w(4, 3), 'senalar'], [w(4, 5), 'levantar'], [wf(4, -1), 'celebrar'], [w(5, 0), 'de_pie'], [w(5, 2), 'ofrecer'], [w(5, 6), 'de_pie'],
    [w(5, 8), 'senalar'], [w(5, 12), 'encoger'], [w(5, 15), 'pensar']],
  sonrisa: [[0, 0.3], [w(4, 3), 0.8], [wf(4, -1), 1.5], [w(5, 0), 0.6], [w(5, 6), 0.4], [w(5, 12), -0.5], [w(5, 15), 0]] });
E.obj('rotBA', 'rotulo', { t0: w(4, 3) - 0.1, t1: w(5, 6), sale: 0.25, x: 90, y: -470, texto: 'BRUTO DEL AÑO', size: 34, col: AM, peso: 700, pop: true, caja: [-175, -20, 350, 40] });
E.obj('anio', 'bloques', { t0: N[0].S - 0.1, t1: w(5, 6) + 0.1, sale: 0.3, x: 90, y: -320, n: 12, w: 480, h: 80, pop: true,
  parte: [[N[0].S + 0.2, 0], [w(4, 3) + 0.2, 1, 'out']], hechos: [[w(4, 4), 0], [wf(4, -1) + 0.3, 12, 'lin']], barrido: [wf(4, -1) + 0.35], caja: [-240, -50, 480, 100] });
E.sfx(w(4, 4), 'fill');
E.obj('chA', 'chispas', { t0: wf(4, -1) + 0.3, t1: wf(4, -1) + 1.1, x: 90, y: -320, r0: 150, r1: 270, inspeccion: false });
E.golpe(wf(4, -1) + 0.3, 0.04);
// «Es la cifra que se negocia»: el jefe al otro lado, bocadillo sin texto
E.figura('jefe5', { t0: w(5, 0) - 0.25, t1: w(5, 6) + 0.1, sale: 0.25, x: 430, talla: 320, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(5, 2), 'pensar'], [w(5, 4), 'ofrecer']], sonrisa: 0.4 });
E.obj('bocaJ', 'bocadillo', { t0: w(5, 1), t1: w(5, 6), sale: 0.2, x: 400, y: -440, w: 130, h: 64, on: 1, pop: true, caja: [-65, -32, 130, 90] });
E.obj('negocia', 'rotulo', { t0: w(5, 5) - 0.1, t1: w(5, 6) + 0.1, sale: 0.2, x: 90, y: -200, texto: 'SE NEGOCIA', size: 28, col: AM, pop: true, caja: [-90, -16, 180, 32] });
// «Con el mismo bruto, dos personas cobran distinto»: dos pilas iguales que pierden monedas distintas
E.obj('rotMB', 'rotulo', { t0: w(5, 7) - 0.1, t1: fin(1), sale: 0.25, x: 40, y: -470, texto: [[0, 'MISMO BRUTO'], [w(5, 12), 'COBRAN DISTINTO']], size: 34, col: AM, peso: 700, pop: true, caja: [-170, -20, 340, 40] });
E.obj('pilaYo', 'pila', { t0: w(5, 6) + 0.1, t1: fin(1), x: -150, n: 8, w: 140, hh: 22, pop: true, refl: true, sobrevive: true, r: 60, oy: -90,
  k: [[w(5, 7), 0], [w(5, 9) + 0.4, 8, 'out'], [w(5, 12), 8], [w(5, 14) + 0.3, 6, 'out']], caja: [-70, -170, 140, 170] });
E.obj('pilaOtra', 'pila', { t0: w(5, 9) - 0.1, t1: fin(1), x: 220, n: 8, w: 140, hh: 22, pop: true, refl: true,
  k: [[w(5, 9), 0], [w(5, 11) + 0.2, 8, 'out'], [w(5, 12), 8], [w(5, 14) + 0.3, 5, 'out']], caja: [-70, -170, 140, 170] });
E.sfx(w(5, 7), 'fill'); E.sfx(w(5, 9), 'fill');
E.figura('otro', { t0: w(5, 10) - 0.2, t1: fin(1), x: 400, talla: 320, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(5, 11), 'senalar'], [w(5, 13), 'encoger']], sonrisa: [[0, 0.5], [w(5, 13), -0.5]] });
[0, 1].forEach(i => vuela('ry_' + i, w(5, 12) + i * 0.15, [-150, -150], [-60, -470], 0.42));
[0, 1, 2].forEach(i => vuela('ro_' + i, w(5, 12) + 0.05 + i * 0.15, [220, -150], [130, -470], 0.42));
E.temblor(w(5, 13), 10, 0.35);

// ---------- 2 · la retención de IRPF ----------
// 6: La(0) segunda(1) la(2) retención(3) de(4) IRPF(5) lo(6) que(7) Hacienda(8) te(9) descuenta(10) cada(11) mes(12)
// 7: Si(0) te(1) retienen(2) de(3) menos(4) te(5) toca(6) pagar(7) en(8) la(9) declaración(10) de(11) la(12) renta(13)
E.numero(2, N[1].T, N[1].S, { desde: 'pilaYo', hacia: 'tarroH' });
E.figura('yoP2', { t0: N[1].S - 0.1, t1: fin(2), x: -370, talla: 420, cara: true,
  poses: [[0, 'de_pie'], [w(6, 3), 'senalar'], [w(6, 8), 'pensar'], [w(6, 10), 'triste'], [w(7, 0), 'de_pie'], [w(7, 2), 'encoger'], [w(7, 5), 'ofrecer'],
    [w(7, 10), 'manos_cabeza'], [wf(7, -1) + 0.1, 'triste']],
  sonrisa: [[0, 0.3], [w(6, 3), 0.6], [w(6, 10), -0.6], [w(7, 0), 0], [w(7, 4), -0.6], [w(7, 7), -1.2], [wf(7, -1), -1]] });
E.obj('rotIRPF', 'rotulo', { t0: w(6, 3) - 0.1, t1: w(7, 10) - 0.15, sale: 0.2, x: 60, y: -470, texto: 'RETENCIÓN DE IRPF', size: 34, col: AM, peso: 700, pop: true, caja: [-215, -20, 430, 40] });
E.obj('chIRPF', 'chispas', { t0: w(6, 5), t1: w(6, 5) + 0.8, x: 60, y: -470, r0: 140, r1: 250, inspeccion: false });
E.golpe(w(6, 5), 0.04);
E.obj('pila6', 'pila', { t0: N[1].S - 0.1, t1: fin(2), x: -150, n: 8, w: 140, hh: 22, pop: true, refl: true,
  k: [[N[1].S, 0], [w(6, 3), 8, 'out'], [w(6, 10), 8], [wf(6, -1), 5, 'lin'], [w(7, 6), 5], [w(7, 9), 2, 'lin']], caja: [-70, -170, 140, 170] });
E.obj('tarroH', 'tarro', { t0: N[1].S - 0.1, t1: fin(2), x: 180, w: 170, h: 200, pop: true, refl: true, rotulo: 'HACIENDA', sobrevive: true, r: 80, oy: -100,
  nivel: [[w(6, 10), 0], [wf(6, -1) + 0.2, 0.45, 'out'], [w(7, 6), 0.45], [w(7, 9) + 0.3, 1, 'out']],
  tapa: [[w(7, 12), 0], [w(7, 13) + 0.2, 1, 'out']], barrido: [w(7, 9) + 0.35], caja: [-85, -200, 170, 200] });
E.sfx(w(6, 10), 'fill'); E.sfx(w(7, 6), 'fill');
E.figura('hac', { t0: w(6, 8) - 0.2, t1: fin(2), x: 410, talla: 300, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(6, 9), 'coger'], [w(7, 7), 'senalar']], sonrisa: 0.6 });
[0, 1, 2].forEach(i => vuela('mh_' + i, w(6, 10) + i * 0.3, [-150, -150], [180, -110], 0.42));
// «Si te retienen de menos»: el tarro se queda a medias (aviso en rojo); «te toca pagar»: completas tú el tarro
E.obj('aviso', 'rotulo', { t0: w(7, 3) - 0.1, t1: w(7, 10) - 0.05, sale: 0.2, x: 180, y: -275, texto: [[0, 'DE MENOS'], [w(7, 7), 'A PAGAR']], size: 30, col: ROJO, peso: 700, pop: true, caja: [-90, -18, 180, 36] });
E.temblor(w(7, 4), 10, 0.35);
[0, 1, 2].forEach(i => vuela('mp_' + i, w(7, 6) + i * 0.22, [-150, -100], [180, -120], 0.42));
E.obj('rotRenta', 'rotulo', { t0: w(7, 10) - 0.1, t1: N[2].T, sale: 0.2, x: 60, y: -470, texto: 'DECLARACIÓN DE LA RENTA', size: 30, col: '#c9ccca', pop: true, caja: [-270, -18, 540, 36] });
E.obj('pulsoH', 'pulso', { t0: w(7, 9) + 0.3, t1: w(7, 9) + 0.9, x: 180, y: -100, r0: 60, r1: 170, inspeccion: false });
E.golpe(w(7, 9) + 0.3, 0.04); E.sfx(w(7, 13) + 0.2, 'thud');

// ---------- 3 · la base de cotización ----------
// 8: La(0) tercera(1) la(2) base(3) de(4) cotización(5)
// 9: Con(0) ella(1) se(2) calcula(3) lo(4) que(5) cobrarás(6) de(7) paro(8) de(9) baja(10) y(11) de(12) pensión(13)
E.numero(3, N[2].T, N[2].S, { desde: 'tarroH', hacia: 'base' });
E.figura('yoP3', { t0: N[2].S - 0.1, t1: TC, x: -370, talla: 420, cara: true,
  poses: [[0, 'de_pie'], [w(8, 3), 'senalar'], [wf(8, -1), 'celebrar'], [w(9, 0), 'de_pie'], [w(9, 3), 'pensar'], [w(9, 8), 'senalar'], [w(9, 10), 'ofrecer'],
    [w(9, 13), 'senalar'], [wf(9, -1) + 0.1, 'celebrar']],
  sonrisa: [[0, 0.3], [w(8, 3), 0.8], [wf(8, -1), 1.4], [w(9, 3), 0.4], [w(9, 8), 0.8], [wf(9, -1) + 0.1, 1.5]] });
E.obj('base', 'relleno', { t0: N[2].S - 0.1, t1: TC, x: 90, y: -450, w: 420, h: 44, pop: true, rotulo: 'BASE DE COTIZACIÓN',
  f: [[w(8, 3), 0], [wf(8, -1) + 0.2, 1, 'out']], barrido: [wf(8, -1) + 0.25, w(9, 3)], caja: [-210, -56, 420, 78] });
E.sfx(w(8, 3), 'fill');
E.obj('chB', 'chispas', { t0: wf(8, -1) + 0.2, t1: wf(8, -1) + 1.0, x: 290, y: -450, r0: 40, r1: 130, inspeccion: false });
E.golpe(wf(8, -1) + 0.2, 0.04);
E.obj('pulsoB', 'pulso', { t0: w(9, 0), t1: w(9, 0) + 0.6, x: 90, y: -450, r0: 60, r1: 200, inspeccion: false });
[{ id: 'paro', txt: 'PARO', y: -340, a: w(9, 8) }, { id: 'baja', txt: 'BAJA', y: -245, a: w(9, 10) }, { id: 'pension', txt: 'PENSIÓN', y: -150, a: w(9, 13) }].forEach((q, i) => {
  E.obj(q.id, 'relleno', { t0: w(9, 3) + i * 0.12, t1: TC, x: 90, y: q.y, w: 380, h: 40, pop: true, rotulo: q.txt,
    f: [[q.a, 0], [q.a + 0.45, 1, 'out']], barrido: [q.a + 0.5], caja: [-190, -54, 380, 74] });
  vuela('mb_' + i, q.a - 0.35, [90, -450], [90 - 160, q.y], 0.35);
  E.sfx(q.a, 'fill');
  E.obj('chR' + i, 'chispas', { t0: q.a + 0.45, t1: q.a + 1.1, x: 270, y: q.y, r0: 30, r1: 100, inspeccion: false });
});
E.destello(wf(9, -1), 0.12); E.golpe(wf(9, -1), 0.04);

// ---------- cierre: resumen y envío ----------
// 10: Tu(0) nómina(1) dice(2) mucho(3) más(4) que(5) lo(6) que(7) te(8) llega(9) al(10) banco(11)
// 11: Mándaselo(0) a(1) ese(2) amigo(3) que(4) solo(5) mira(6) lo(7) que(8) le(9) ingresan(10)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(10, 4), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, items: ['Bruto del año', 'Retención', 'Cotización'], gap: 270,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [w(10, 3)], caja: [-400, -60, 800, 200] });
E.obj('confC', 'confeti', { t0: wf(10, -1), t1: wf(10, -1) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(wf(10, -1), 0.22); E.golpe(wf(10, -1), 0.04);
E.figura('yoF', { t0: w(11, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(11, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(11, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(11, 10)], vuelo: [[wf(11, -1), 0], [wf(11, -1) + 0.5, 1, 'in']] });
