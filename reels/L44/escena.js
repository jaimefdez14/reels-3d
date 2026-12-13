// L44 · Pérdida de poder adquisitivo (estilo B; reglas 15, 20, 21, 24), escena hecha a mano el 13-12-2026.
// Idea visual: el saldo (10.000 €) no se mueve, pero la pila de monedas de «lo que compra» se encoge a 8.600 mientras
// los precios suben. Punto 1: un tarro de imprevistos que se llena hasta 3 meses. Punto 2: la pila que crece cuando el
// dinero rinde; al 0 % se queda gris. Punto 3: dos barras, RINDE contra PRECIOS; si la de precios gana, pierdes aunque el
// saldo crezca. Cierre: resumen y envío. Regla 20: «Ahí no se pierde nada.» va en bocadillo, sin voz.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
const AM = '#e6ce46', GRIS = '#9a9c9b', ROJO = '#e4574f';
const YX = -370, TALLA = 430;

E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.2 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(3, 0), gap: 70, y: 360 } });

const N = [4, 6, 8].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(10, 0) - 0.1;

E.camara([
  [0, [0, -380, 1.04]], [w(0, 8), [-5, -385, 1.06]], [w(1, 0), [0, -380, 1.03]], [w(1, 8), [10, -390, 1.07]], [w(1, 16), [0, -385, 1.04]],
  [w(2, 0), [0, -380, 1.02]], [w(2, 6), [5, -390, 1.06]], [w(3, 0), [0, -385, 1.04]], [N[0].T, [5, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(5, 0), [10, -385, 1.04]], [w(5, 7), [-10, -385, 1.06]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(7, 0), [-10, -385, 1.04]], [w(7, 9), [10, -390, 1.07]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(9, 0), [-10, -385, 1.04]], [w(9, 11), [10, -390, 1.07]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// ---------- gancho ----------
// 0: Tienes(0) 10.000(1) euros(2) en(3) la(4) cuenta(5) y(6) el(7) saldo(8) no(9) ha(10) bajado(11) en(12) cinco(13) años(14)
// 1: Aun(0) así(1) has(2) perdido(3) dinero(4) Si(5) los(6) precios(7) suben(8) un(9) 3(10) %(11) al(12) año(13) hoy(14) esos(15) 10.000(16)
//    euros(17) compran(18) lo(19) mismo(20) que(21) 8.600(22) hace(23) cinco(24) años(25)
// 2: Se(0) llama(1) pérdida(2) de(3) poder(4) adquisitivo(5) la(6) cifra(7) no(8) baja(9) lo(10) que(11) compras(12) con(13) ella(14) sí(15)
// 3: Tres(0) reglas(1) para(2) que(3) no(4) te(5) pase(6)
E.figura('yo', { t0: 0, t1: N[0].T, sale: 0.25, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(0, 1), 'senalar'], [w(0, 8), 'celebrar'], [w(1, 0), 'encoger'], [w(1, 2), 'manos_cabeza'], [w(1, 5), 'pensar'],
    [w(1, 14), 'senalar'], [w(1, 22), 'triste'], [w(2, 0), 'de_pie'], [w(2, 2), 'ofrecer'], [w(2, 10), 'senalar'], [w(3, 0), 'pensar'], [w(3, 2), 'senalar']],
  sonrisa: [[0, 0.6], [w(0, 8), 1.4], [w(1, 0), -0.4], [w(1, 2), -1.3], [w(1, 5), -0.3], [w(1, 22), -1], [w(2, 2), 0], [w(3, 0), 0.4]] });
// saldo: rueda hasta 10.000 y ya no se mueve
E.obj('saldo', 'contador', { t0: 0, t1: w(3, 0), sale: 0.25, x: 240, y: -460, size: 76, suf: ' €', pop: true,
  v: [[w(0, 1), 0], [w(0, 2) + 0.4, 10000, 'out']], barrido: [w(0, 9), w(2, 9)], caja: [-190, -44, 380, 88] });
E.obj('rotSaldo', 'rotulo', { t0: w(0, 7), t1: w(3, 0), sale: 0.2, x: 240, y: -395, texto: 'SALDO', size: 30, col: GRIS, peso: 700, pop: true, caja: [-60, -18, 120, 36] });
E.sfx(w(0, 1), 'fill');
// lo que compra ese dinero: una pila de diez monedas
E.obj('pila0', 'pila', { t0: w(0, 3), t1: w(3, 0), sale: 0.25, x: 60, y: 40, n: 10, w: 170, hh: 28, pop: true,
  k: [[w(0, 3), 0], [w(0, 5) + 0.3, 10, 'out'], [w(1, 18), 10], [w(1, 22) + 0.4, 8.6, 'inout']], caja: [-85, -268, 170, 268] });
E.obj('cal0', 'contador', { t0: w(0, 12), t1: w(1, 3), sale: 0.2, x: 300, y: -150, size: 50, suf: ' AÑOS', miles: false, col: 'txt', pop: true,
  v: [[w(0, 13), 0], [w(0, 14) + 0.3, 5, 'out']], caja: [-120, -30, 240, 60] });
E.obj('boca', 'bocadillo', { t0: w(0, 9), t1: w(1, 2), sale: 0.2, x: -125, y: -480, w: 300, h: 76, texto: 'Ahí no se pierde nada.', size: 27, pop: true,
  on: [[w(0, 9), 0], [w(0, 9) + 0.3, 1]], caja: [-150, -38, 300, 102] });
// «has perdido dinero»
E.temblor(w(1, 3), 12, 0.4); E.golpe(w(1, 3), 0.05);
E.obj('rotPerd', 'rotulo', { t0: w(1, 2), t1: w(1, 6), sale: 0.15, x: 160, y: -310, texto: 'HAS PERDIDO', size: 44, col: ROJO, peso: 700, pop: true, caja: [-150, -26, 300, 52] });
// «los precios suben un 3 % al año»
E.obj('prec', 'contador', { t0: w(1, 6), t1: w(2, 0), sale: 0.2, x: 300, y: -300, size: 56, pre: '+', suf: ' %', miles: false, col: ROJO, pop: true,
  v: [[w(1, 9), 0], [w(1, 11) + 0.3, 3, 'out']], caja: [-110, -32, 220, 64] });
E.obj('rotPrec', 'rotulo', { t0: w(1, 6), t1: w(2, 0), sale: 0.2, x: 300, y: -240, texto: 'PRECIOS', size: 28, col: GRIS, peso: 700, pop: true, caja: [-70, -18, 140, 36] });
// «compran lo mismo que 8.600»: la pila pierde monedas y su contador baja
E.obj('compra', 'contador', { t0: w(1, 15), t1: w(3, 0), sale: 0.2, x: 310, y: -60, size: 52, suf: ' €', col: 'txt', pop: true,
  v: [[w(1, 15), 10000], [w(1, 21), 10000], [w(1, 22) + 0.5, 8600, 'inout']], caja: [-130, -30, 260, 60] });
E.obj('rotCompra', 'rotulo', { t0: w(1, 18), t1: w(3, 0), sale: 0.2, x: 310, y: 0, texto: 'LO QUE COMPRA', size: 26, col: GRIS, peso: 700, pop: true, caja: [-110, -16, 220, 32] });
E.sfx(w(1, 22), 'whoosh'); E.temblor(w(1, 22) + 0.5, 8, 0.3);
// «pérdida de poder adquisitivo»
E.obj('rotNombre', 'rotulo', { t0: w(2, 1), t1: w(3, 0), sale: 0.25, x: 20, y: -320, texto: 'PÉRDIDA DE PODER ADQUISITIVO', size: 33, col: AM, peso: 700, pop: true, caja: [-290, -20, 580, 40] });
E.obj('chNombre', 'chispas', { t0: w(2, 5), t1: w(2, 5) + 0.8, x: 20, y: -320, r0: 220, r1: 340, inspeccion: false });
E.golpe(w(2, 5), 0.05); E.destello(w(2, 5), 0.1);
E.obj('chSaldo', 'chispas', { t0: w(2, 9), t1: w(2, 9) + 0.8, x: 240, y: -460, r0: 160, r1: 260, inspeccion: false });
E.temblor(w(2, 15), 8, 0.3);
// «Tres reglas»
[0, 1, 2].forEach(i => { const a = w(3, 0) + 0.3 + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 30 + i * 120, y: -460, r: 40, n: '€', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 0.4]], caja: [-40, -40, 80, 80] }); });
E.destello(wf(3, -1), 0.12);

// ---------- 1 · separa el dinero según cuándo lo vayas a necesitar ----------
// 4: La(0) primera(1) separa(2) el(3) dinero(4) según(5) cuándo(6) lo(7) vayas(8) a(9) necesitar(10)
// 5: Tres(0) meses(1) de(2) gastos(3) siempre(4) a(5) mano(6) Ese(7) dinero(8) sí(9) puede(10) estar(11) parado(12) es(13) para(14) imprevistos(15)
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'tarro1' });
E.figura('yo1', { t0: N[0].S - 0.1, t1: fin(1), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(4, 2), 'coger'], [w(4, 6), 'pensar'], [w(5, 0), 'meter'], [w(5, 4), 'senalar'], [w(5, 7), 'ofrecer'], [w(5, 13), 'celebrar']],
  sonrisa: [[0, 0.4], [w(4, 2), 0.8], [w(5, 0), 1], [w(5, 13), 1.5]] });
E.obj('tarro1', 'tarro', { t0: N[0].S - 0.1, t1: fin(1), x: 0, y: 0, w: 190, h: 260, rotulo: 'A MANO', pop: true, sobrevive: true,
  nivel: [[w(5, 0), 0], [w(5, 3) + 0.4, 1, 'out']], tapa: [[w(5, 12), 0], [w(5, 13) + 0.3, 1, 'out']], caja: [-95, -260, 190, 300] });
E.obj('pila1', 'pila', { t0: w(4, 5), t1: fin(1), sale: 0.2, x: 300, y: 0, n: 7, w: 150, hh: 26, pop: true, k: [[w(4, 5), 0], [w(4, 10) + 0.3, 7, 'out']], caja: [-75, -170, 150, 170] });
E.obj('rotLejos', 'rotulo', { t0: w(4, 8), t1: fin(1), sale: 0.2, x: 300, y: 50, texto: 'MÁS ADELANTE', size: 24, col: GRIS, peso: 700, pop: true, caja: [-100, -15, 200, 30] });
E.sfx(w(5, 0), 'fill');
E.obj('meses1', 'contador', { t0: w(5, 0), t1: fin(1), x: 0, y: -380, size: 60, suf: ' MESES', miles: false, pop: true,
  v: [[w(5, 0), 0], [w(5, 3) + 0.4, 3, 'out']], caja: [-150, -34, 300, 68] });
E.obj('rotImp', 'rotulo', { t0: w(5, 14), t1: fin(1), sale: 0.15, x: 0, y: -470, texto: 'IMPREVISTOS', size: 40, col: AM, peso: 700, pop: true, caja: [-140, -24, 280, 48] });
E.obj('ch1', 'chispas', { t0: w(5, 15), t1: w(5, 15) + 0.8, x: 0, y: -130, r0: 140, r1: 240, inspeccion: false });
E.golpe(w(5, 15), 0.04);

// ---------- 2 · lo que no vas a tocar en años, que no se quede parado ----------
// 6: La(0) segunda(1) lo(2) que(3) no(4) vas(5) a(6) tocar(7) en(8) años(9) que(10) no(11) se(12) quede(13) parado(14)
// 7: Una(0) cuenta(1) remunerada(2) o(3) un(4) depósito(5) ya(6) pagan(7) algo(8) Al(9) cero(10) por(11) ciento(12) pierdes(13) seguro(14)
E.numero(2, N[1].T, N[1].S, { desde: 'tarro1', hacia: 'pila2' });
E.figura('yo2', { t0: N[1].S - 0.1, t1: fin(2), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(6, 2), 'apartarse'], [w(6, 10), 'senalar'], [w(7, 0), 'ofrecer'], [w(7, 7), 'celebrar'], [w(7, 9), 'encoger'], [w(7, 13), 'triste']],
  sonrisa: [[0, 0.3], [w(6, 10), 0.6], [w(7, 7), 1.4], [w(7, 9), -0.6], [w(7, 13), -1.2]] });
E.obj('pila2', 'pila', { t0: N[1].S - 0.1, t1: fin(2), x: 120, y: 0, n: 10, w: 170, hh: 28, pop: true, sobrevive: true,
  k: [[0, 5], [w(7, 6), 5], [w(7, 8) + 0.4, 9, 'out']], caja: [-85, -268, 170, 268] });
E.obj('rotAnios2', 'rotulo', { t0: w(6, 7), t1: w(7, 0), sale: 0.2, x: 120, y: -330, texto: 'AÑOS SIN TOCAR', size: 34, col: GRIS, peso: 700, pop: true, caja: [-150, -20, 300, 40] });
E.obj('rinde2', 'contador', { t0: w(7, 0), t1: w(7, 9), sale: 0.2, x: 120, y: -360, size: 60, pre: '+', suf: ' %', miles: false, pop: true,
  v: [[w(7, 6), 0], [w(7, 8) + 0.4, 2, 'out']], caja: [-110, -34, 220, 68] });
E.sfx(w(7, 6), 'fill');
E.obj('pulso2', 'pulso', { t0: w(7, 8), t1: w(7, 8) + 0.7, x: 120, y: -130, r0: 60, r1: 200, inspeccion: false });
E.obj('cero2', 'contador', { t0: w(7, 9), t1: fin(2), sale: 0.15, x: 120, y: -360, size: 60, suf: ' %', miles: false, col: ROJO, pop: true, v: 0, caja: [-90, -34, 180, 68] });
E.obj('rotPierdes', 'rotulo', { t0: w(7, 13), t1: fin(2), sale: 0.15, x: 120, y: -450, texto: 'PIERDES', size: 44, col: ROJO, peso: 700, pop: true, caja: [-110, -26, 220, 52] });
E.temblor(w(7, 13), 12, 0.4); E.golpe(w(7, 13), 0.04);

// ---------- 3 · una vez al año, compara lo que rinde tu dinero con lo que suben los precios ----------
// 8: La(0) tercera(1) una(2) vez(3) al(4) año(5) compara(6) lo(7) que(8) rinde(9) tu(10) dinero(11) con(12) lo(13) que(14) han(15) subido(16) los(17) precios(18)
// 9: Si(0) tu(1) dinero(2) rinde(3) menos(4) de(5) lo(6) que(7) suben(8) los(9) precios(10) pierdes(11) aunque(12) el(13) saldo(14) crezca(15)
E.numero(3, N[2].T, N[2].S, { desde: 'pila2', hacia: 'bRinde' });
E.figura('yo3', { t0: N[2].S - 0.1, t1: TC, sale: 0.2, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(8, 2), 'pensar'], [w(8, 6), 'senalar'], [w(8, 12), 'ofrecer'], [w(9, 0), 'pensar'], [w(9, 11), 'manos_cabeza']],
  sonrisa: [[0, 0.4], [w(8, 6), 0.8], [w(9, 0), 0], [w(9, 11), -1.2]] });
E.obj('cal3', 'dias', { t0: N[2].S, t1: w(8, 6), sale: 0.2, x: 110, y: -470, letras: ['E', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'], gap: 46, pop: true,
  luz: [[w(8, 2), -1], [w(8, 5) + 0.2, 11, 'lin']], caja: [-270, -28, 540, 56] });
E.obj('rotRinde', 'rotulo', { t0: w(8, 7), t1: TC, sale: 0.2, x: -60, y: -470, texto: 'RINDE', size: 30, col: AM, peso: 700, pop: true, caja: [-60, -18, 120, 36] });
E.obj('bRinde', 'barra', { t0: N[2].S - 0.1, t1: TC, sale: 0.2, x: 140, y: -400, w: 420, h: 56, pop: true, f: [[w(8, 7), 0], [w(8, 11) + 0.3, 0.35, 'out']], caja: [-210, -28, 420, 56] });
E.sfx(w(8, 7), 'fill');
E.obj('rotPrec3', 'rotulo', { t0: w(8, 13), t1: TC, sale: 0.2, x: -45, y: -280, texto: 'PRECIOS', size: 30, col: ROJO, peso: 700, pop: true, caja: [-75, -18, 150, 36] });
E.obj('bPrec', 'barra', { t0: w(8, 13), t1: TC, sale: 0.2, x: 140, y: -210, w: 420, h: 56, pop: true, f: [[w(8, 13), 0], [w(8, 18) + 0.3, 0.6, 'out']], caja: [-210, -28, 420, 56] });
E.sfx(w(8, 13), 'fill');
E.obj('saldo3', 'contador', { t0: w(9, 12), t1: TC, sale: 0.2, x: 140, y: -40, size: 60, suf: ' €', col: 'txt', pop: true,
  v: [[w(9, 13), 10000], [w(9, 15) + 0.4, 10200, 'out']], caja: [-170, -34, 340, 68] });
E.obj('rotPierdes3', 'rotulo', { t0: w(9, 11), t1: TC, sale: 0.15, x: 140, y: 50, texto: 'PIERDES', size: 40, col: ROJO, peso: 700, pop: true, caja: [-100, -24, 200, 48] });
E.temblor(w(9, 11), 10, 0.35);

// ---------- cierre: resumen y envío ----------
// 10: Que(0) el(1) saldo(2) no(3) baje(4) no(5) quiere(6) decir(7) que(8) no(9) estés(10) perdiendo(11)
// 11: Mándaselo(0) a(1) ese(2) amigo(3) que(4) presume(5) de(6) no(7) haber(8) tocado(9) nunca(10) sus(11) ahorros(12)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(10, 6), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, items: ['Separa', 'Que rinda', 'Compara'], gap: 270,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [w(10, 11)], caja: [-400, -60, 800, 200] });
E.obj('confC', 'confeti', { t0: wf(10, -1), t1: wf(10, -1) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(wf(10, -1), 0.22); E.golpe(wf(10, -1), 0.04);
E.figura('yoF', { t0: w(11, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(11, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(11, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(11, 12)], vuelo: [[wf(11, -1), 0], [wf(11, -1) + 0.5, 1, 'in']] });
