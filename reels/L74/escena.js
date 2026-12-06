// L74 · El efecto señuelo (estilo B; reglas 15, 20, 21, 24)
// Idea visual: tres cubos de palomitas (pequeñas, medianas y grandes) con su precio; el mediano, apagado, empuja la
// elección al grande. Tres preguntas: quitar el cubo del medio y quedarte con uno (el bloque se rellena), dos barras
// «lo necesito» frente a «sale a cuenta» y un tarro que se llena mientras la etiqueta rueda de 4 a 7 €, y la barra del
// gasto que pasa la marca de lo que venías a gastar mientras el contador rueda de 4 € a 7 €.
// Regla 20: «Por cincuenta céntimos más.» va en bocadillo del muñeco durante el gancho; la voz solo narra.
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
const ROJO = '#e4574f';

E.camara([
  [0, [0, -380, 1.04]], [w(0, 5), [10, -385, 1.06]], [w(0, 10), [-15, -390, 1.07]], [w(1, 0), [0, -380, 1.02]], [w(1, 8), [10, -385, 1.04]],
  [w(1, 17), [20, -390, 1.07]], [w(2, 0), [0, -380, 1.02]], [w(2, 9), [10, -385, 1.05]], [w(3, 0), [0, -385, 1.04]], [N[0].T, [10, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(5, 0), [15, -385, 1.04]], [w(5, 6), [-10, -385, 1.05]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(7, 0), [-15, -385, 1.04]], [w(7, 5), [15, -385, 1.05]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(9, 0), [-10, -385, 1.04]], [w(9, 9), [10, -385, 1.05]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// ---------- gancho ----------
// 0: Las(0) palomitas(1) medianas(2) del(3) cine(4) están(5) para(6) que(7) compres(8) las(9) grandes(10)   [bocadillo «Por cincuenta céntimos más.»]
// 1: Pequeñas(0) a(1) 4(2) euros(3) medianas(4) a(5) 6,50(6) y(7) grandes(8) a(9) 7(10) Al(11) lado(12) de(13) las(14) medianas(15) las(16) grandes(17) parecen(18) una(19) ganga(20)
// 2: Se(0) llama(1) efecto(2) señuelo(3) una(4) opción(5) que(6) casi(7) nadie(8) elige(9) y(10) que(11) hace(12) que(13) la(14) más(15) cara(16) parezca(17) barata(18)
// 3: Tres(0) preguntas(1) antes(2) de(3) elegir(4)
const PX = 150, PY = -40, PS = 0.8;            // los tres cubos (planes) y sus centros en x
const CX = [PX - 184, PX, PX + 184];
const T3 = w(3, 0) - 0.1;
E.figura('yo', { t0: 0, t1: fin(0), x: -355, cara: true,
  poses: [[0, 'coger'], [w(0, 2), 'senalar'], [w(0, 5), 'pensar'], [w(0, 10), 'celebrar'],
    [w(1, 0), 'senalar'], [w(1, 11), 'pensar'], [w(1, 17), 'celebrar'],
    [w(2, 0), 'senalar'], [w(2, 7), 'apartarse'], [w(2, 14), 'senalar'], [w(2, 18), 'manos_cabeza'],
    [w(3, 0), 'pensar'], [w(3, 1), 'senalar']],
  sonrisa: [[0, 0.8], [w(0, 5), 0.2], [w(0, 10), 1.5], [w(1, 0), 0.6], [w(1, 11), 0.2], [w(1, 17), 1.5], [w(2, 0), 0.4], [w(2, 7), 0], [w(2, 18), -1.2],
    [w(3, 0), 0], [w(3, 1), 0.8]] });
E.obj('bocaH', 'bocadillo', { t0: 0.25, t1: w(1, 0) - 0.1, sale: 0.2, x: 20, y: -455, w: 410, h: 76, texto: 'Por cincuenta céntimos más.', size: 28, pop: true,
  on: [[0.25, 0], [0.7, 1]], caja: [-210, -38, 420, 102] });
// los cubos: el elegido se enciende; en «grandes» salta al grande
E.obj('cubos', 'planes', { t0: 0, t1: T3, sale: 0.25, x: PX, y: PY, s: PS, items: ['PEQUEÑAS', 'MEDIANAS', 'GRANDES'],
  sel: [[0, 0], [w(0, 2), 0], [w(0, 2) + 0.35, 1, 'inout'], [w(0, 10), 1], [w(0, 10) + 0.3, 2, 'back'],
    [w(1, 0), 2], [w(1, 0) + 0.3, 0, 'inout'], [w(1, 4), 0], [w(1, 4) + 0.3, 1, 'inout'], [w(1, 8), 1], [w(1, 8) + 0.3, 2, 'inout'],
    [w(1, 14), 2], [w(1, 14) + 0.3, 1, 'inout'], [w(1, 16), 1], [w(1, 16) + 0.3, 2, 'back'],
    [w(2, 4), 2], [w(2, 5), 1, 'inout'], [w(2, 8), 1], [w(2, 9) + 0.1, -1, 'inout'], [w(2, 15), -1], [w(2, 16), 2, 'back']],
  caja: [-290, -220, 630, 260] });
E.temblor(w(0, 10), 14, 0.45); E.golpe(w(0, 10), 0.05); E.destello(w(0, 10), 0.12);
E.obj('chH', 'chispas', { t0: w(0, 10) + 0.2, t1: w(0, 10) + 1.0, x: CX[2], y: -130, r0: 90, r1: 190, inspeccion: false });
// palomitas que saltan del cubo encendido desde el primer fotograma
for (let i = 0; i < 14; i++) { const a = i * 0.27, cx = i < 4 ? CX[0] : (i < 6 ? CX[1] : CX[2]), top = i < 4 ? -120 : (i < 6 ? -150 : -190);
  const dx = ((i * 37) % 70) - 35;
  E.obj('pal' + i, 'bola', { t0: a, t1: a + 0.6, entra: 0.05, sale: 0.15, r: 10, libre: true, sfx: false, inspeccion: false,
    x: [[a, cx], [a + 0.6, cx + dx]], y: [[a, top], [a + 0.25, top - 90, 'out'], [a + 0.6, top - 20, 'in']] }); }
// precios: cada cifra rueda cuando la voz la dice
const PR = [
  { id: 'pr4', x: CX[0], k: 2, v: 4, suf: ' €' },
  { id: 'pr6', x: CX[1], k: 6, v: 6, suf: ',50 €' },
  { id: 'pr7', x: CX[2], k: 10, v: 7, suf: ' €' },
];
PR.forEach(p => { const a = w(1, p.k);
  E.obj(p.id, 'contador', { t0: a - 0.15, t1: w(2, 1), sale: 0.2, x: p.x, y: -290, size: 54, col: p.id === 'pr7' ? AM : 'txt', suf: p.suf, miles: false, pop: true,
    v: [[a - 0.15, 0], [a + 0.3, p.v, 'out']], barrido: p.id === 'pr7' ? [w(1, 20)] : null, caja: [-85, -32, 170, 64] }); });
E.obj('ganga', 'rotulo', { t0: w(1, 19) - 0.05, t1: w(2, 0) - 0.05, sale: 0.15, x: PX, y: -460, texto: 'UNA GANGA', size: 34, col: AM, peso: 700, pop: true, caja: [-120, -20, 240, 40] });
E.obj('chG', 'chispas', { t0: w(1, 20), t1: w(1, 20) + 0.8, x: CX[2], y: -290, r0: 70, r1: 160, inspeccion: false });
E.golpe(w(1, 20), 0.04);
// «Se llama efecto señuelo»: el nombre; «una opción que casi nadie elige»: el mediano se marca y se apaga; «la más cara parezca barata»
E.obj('rotSen', 'rotulo', { t0: w(2, 1), t1: T3, sale: 0.2, x: PX, y: -460, texto: 'EFECTO SEÑUELO', size: 36, col: AM, peso: 700, pop: true, caja: [-170, -20, 340, 40] });
E.obj('chSen', 'chispas', { t0: w(2, 3), t1: w(2, 3) + 0.8, x: PX, y: -460, r0: 110, r1: 230, inspeccion: false });
E.golpe(w(2, 3), 0.04);
E.obj('tagSen', 'rotulo', { t0: w(2, 5) - 0.05, t1: T3, sale: 0.2, x: CX[1], y: -245, texto: 'SEÑUELO', size: 24, col: GRIS, pop: true, caja: [-70, -14, 140, 28] });
E.obj('barata', 'rotulo', { t0: w(2, 17) - 0.05, t1: T3, sale: 0.2, x: CX[2] + 10, y: -290, texto: 'BARATA', size: 30, col: AM, peso: 700, pop: true, caja: [-80, -18, 160, 36] });
E.obj('chB', 'chispas', { t0: w(2, 18), t1: w(2, 18) + 0.8, x: CX[2], y: -130, r0: 90, r1: 190, inspeccion: false });
E.temblor(w(2, 18), 10, 0.35);
// «Tres preguntas antes de elegir»: tres monedas con «?»; la primera crece y pasa a la pregunta uno
[0, 1, 2].forEach(i => { const a = w(3, 1) + i * 0.12;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 30 + i * 120, y: -300, r: 40, n: '?', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 1.35, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 0.4]], caja: [-40, -40, 80, 80] }); });
E.obj('rayosQ', 'rayos', { t0: w(3, 1), t1: fin(0), x: 30, y: -300, r: 260, z: -2, p: [[w(3, 1), 0], [wf(3, -1), 1, 'out']], inspeccion: false });
E.destello(wf(3, -1), 0.12);

// ---------- 1 · ¿qué pediría si solo hubiera dos tamaños? ----------
// 4: La(0) primera(1) qué(2) pediría(3) si(4) solo(5) hubiera(6) dos(7) tamaños(8)
// 5: Quita(0) la(1) opción(2) del(3) medio(4) y(5) mira(6) con(7) cuál(8) te(9) quedas(10)
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'b1_0' });
const BK = [{ x: -20, w: 120, h: 110, r: 'PEQUEÑAS' }, { x: 160, w: 140, h: 165, r: 'MEDIANAS' }, { x: 350, w: 160, h: 220, r: 'GRANDES' }];
E.figura('yoP1', { t0: N[0].S - 0.1, t1: fin(1), x: -355, cara: true,
  poses: [[0, 'de_pie'], [w(4, 2), 'pensar'], [w(4, 7), 'senalar'], [w(5, 0), 'coger'], [w(5, 4), 'apartarse'], [w(5, 6), 'pensar'], [w(5, 10), 'celebrar']],
  sonrisa: [[0, 0.2], [w(4, 2), 0], [w(4, 7), 0.6], [w(5, 0), 0.4], [w(5, 6), 0.2], [w(5, 10), 1.5]] });
BK.forEach((b, i) => { const a = N[0].S - 0.1 + i * 0.12; const medio = i === 1;
  E.obj('b1_' + i, 'bloques', { t0: a, t1: i === 0 ? fin(1) : N[1].T - 0.05, sale: 0.2, sobrevive: i === 0, n: 1, w: b.w, h: b.h, x: b.x, y: -b.h / 2, pop: true, refl: true, r: 55, oy: -b.h / 2,
    hechos: i === 0 ? [[w(5, 6), 0], [w(5, 10) + 0.2, 1, 'out']] : 0,
    luz: medio ? [[0, 1], [w(4, 7), 1], [w(4, 7) + 0.3, 0.4]] : 1,
    s: medio ? [[0, 1], [w(5, 0), 1], [w(5, 0) + 0.15, 1.08], [w(5, 4), 0.02, 'in']] : 1,
    caja: [-b.w / 2, -b.h / 2, b.w, b.h] });
  E.obj('b1r' + i, 'rotulo', { t0: a, t1: medio ? w(5, 4) : (i === 0 ? fin(1) - 0.2 : N[1].T - 0.05), sale: 0.2, x: b.x, y: 40, texto: b.r, size: 24, col: GRIS, pop: true, caja: [-75, -14, 150, 28] }); });
E.obj('pulsoQ', 'pulso', { t0: w(5, 4), t1: w(5, 4) + 0.6, x: BK[1].x, y: -80, r0: 30, r1: 140, inspeccion: false });
E.sfx(w(5, 1), 'whoosh');
E.obj('dos', 'contador', { t0: w(4, 6), t1: fin(1) - 0.2, sale: 0.2, x: 160, y: -400, size: 50, col: 'txt', suf: ' TAMAÑOS', miles: false, pop: true,
  v: [[w(4, 6), 3], [w(4, 7) + 0.35, 2, 'out']], barrido: [w(4, 8)], caja: [-160, -30, 320, 60] });
E.sfx(w(5, 6), 'fill');
E.obj('ch1', 'chispas', { t0: w(5, 10) + 0.2, t1: w(5, 10) + 1.0, x: BK[0].x, y: -55, r0: 70, r1: 170, inspeccion: false });
E.golpe(w(5, 10) + 0.2, 0.04); E.destello(w(5, 10) + 0.2, 0.1);

// ---------- 2 · ¿lo necesito o solo sale a cuenta? ----------
// 6: La(0) segunda(1) lo(2) necesito(3) o(4) solo(5) sale(6) a(7) cuenta(8)
// 7: Más(0) cantidad(1) por(2) poco(3) más(4) sigue(5) siendo(6) pagar(7) más(8)
E.numero(2, N[1].T, N[1].S, { desde: 'b1_0', hacia: 'barNec' });
E.figura('yoP2', { t0: N[1].S - 0.1, t1: fin(2), x: -355, cara: true,
  poses: [[0, 'de_pie'], [w(6, 2), 'pensar'], [w(6, 5), 'senalar'], [w(7, 0), 'ofrecer'], [w(7, 3), 'coger'], [w(7, 7), 'encoger'], [w(7, 8), 'manos_cabeza']],
  sonrisa: [[0, 0.2], [w(6, 2), 0], [w(6, 5), 0.6], [w(7, 0), 1], [w(7, 5), 0.2], [w(7, 8), -1.2]] });
E.obj('barNec', 'relleno', { t0: N[1].S - 0.1, t1: fin(2), x: PX, y: -450, w: 360, h: 42, pop: true, rotulo: 'LO NECESITO',
  f: [[w(6, 2), 0], [w(6, 3) + 0.3, 0.35, 'out']], caja: [-180, -55, 360, 76] });
E.obj('barCta', 'relleno', { t0: N[1].S + 0.1, t1: fin(2), x: PX, y: -345, w: 360, h: 42, pop: true, rotulo: 'SALE A CUENTA',
  f: [[w(6, 5), 0], [w(6, 8) + 0.3, 1, 'out']], barrido: [w(6, 8) + 0.3], caja: [-180, -55, 360, 76] });
E.sfx(w(6, 2), 'fill'); E.sfx(w(6, 5), 'fill');
E.obj('chCta', 'chispas', { t0: w(6, 8) + 0.3, t1: w(6, 8) + 1.1, x: PX + 170, y: -345, r0: 40, r1: 120, inspeccion: false });
// «Más cantidad»: el tarro de palomitas se llena; «por poco más… pagar más»: la etiqueta rueda de 4 a 7 €
E.obj('tarro2', 'tarro', { t0: w(7, 0) - 0.15, t1: fin(2), x: 20, w: 170, h: 220, pop: true, rotulo: 'CANTIDAD',
  nivel: [[w(7, 0), 0.1], [w(7, 1) + 0.5, 0.9, 'out']], caja: [-85, -220, 170, 280] });
E.sfx(w(7, 0), 'fill');
for (let i = 0; i < 5; i++) { const a = w(7, 0) + i * 0.13;
  E.obj('cae' + i, 'bola', { t0: a, t1: a + 0.45, entra: 0.05, sale: 0.12, r: 11, libre: true, sfx: false, inspeccion: false,
    x: 20 + ((i * 29) % 60) - 30, y: [[a, -330], [a + 0.45, -150, 'in']] }); }
E.obj('etiq2', 'etiqueta', { t0: w(7, 2) - 0.15, t1: fin(2), x: 300, y: -140, w: 240, h: 100, pop: true, sobrevive: true, r: 60,
  v: [[w(7, 2), 4], [w(7, 3), 4], [w(7, 4) + 0.4, 7, 'out']], barrido: [w(7, 8)], caja: [-120, -50, 240, 100] });
E.obj('pagar', 'rotulo', { t0: w(7, 7) - 0.05, t1: fin(2) - 0.2, sale: 0.15, x: 300, y: -235, texto: 'PAGAR MÁS', size: 28, col: ROJO, peso: 700, pop: true, caja: [-90, -17, 180, 34] });
E.temblor(w(7, 8), 12, 0.4); E.golpe(w(7, 8), 0.04);

// ---------- 3 · ¿cuánto pensaba gastar al entrar? ----------
// 8: La(0) tercera(1) cuánto(2) pensaba(3) gastar(4) al(5) entrar(6)
// 9: Si(0) venías(1) a(2) por(3) las(4) de(5) 4(6) euros(7) y(8) sales(9) con(10) las(11) de(12) 7(13) el(14) señuelo(15) ha(16) funcionado(17)
E.numero(3, N[2].T, N[2].S, { desde: 'etiq2', hacia: 'puerta3' });
E.figura('yoP3', { t0: N[2].S - 0.1, t1: TC, x: [[0, -355], [w(9, 9), -355], [w(9, 12), -300, 'inout']], cara: true,
  poses: [[0, 'de_pie'], [w(8, 2), 'pensar'], [w(8, 5), 'senalar'], [w(9, 0), 'de_pie'], [w(9, 1), 'ofrecer'], [w(9, 9), 'andar'], [w(9, 12), 'encoger'], [w(9, 13), 'manos_cabeza'], [w(9, 15), 'senalar']],
  sonrisa: [[0, 0.2], [w(8, 2), 0], [w(8, 5), 0.6], [w(9, 1), 0.8], [w(9, 13), -1.2], [w(9, 15), -0.4]] });
E.obj('puerta3', 'puerta', { t0: N[2].S - 0.1, t1: w(9, 0) - 0.05, sale: 0.2, x: 250, w: 200, h: 360, pop: true, refl: true, r: 60, oy: -180,
  p: [[w(8, 4), 0], [w(8, 6) + 0.3, 0.7, 'out']], caja: [-100, -360, 200, 360] });
E.obj('rotEnt', 'rotulo', { t0: w(8, 5) - 0.05, t1: w(9, 0) - 0.05, sale: 0.15, x: 250, y: -420, texto: 'AL ENTRAR', size: 30, col: AM, peso: 700, pop: true, caja: [-100, -18, 200, 36] });
E.obj('pulsoE', 'pulso', { t0: w(8, 6) + 0.3, t1: w(8, 6) + 0.9, x: 250, y: -180, r0: 40, r1: 150, inspeccion: false });
// la barra del gasto: llega a la marca de lo que venías a gastar y la pasa
const M4 = 4 / 7;
E.obj('gasto', 'barra', { t0: w(9, 0) - 0.05, t1: TC, x: 120, y: -310, w: 460, h: 48, pop: true, marca: M4, rotMarca: 'VENÍAS',
  marcas: [[M4, '4 €'], [1, '7 €']], f: [[w(9, 1), 0], [w(9, 7) + 0.3, M4, 'out'], [w(9, 10), M4], [w(9, 13) + 0.3, 1, 'out']], caja: [-230, -100, 460, 170] });
E.sfx(w(9, 1), 'fill'); E.sfx(w(9, 10), 'fill');
E.obj('euros', 'contador', { t0: w(9, 0), t1: TC, x: 120, y: -150, size: 90, col: AM, suf: ' €', miles: false, pop: true,
  v: [[w(9, 1), 0], [w(9, 7) + 0.3, 4, 'out'], [w(9, 10), 4], [w(9, 13) + 0.3, 7, 'out']], barrido: [w(9, 15)], caja: [-120, -50, 240, 100] });
E.obj('rotFun', 'rotulo', { t0: w(9, 14) - 0.05, t1: TC, x: 120, y: -460, texto: 'EFECTO SEÑUELO', size: 34, col: ROJO, peso: 700, pop: true, caja: [-160, -20, 320, 40] });
E.temblor(w(9, 13) + 0.3, 12, 0.4);
E.obj('ch3', 'chispas', { t0: w(9, 17), t1: w(9, 17) + 0.8, x: 120, y: -150, r0: 90, r1: 190, inspeccion: false });
E.golpe(w(9, 17), 0.04); E.destello(w(9, 17), 0.12);

// ---------- cierre: resumen y envío ----------
// 10: La(0) opción(1) que(2) casi(3) nadie(4) compra(5) es(6) la(7) que(8) más(9) hace(10) vender(11)
// 11: Mándaselo(0) a(1) ese(2) amigo(3) que(4) siempre(5) acaba(6) con(7) el(8) tamaño(9) grande(10)
E.sfx(TC, 'cut');
E.obj('rayosC', 'rayos', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(10, 5), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, items: ['Dos tamaños', '¿Lo necesito?', 'Al entrar'], gap: 270,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [w(10, 9)], caja: [-400, -60, 800, 200] });
E.obj('confC', 'confeti', { t0: wf(10, -1), t1: wf(10, -1) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(wf(10, -1), 0.22); E.golpe(wf(10, -1), 0.04);
E.figura('yoF', { t0: w(11, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(11, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(11, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(11, 9)], vuelo: [[wf(11, -1), 0], [wf(11, -1) + 0.5, 1, 'in']] });
