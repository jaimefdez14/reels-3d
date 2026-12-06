// L72 · El dolor de pagar (estilo B; reglas 15, 20, 21, 24)
// Idea visual: dos barras de gasto, «con billetes» y «con tarjeta», y una barra de DOLOR que sube al soltar un billete y
// casi no se mueve al acercar el móvil. En la subasta del MIT la barra de la tarjeta llega al doble (contador × 2).
// Tres reglas: un tarro con el dinero de la semana que se vacía día a día y se cierra; el interruptor de avisos que se
// enciende y devuelve parte del dolor; la tarjeta guardada que se borra y se vuelve a teclear por bloques con un minuto.
// Regla 20: «Con tarjeta, por favor.» va en bocadillo del muñeco del gancho; la voz solo narra.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.25 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(3, 0), gap: 70, y: 360 } });

// «La primera: // …» → T en «La», S en la primera palabra del punto
const N = [4, 6, 8].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(10, 0) - 0.1;   // resumen
const AM = '#e6ce46';
const GRIS = '#9a9c9b';

E.camara([
  [0, [0, -380, 1.04]], [w(0, 3), [10, -385, 1.07]], [w(0, 9), [-10, -385, 1.05]], [w(1, 0), [0, -380, 1.02]], [w(1, 8), [10, -385, 1.05]],
  [w(1, 12), [-10, -390, 1.06]], [w(2, 0), [0, -380, 1.02]], [w(2, 9), [10, -385, 1.05]], [w(3, 0), [0, -385, 1.03]], [N[0].T, [10, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(5, 0), [15, -385, 1.04]], [w(5, 8), [-10, -385, 1.05]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(7, 0), [-15, -385, 1.04]], [w(7, 7), [15, -385, 1.05]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(9, 0), [-10, -385, 1.04]], [w(9, 7), [10, -385, 1.05]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// barra con rótulo (relleno) y su caja para el inspector
const barra = (id, o) => E.obj(id, 'relleno', Object.assign({ pop: true, h: 40, caja: [-(o.w || 260) / 2, -56, o.w || 260, 76] }, o));

// ---------- gancho ----------
// 0: Con(0) tarjeta(1) gastas(2) más(3) que(4) con(5) billetes(6) y(7) casi(8) no(9) lo(10) notas(11)   [bocadillo «Con tarjeta, por favor.»]
// el muñeco paga con tarjeta (bocadillo); las dos barras de gasto se llenan y la de la tarjeta se dispara en «más»;
// «y casi no lo notas»: el muñeco sonríe tan tranquilo mientras su montón de monedas se vacía
E.figura('yo', { t0: 0, t1: w(1, 0), sale: 0.25, x: -380, talla: 340, cara: true,
  poses: [[0, 'ofrecer'], [w(0, 2), 'senalar'], [w(0, 7), 'de_pie'], [w(0, 9), 'celebrar'], [wf(0, -1) + 0.1, 'de_pie']],
  sonrisa: [[0, 1], [w(0, 7), 1.3], [wf(0, -1), 1.5]] });
E.obj('bocaH', 'bocadillo', { t0: 0, t1: w(0, 8), sale: 0.2, x: -95, y: -440, w: 380, h: 76, texto: 'Con tarjeta, por favor.', size: 28,
  on: [[0, 0.3], [0.5, 1]], caja: [-190, -38, 380, 102] });
barra('gB', { t0: 0, t1: w(1, 0), sale: 0.25, x: 250, y: -300, w: 260, rotulo: 'CON BILLETES',
  f: [[0.1, 0.05], [w(0, 3), 0.42, 'out']], caja: [-130, -56, 260, 76] });
barra('gT', { t0: 0, t1: w(1, 0), sale: 0.25, x: 250, y: -190, w: 260, rotulo: 'CON TARJETA',
  f: [[0.1, 0.05], [w(0, 3) - 0.2, 0.5, 'out'], [w(0, 3) + 0.35, 0.97, 'back'], [w(0, 7), 0.97], [wf(0, -1), 1]], barrido: [w(0, 4)], caja: [-130, -56, 260, 76] });
E.sfx(0.1, 'fill');
E.obj('chG', 'chispas', { t0: w(0, 3) + 0.35, t1: w(0, 3) + 1.1, x: 250, y: -190, r0: 80, r1: 170, inspeccion: false });
E.golpe(w(0, 3), 0.05); E.temblor(w(0, 3), 12, 0.4);
E.obj('pilaH', 'pila', { t0: 0, t1: w(1, 0), sale: 0.25, x: 250, n: 5, w: 150, hh: 24, refl: true,
  k: [[0, 5], [w(0, 7), 5], [wf(0, -1) + 0.3, 0.6, 'inout']], caja: [-75, -105, 150, 105] });
for (let i = 0; i < 4; i++) { const a = w(0, 7) + i * 0.2;
  E.obj('mh' + i, 'moneda', { t0: a, t1: a + 0.55, entra: 0.06, sale: 0.15, r: 18, n: '', libre: true, estela: 5, sfx: false, inspeccion: false,
    x: [[a, 250], [a + 0.5, 480, 'in']], y: [[a, -80 + i * 6], [a + 0.5, -40, 'in']] }); }

// 1: Se(0) llama(1) dolor(2) de(3) pagar(4) soltar(5) un(6) billete(7) duele(8) acercar(9) el(10) móvil(11) casi(12) nada(13)
// «soltar un billete»: el billete sale de la mano y la barra de DOLOR sube; «acercar el móvil»: el móvil, y el dolor baja a casi nada
E.figura('yo1', { t0: w(1, 0) - 0.05, t1: w(2, 0), sale: 0.25, x: -360, talla: 420, cara: true,
  poses: [[0, 'de_pie'], [w(1, 1), 'senalar'], [w(1, 5), 'ofrecer'], [w(1, 8), 'manos_cabeza'], [w(1, 9), 'ofrecer'], [w(1, 12), 'celebrar']],
  sonrisa: [[0, 0.4], [w(1, 5), 0], [w(1, 8), -1.4], [w(1, 9), 0.2], [w(1, 12), 1.5]] });
E.obj('rotDolor', 'rotulo', { t0: w(1, 2) - 0.1, t1: w(2, 0), sale: 0.25, x: 170, y: -470, texto: 'DOLOR DE PAGAR', size: 34, col: AM, peso: 700, pop: true, caja: [-200, -20, 400, 40] });
E.obj('chDolor', 'chispas', { t0: w(1, 4), t1: w(1, 4) + 0.8, x: 170, y: -470, r0: 110, r1: 220, inspeccion: false });
E.golpe(w(1, 4), 0.04);
barra('dolor', { t0: w(1, 3), t1: w(2, 0), sale: 0.25, x: 200, y: -350, w: 300, rotulo: 'DOLOR',
  f: [[w(1, 5), 0], [w(1, 8) + 0.3, 0.92, 'out'], [w(1, 11), 0.92], [w(1, 13) + 0.2, 0.08, 'inout']], caja: [-150, -56, 300, 76] });
E.sfx(w(1, 5), 'fill');
E.obj('billete', 'bloques', { t0: w(1, 5) - 0.1, t1: w(1, 9) + 0.15, sale: 0.15, n: 1, w: 150, h: 76, texto: '€', pop: true,
  x: [[w(1, 5), -210], [w(1, 7) + 0.2, 150, 'inout']], y: [[w(1, 5), -250], [w(1, 7) + 0.2, -150, 'inout']], caja: [-75, -38, 150, 76] });
E.temblor(w(1, 8), 14, 0.45); E.golpe(w(1, 8), 0.05);
E.obj('movil1', 'telefono', { t0: w(1, 9), t1: w(2, 0), sale: 0.25, x: 150, y: -150, w: 140, h: 240, pop: true, avisos: 0,
  vibra: [[w(1, 11), 0], [w(1, 11) + 0.1, 1], [w(1, 11) + 0.45, 0]], caja: [-70, -120, 140, 240] });
E.obj('pulM', 'pulso', { t0: w(1, 11), t1: w(1, 11) + 0.7, x: 150, y: -150, r0: 60, r1: 160, inspeccion: false });
E.obj('chNada', 'chispas', { t0: w(1, 13) + 0.2, t1: w(1, 13) + 1.0, x: -360, y: -470, r0: 50, r1: 120, inspeccion: false });

// 2: En(0) una(1) subasta(2) del(3) MIT(4) quienes(5) pagaban(6) con(7) tarjeta(8) pujaron(9) hasta(10) el(11) doble(12) por(13) las(14) mismas(15) entradas(16)
// dos pujadores: el gris paga con billetes, el amarillo con tarjeta; sus pujas se llenan y la de tarjeta llega al doble (× 2)
E.figura('yo2', { t0: w(2, 0) - 0.05, t1: w(3, 0), sale: 0.25, x: -400, talla: 360, cara: true,
  poses: [[0, 'de_pie'], [w(2, 5), 'senalar'], [w(2, 7), 'ofrecer'], [w(2, 9), 'levantar'], [w(2, 12) + 0.2, 'celebrar'], [w(2, 15), 'levantar']],
  sonrisa: [[0, 0.4], [w(2, 9), 1], [w(2, 12), 1.5]] });
E.figura('otro2', { t0: w(2, 0) + 0.1, t1: w(3, 0), sale: 0.25, x: -210, talla: 320, color: 'gris', cara: true,
  poses: [[0, 'de_pie'], [w(2, 9) + 0.1, 'levantar'], [w(2, 12), 'encoger']], sonrisa: [[0, 0.5], [w(2, 12), -0.4]] });
E.obj('rotMIT', 'rotulo', { t0: w(2, 2) - 0.1, t1: w(3, 0), sale: 0.25, x: 210, y: -470, texto: 'SUBASTA DEL MIT', size: 32, col: AM, peso: 700, pop: true, caja: [-200, -20, 400, 40] });
E.obj('chMIT', 'chispas', { t0: w(2, 4), t1: w(2, 4) + 0.8, x: 210, y: -470, r0: 110, r1: 220, inspeccion: false });
E.golpe(w(2, 4), 0.04);
barra('pB', { t0: w(2, 5) - 0.1, t1: w(3, 0), sale: 0.25, x: 230, y: -350, w: 280, rotulo: 'PUJA CON BILLETES',
  f: [[w(2, 9), 0], [w(2, 10) + 0.2, 0.45, 'out']], caja: [-140, -56, 280, 76] });
barra('pT', { t0: w(2, 7) - 0.1, t1: w(3, 0), sale: 0.25, x: 230, y: -240, w: 280, rotulo: 'PUJA CON TARJETA',
  f: [[w(2, 9) + 0.2, 0], [w(2, 10) + 0.3, 0.45, 'out'], [w(2, 12), 0.5], [w(2, 12) + 0.45, 0.92, 'back']], barrido: [w(2, 13)], caja: [-140, -56, 280, 76] });
E.sfx(w(2, 9), 'fill'); E.sfx(w(2, 12), 'fill');
E.obj('x2', 'contador', { t0: w(2, 10) - 0.1, t1: w(3, 0), sale: 0.25, x: 230, y: -115, pre: '× ', size: 80, miles: false, pop: true,
  v: [[w(2, 11), 1], [w(2, 12) + 0.45, 2, 'out']], barrido: [w(2, 12) + 0.5], caja: [-90, -45, 180, 90] });
E.obj('chX2', 'chispas', { t0: w(2, 12) + 0.45, t1: w(2, 12) + 1.25, x: 230, y: -115, r0: 70, r1: 160, inspeccion: false });
E.golpe(w(2, 12) + 0.45, 0.05); E.destello(w(2, 12) + 0.45, 0.12);
E.obj('mismas', 'rotulo', { t0: w(2, 14) - 0.1, t1: w(3, 0), sale: 0.2, x: 230, y: -35, texto: 'LAS MISMAS ENTRADAS', size: 24, col: GRIS, pop: true, caja: [-170, -14, 340, 28] });

// 3: Tres(0) reglas(1) para(2) gastar(3) con(4) cabeza(5)
E.figura('yo3', { t0: w(3, 0) - 0.05, t1: fin(0), x: -340, cara: true,
  poses: [[0, 'de_pie'], [w(3, 0), 'senalar'], [w(3, 3), 'ofrecer'], [w(3, 5), 'pensar'], [wf(3, -1) + 0.2, 'senalar']],
  sonrisa: [[0, 0.4], [w(3, 0), 0.8], [w(3, 5), 0.5], [wf(3, -1), 1.2]] });
[0, 1, 2].forEach(i => { const a = w(3, 0) + i * 0.15;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 30 + i * 130, y: -300, r: 44, n: '€', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 1.25, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 0.4]], caja: [-44, -44, 88, 88] }); });
E.obj('rotCab', 'rotulo', { t0: w(3, 3) - 0.1, t1: N[0].T, sale: 0.2, x: 160, y: -440, texto: 'GASTAR CON CABEZA', size: 30, col: AM, pop: true, caja: [-200, -18, 400, 36] });
E.obj('chCab', 'chispas', { t0: w(3, 5), t1: w(3, 5) + 0.8, x: 160, y: -440, r0: 100, r1: 200, inspeccion: false });
E.destello(wf(3, -1), 0.1);

// ---------- 1 · el ocio, en efectivo ----------
// 4: La(0) primera(1) el(2) ocio(3) en(4) efectivo(5)
// 5: Saca(0) el(1) lunes(2) el(3) dinero(4) de(5) la(6) semana(7) Cuando(8) se(9) acaba(10) se(11) acabó(12)
// el lunes las monedas caen al tarro; los días pasan y el tarro se vacía; «se acabó»: la tapa se cierra de golpe
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'tarro' });
E.figura('yoP1', { t0: N[0].S - 0.1, t1: fin(1), x: -355, cara: true,
  poses: [[0, 'de_pie'], [w(4, 3), 'senalar'], [w(4, 5), 'ofrecer'], [w(5, 0), 'coger'], [w(5, 3), 'meter'], [w(5, 8), 'de_pie'], [w(5, 10), 'encoger'], [w(5, 11), 'senalar']],
  sonrisa: [[0, 0.3], [w(4, 5), 1], [w(5, 3), 1.3], [w(5, 8), 0.6], [w(5, 10), -0.4], [w(5, 12), 0.6]] });
E.obj('rotOcio', 'rotulo', { t0: N[0].S - 0.05, t1: fin(1), sale: 0.2, x: 140, y: -470, size: 32, col: AM, peso: 700, pop: true,
  texto: [[0, 'EL OCIO'], [w(4, 4) - 0.05, 'EN EFECTIVO']], sobrevive: true, barrido: [w(4, 5)], caja: [-160, -19, 320, 38] });
E.sfx(w(4, 4), 'pop');
E.obj('semana', 'dias', { t0: w(4, 5), t1: fin(1), sale: 0.2, x: 140, y: -360, gap: 62, pop: true,
  luz: [[w(5, 1), -1], [w(5, 2) + 0.1, 0, 'out'], [w(5, 8), 0], [w(5, 10) + 0.3, 4, 'lin'], [w(5, 11), 4], [w(5, 12) + 0.2, 6, 'out']], caja: [-217, -32, 434, 64] });
E.obj('tarro', 'tarro', { t0: N[0].S - 0.1, t1: fin(1), x: 140, w: 170, h: 220, pop: true, refl: true, r: 70,
  nivel: [[w(5, 3), 0], [w(5, 7) + 0.3, 0.9, 'out'], [w(5, 8), 0.9], [w(5, 10) + 0.3, 0.06, 'inout']],
  tapa: [[w(5, 11), 0], [w(5, 12) + 0.15, 1, 'in']], apagado: [[w(5, 10), 0], [w(5, 12), 0.7]], caja: [-85, -220, 170, 220] });
E.sfx(w(5, 3), 'fill');
for (let i = 0; i < 5; i++) { const a = w(5, 3) + i * 0.17;
  E.obj('mt' + i, 'moneda', { t0: a, t1: a + 0.55, entra: 0.06, sale: 0.12, r: 20, n: '', libre: true, estela: 5, sfx: false, inspeccion: false,
    x: [[a, -250], [a + 0.5, 140, 'inout']], y: [[a, -260], [a + 0.25, -300], [a + 0.5, -120, 'in']] }); }
E.obj('chT', 'chispas', { t0: w(5, 7) + 0.3, t1: w(5, 7) + 1.1, x: 140, y: -110, r0: 90, r1: 180, inspeccion: false });
E.temblor(w(5, 12), 12, 0.4); E.golpe(w(5, 12), 0.05);
E.obj('pulT', 'pulso', { t0: w(5, 12) + 0.15, t1: w(5, 12) + 0.8, x: 140, y: -230, r0: 40, r1: 150, inspeccion: false });

// ---------- 2 · activa los avisos del banco ----------
// 6: La(0) segunda(1) activa(2) los(3) avisos(4) del(5) banco(6)
// 7: Ver(0) la(1) cifra(2) en(3) cada(4) compra(5) te(6) devuelve(7) parte(8) de(9) ese(10) dolor(11)
// el interruptor de avisos se enciende; el móvil vibra en cada compra y la barra de DOLOR vuelve a subir a la mitad
E.numero(2, N[1].T, N[1].S, { desde: 'rotOcio', hacia: 'avisos' });
E.figura('yoP2', { t0: N[1].S - 0.1, t1: fin(2), x: -355, cara: true,
  poses: [[0, 'de_pie'], [w(6, 2), 'senalar'], [w(6, 5), 'celebrar'], [w(7, 0), 'pensar'], [w(7, 4), 'senalar'], [w(7, 7), 'encoger'], [w(7, 11), 'triste'], [wf(7, -1) + 0.3, 'de_pie']],
  sonrisa: [[0, 0.2], [w(6, 2), 0.8], [w(6, 5), 1.4], [w(7, 0), 0.3], [w(7, 7), -0.4], [w(7, 11), -0.9], [wf(7, -1) + 0.3, 0.4]] });
barra('avisos', { t0: N[1].S - 0.1, t1: fin(2), x: 60, y: -420, w: 200, h: 50, r: 50, rotulo: 'AVISOS DEL BANCO',
  f: [[w(6, 2), 0], [w(6, 4) + 0.2, 1, 'out']], barrido: [w(6, 5)], caja: [-100, -59, 200, 84] });
E.sfx(w(6, 2), 'fill');
E.obj('chAv', 'chispas', { t0: w(6, 4) + 0.2, t1: w(6, 4) + 1.0, x: 60, y: -420, r0: 80, r1: 170, inspeccion: false });
E.golpe(w(6, 4) + 0.2, 0.04);
E.obj('movil2', 'telefono', { t0: w(6, 5) - 0.1, t1: fin(2), x: 60, y: -150, w: 150, h: 250, pop: true, avisos: 0,
  brillo: [[0, 0.4], [w(7, 2), 0.4], [w(7, 2) + 0.1, 1]],
  vibra: [[w(7, 2), 0], [w(7, 2) + 0.08, 1], [w(7, 2) + 0.4, 0], [w(7, 4), 0], [w(7, 4) + 0.08, 1], [w(7, 4) + 0.35, 0], [w(7, 5) + 0.2, 0], [w(7, 5) + 0.28, 1], [w(7, 5) + 0.6, 0]],
  caja: [-75, -125, 150, 250] });
[w(7, 2), w(7, 4), w(7, 5) + 0.2].forEach((a, i) => {
  E.obj('pulA' + i, 'pulso', { t0: a, t1: a + 0.7, x: 60, y: -150, r0: 70, r1: 170, inspeccion: false });
  E.obj('eur' + i, 'pieza', { t0: a, t1: a + 0.6, entra: 0.05, sale: 0.2, x: 60, y: [[a, -150], [a + 0.55, -230, 'out']], r: 26, texto: '€', libre: true, inspeccion: false, sfx: false });
  E.sfx(a, 'coin'); });
barra('dolor2', { t0: w(7, 6) - 0.2, t1: fin(2), x: 290, y: -150, w: 180, h: 40, rotulo: 'DOLOR', sobrevive: true, r: 50,
  f: [[w(7, 7), 0], [w(7, 8) + 0.35, 0.5, 'out']], barrido: [w(7, 11)], caja: [-90, -56, 180, 76] });
E.sfx(w(7, 7), 'fill');
E.temblor(w(7, 11), 8, 0.3);
E.obj('chD2', 'chispas', { t0: w(7, 8) + 0.35, t1: w(7, 8) + 1.1, x: 290, y: -150, r0: 70, r1: 150, inspeccion: false });

// ---------- 3 · borra la tarjeta guardada ----------
// 8: La(0) tercera(1) borra(2) la(3) tarjeta(4) guardada(5) en(6) las(7) tiendas(8) de(9) internet(10)
// 9: Tener(0) que(1) teclear(2) los(3) números(4) te(5) da(6) un(7) minuto(8) para(9) pensarlo(10)
// la tarjeta guardada (cuatro bloques encendidos) se apaga y el botón de comprar se queda gris; al teclear, los bloques
// se rellenan uno a uno; «un minuto para pensarlo»: el temporizador de 1 MIN se completa
E.numero(3, N[2].T, N[2].S, { desde: 'dolor2', hacia: 'tarj' });
E.figura('yoP3', { t0: N[2].S - 0.1, t1: TC, x: -355, cara: true,
  poses: [[0, 'de_pie'], [w(8, 2), 'apartarse'], [w(8, 5), 'senalar'], [w(9, 0), 'coger'], [w(9, 5), 'de_pie'], [w(9, 8), 'pensar'], [wf(9, -1) + 0.2, 'celebrar']],
  sonrisa: [[0, 0.2], [w(8, 2), -0.2], [w(8, 5), 0.6], [w(9, 0), 0.4], [w(9, 8), 0.3], [wf(9, -1) + 0.2, 1.5]] });
E.obj('rotTj', 'rotulo', { t0: N[2].S - 0.05, t1: TC, sale: 0.2, x: 140, y: -470, size: 28, col: GRIS, pop: true,
  texto: [[0, 'TARJETA GUARDADA'], [w(8, 7), 'TIENDAS DE INTERNET'], [w(9, 0) - 0.1, 'TECLEAR LOS NÚMEROS']], caja: [-200, -17, 400, 34] });
E.obj('tarj', 'bloques', { t0: N[2].S - 0.1, t1: TC, x: 140, y: -375, n: 4, w: 380, h: 64, r: 60, pop: true, parte: 1,
  hechos: [[w(8, 4) - 0.1, 4], [w(8, 5) + 0.25, 0, 'inout'], [w(9, 1), 0], [w(9, 4) + 0.3, 4, 'lin']], barrido: [w(9, 4) + 0.35], caja: [-190, -42, 380, 84] });
E.sfx(w(8, 4) - 0.1, 'whoosh'); E.sfx(w(9, 1), 'fill');
E.obj('tienda', 'compra', { t0: w(8, 6) - 0.1, t1: w(9, 5) - 0.05, sale: 0.25, x: 140, y: -160, w: 220, h: 280,
  espera: 1, pulsa: [[w(8, 9), 0], [w(8, 9) + 0.15, 1], [w(8, 10) + 0.1, 0]], caja: [-110, -140, 220, 280] });
E.temblor(w(8, 9), 6, 0.25);
E.obj('chTj', 'chispas', { t0: w(9, 4) + 0.3, t1: w(9, 4) + 1.1, x: 140, y: -375, r0: 120, r1: 230, inspeccion: false });
E.golpe(w(9, 4) + 0.3, 0.04);
E.obj('reloj', 'temporizador', { t0: w(9, 5) + 0.05, t1: TC, x: 140, y: -165, r: 95, texto: '1', sub: 'MIN', pop: true,
  p: [[w(9, 7), 0], [wf(9, -1) + 0.2, 0.995, 'inout']], hecho: [[wf(9, -1) + 0.2, 0], [wf(9, -1) + 0.5, 0.995]], caja: [-110, -110, 220, 220] });
E.sfx(w(9, 7), 'fill');
E.obj('chR', 'chispas', { t0: wf(9, -1) + 0.4, t1: wf(9, -1) + 1.2, x: 140, y: -165, r0: 110, r1: 200, inspeccion: false });
E.destello(wf(9, -1) + 0.4, 0.12);

// ---------- cierre: resumen y envío ----------
// 10: Cuanto(0) más(1) fácil(2) es(3) pagar(4) más(5) fácil(6) es(7) gastar(8) de(9) más(10)
// 11: Mándaselo(0) a(1) ese(2) amigo(3) que(4) lo(5) paga(6) todo(7) con(8) el(9) móvil(10)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(10, 4), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, items: ['Efectivo', 'Avisos', 'Sin guardar'], gap: 270,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [w(10, 5)], caja: [-400, -60, 800, 200] });
E.obj('confC', 'confeti', { t0: wf(10, -1), t1: wf(10, -1) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(wf(10, -1), 0.22); E.golpe(wf(10, -1), 0.04);
E.figura('yoF', { t0: w(11, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(11, 1), 'senalar']] });
E.figura('amigo', { t0: w(11, 3), t1: D + 1, x: 330, talla: 340, color: 'gris', dir: -1, cara: true, poses: [[0, 'de_pie'], [w(11, 6), 'ofrecer']], sonrisa: 0.8 });
E.obj('enviar', 'enviar', { t0: w(11, 1), t1: D + 1, x: 110, y: -360, r: 64, pop: true, barrido: [w(11, 10)], vuelo: [[wf(11, -1), 0], [wf(11, -1) + 0.5, 1, 'in']] });
