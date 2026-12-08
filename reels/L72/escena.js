// L72 · Pagar con el móvil (estilo B; reglas 15, 20, 21, 24), escena rehecha a mano el 08-12-2026.
// Idea visual: el muñeco paga con el móvil café, cena y taxi y se le amontonan los tiques. Una barra «DOLOR» sube con
// el billete de 50 que se va volando y baja a nada con el móvil. Subasta del MIT: dos barras de puja, con tarjeta el
// doble. Punto 1: el fajo del lunes baja día a día y se acaba; el lunes siguiente se rellena. Punto 2: el móvil vibra
// con cada aviso (el contador de avisos rueda) y la barra del dolor vuelve a subir un poco. Punto 3: la tarjeta guardada
// se tacha en la tienda; el muñeco busca la cartera y corre un minuto para pensarlo.
// Regla 20: «Con el móvil, por favor.» va en bocadillo del muñeco durante el gancho; la voz solo narra.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.15 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(4, 0), gap: 70, y: 360 } });

const N = [5, 7, 9].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(11, 0) - 0.1;   // resumen
const AM = '#e6ce46', GRIS = '#9a9c9b', ROJO = '#e4574f';
const YX = -370, TALLA = 430;

E.camara([
  [0, [0, -380, 1.04]], [w(0, 7), [-5, -385, 1.06]], [w(0, 12), [-15, -390, 1.07]], [w(1, 0), [0, -380, 1.03]], [w(1, 6), [-10, -385, 1.05]],
  [w(2, 0), [0, -380, 1.02]], [w(2, 8), [10, -385, 1.05]], [w(2, 15), [-10, -390, 1.06]], [w(3, 0), [0, -380, 1.03]], [w(3, 11), [10, -385, 1.05]],
  [w(4, 0), [0, -385, 1.04]], [N[0].T, [5, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(6, 0), [10, -385, 1.04]], [w(6, 12), [-10, -385, 1.06]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(8, 0), [-10, -385, 1.04]], [w(8, 7), [10, -385, 1.06]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(10, 0), [-10, -385, 1.04]], [w(10, 8), [10, -385, 1.06]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);
const tel = (id, o) => E.obj(id, 'telefono', Object.assign({ x: -150, y: -285, w: 90, h: 160, pop: true, caja: [-45, -80, 90, 160] }, o));

// ---------- gancho ----------
// 0: Pagas(0) el(1) café(2) con(3) el(4) móvil(5) la(6) cena(7) con(8) el(9) móvil(10) el(11) taxi(12) con(13) el(14) móvil(15)
// 1: Y(0) a(1) fin(2) de(3) mes(4) no(5) entiendes(6) cómo(7) has(8) gastado(9) tanto(10)
// 2: Es(0) que(1) pagar(2) así(3) no(4) duele(5) Soltar(6) un(7) billete(8) de(9) 50(10) sí(11) lo(12) ves(13) irse(14) Acercar(15) el(16) móvil(17) nada(18)
// 3: En(0) una(1) subasta(2) del(3) MIT(4) lo(5) midieron(6) quienes(7) pagaban(8) con(9) tarjeta(10) ofrecieron(11) hasta(12) el(13) doble(14) por(15) las(16) mismas(17) entradas(18)
// 4: Tres(0) reglas(1) para(2) que(3) vuelva(4) a(5) doler(6) un(7) poco(8)
E.figura('yo', { t0: 0, t1: N[0].T, sale: 0.25, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'senalar'], [w(1, 0), 'pensar'], [w(1, 6), 'manos_cabeza'],
    [w(2, 0), 'senalar'], [w(2, 6), 'ofrecer'], [w(2, 13), 'triste'], [w(2, 15), 'senalar'],
    [w(3, 0), 'pensar'], [w(3, 8), 'ofrecer'], [w(3, 14), 'encoger'],
    [w(4, 0), 'pensar'], [w(4, 2), 'senalar']],
  sonrisa: [[0, 1.2], [w(1, 0), 0.3], [w(1, 6), -1.3], [w(2, 0), 1], [w(2, 8), 0], [w(2, 13), -1.4], [w(2, 15), 1.2], [w(3, 0), 0.4], [w(4, 0), 0.6]] });
tel('tel0', { t0: 0, t1: w(2, 6), sale: 0.2, vibra: [[w(0, 5), 0], [w(0, 5) + 0.1, 1], [w(0, 5) + 0.4, 0], [w(0, 10), 0], [w(0, 10) + 0.1, 1], [w(0, 10) + 0.4, 0], [w(0, 15), 0], [w(0, 15) + 0.1, 1], [w(0, 15) + 0.4, 0]] });
// café, cena, taxi: cada uno se enciende con su «móvil» y suelta su tique en el montón
[['CAFÉ', 2, 5], ['CENA', 7, 10], ['TAXI', 12, 15]].forEach(([s, a, b], i) => {
  E.obj('fila' + i, 'rotulo', { t0: i === 0 ? 0 : w(0, a) - 0.1, t1: w(2, 0), sale: 0.25, x: 260, y: -470 + i * 80, texto: s, size: 44, peso: 700, pop: true,
    col: AM, luz: [[0, 0.45], [w(0, b) - 0.05, 0.45], [w(0, b) + 0.15, 1]], caja: [-80, -24, 160, 48] });
  E.obj('pulsoF' + i, 'pulso', { t0: w(0, b), t1: w(0, b) + 0.6, x: -150, y: -285, r0: 30, r1: 110, inspeccion: false });
  E.sfx(w(0, b), 'pop'); });
E.obj('tiques', 'papeles', { t0: 0, t1: w(2, 0), sale: 0.25, x: 260, y: -6, n: 14,
  k: [[0, 0], [w(0, 5), 0], [w(0, 5) + 0.3, 2], [w(0, 10), 2], [w(0, 10) + 0.3, 4], [w(0, 15), 4], [w(0, 15) + 0.3, 6], [w(1, 5), 6], [w(1, 10), 14, 'lin']], caja: [-95, -240, 190, 245] });
E.golpe(w(0, 15), 0.04);
E.obj('boca', 'bocadillo', { t0: w(0, 1), t1: w(0, 15), sale: 0.2, x: -60, y: -470, w: 330, h: 76, texto: 'Con el móvil, por favor.', size: 28, pop: true,
  on: [[w(0, 1), 0], [w(0, 1) + 0.3, 1]], caja: [-165, -38, 330, 102] });
E.sfx(w(1, 5), 'fill');
E.obj('maraña1', 'maraña', { t0: w(1, 6), t1: w(2, 0), sale: 0.2, x: YX, y: -490, r: 40, p: [[w(1, 6), 0], [w(1, 9), 1, 'out']], rot: [[w(1, 6), 0], [w(2, 0), 0.7, 'lin']], caja: [-55, -32, 110, 64] });
E.temblor(w(1, 10), 14, 0.45); E.golpe(w(1, 10), 0.05);
// «pagar así no duele»: la barra del dolor; sube con el billete que se va y baja a nada con el móvil
E.obj('dolor', 'relleno', { t0: w(2, 0) + 0.1, t1: w(3, 0), sale: 0.25, x: 200, y: -460, w: 400, h: 52, pop: true, rotulo: 'DOLOR',
  f: [[w(2, 0), 0], [w(2, 10), 0], [w(2, 11) + 0.3, 0.9, 'out'], [w(2, 15), 0.9], [w(2, 18), 0.04, 'inout']], caja: [-200, -60, 400, 86] });
E.sfx(w(2, 10), 'fill');
E.obj('bill', 'billete', { t0: w(2, 8) - 0.1, t1: w(2, 14) + 0.4, sale: 0.15, w: 220, h: 110, pop: true, estela: 5,
  x: [[0, -130], [w(2, 13), -130], [w(2, 14) + 0.3, 330, 'in']], y: [[0, -290], [w(2, 13), -290], [w(2, 14) + 0.3, -120, 'in']], rot: [[w(2, 13), 0], [w(2, 14) + 0.3, 0.6]],
  caja: [-110, -55, 220, 110] });
E.sfx(w(2, 13), 'whoosh');
E.temblor(w(2, 11), 10, 0.35);
tel('tel1', { t0: w(2, 15), t1: w(3, 0), sale: 0.2 });
E.obj('pulsoT1', 'pulso', { t0: w(2, 17), t1: w(2, 17) + 0.6, x: -150, y: -285, r0: 30, r1: 110, inspeccion: false });
// «En una subasta del MIT»: dos pujas por las mismas entradas
E.obj('rotMIT', 'rotulo', { t0: w(3, 0) + 0.3, t1: N[0].T, sale: 0.25, x: 170, y: -480, texto: 'SUBASTA DEL MIT', size: 40, col: AM, peso: 700, pop: true, caja: [-190, -24, 380, 48] });
E.golpe(w(3, 4), 0.04);
E.obj('pujaE', 'relleno', { t0: w(3, 5), t1: w(4, 0), sale: 0.25, x: 200, y: -340, w: 400, h: 52, pop: true, rotulo: 'EN EFECTIVO',
  f: [[w(3, 6), 0], [w(3, 7) + 0.3, 0.45, 'out']], caja: [-200, -60, 400, 86] });
E.obj('pujaT', 'relleno', { t0: w(3, 7), t1: w(4, 0), sale: 0.25, x: 200, y: -210, w: 400, h: 52, pop: true, rotulo: 'CON TARJETA',
  f: [[w(3, 11), 0], [w(3, 14) + 0.2, 0.9, 'out']], barrido: [w(3, 14) + 0.25], caja: [-200, -60, 400, 86] });
E.sfx(w(3, 6), 'fill'); E.sfx(w(3, 11), 'fill');
E.obj('tarj3', 'tarjeta', { t0: w(3, 9), t1: w(4, 0), sale: 0.2, x: -140, y: -290, w: 120, h: 76, pop: true, caja: [-60, -38, 120, 76] });
E.obj('rotDoble', 'rotulo', { t0: w(3, 14), t1: w(4, 0), sale: 0.2, x: 280, y: -110, texto: 'EL DOBLE', size: 40, col: AM, peso: 700, pop: true, caja: [-100, -24, 200, 48] });
E.obj('chDoble', 'chispas', { t0: w(3, 14) + 0.2, t1: w(3, 14) + 1.0, x: 280, y: -110, r0: 80, r1: 180, inspeccion: false });
E.golpe(w(3, 14) + 0.2, 0.05); E.destello(w(3, 14) + 0.2, 0.1);
// «Tres reglas para que vuelva a doler un poco»
[0, 1, 2].forEach(i => { const a = w(4, 0) + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 60 + i * 120, y: -330, r: 38, n: '€', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(4, -1), 1], [wf(4, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(4, -1), 1], [wf(4, -1) + 0.3, 0.4]], caja: [-38, -38, 76, 76] }); });
E.destello(wf(4, -1), 0.12);

// ---------- 1 · el ocio, en efectivo ----------
// 5: La(0) primera(1) el(2) ocio(3) en(4) efectivo(5)
// 6: El(0) lunes(1) sacas(2) lo(3) que(4) vas(5) a(6) gastar(7) esa(8) semana(9) Cuando(10) se(11) acaba(12) se(13) acabó(14) hasta(15) el(16) lunes(17) siguiente(18)
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'bill1' });
E.figura('yo1', { t0: N[0].S - 0.1, t1: fin(1), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(5, 3), 'senalar'], [w(6, 0), 'pensar'], [w(6, 2), 'coger'], [w(6, 4), 'senalar'], [w(6, 12), 'encoger'], [w(6, 14), 'triste'], [w(6, 17), 'celebrar']],
  sonrisa: [[0, 0.4], [w(5, 3), 1], [w(6, 2), 1.2], [w(6, 12), -0.4], [w(6, 14), -1], [w(6, 17), 1.5]] });
E.obj('bill1', 'billete', { t0: N[0].S - 0.1, t1: w(6, 2) + 0.2, sale: 0.2, x: 170, y: -250, w: 300, h: 150, valor: '50', pop: true, on: [[0, 0.4], [w(5, 4), 0.4], [w(5, 5) + 0.2, 1]], caja: [-150, -75, 300, 150] });
E.obj('dias1', 'dias', { t0: w(6, 0) - 0.1, t1: fin(1), x: 170, y: -480, letras: ['L', 'M', 'X', 'J', 'V', 'S', 'D'], gap: 64, pop: true,
  luz: [[w(6, 0), -1], [w(6, 1), 0], [w(6, 10), 0], [w(6, 14), 6, 'lin'], [w(6, 17), 6], [w(6, 17) + 0.3, 0]], caja: [-225, -32, 450, 64] });
E.obj('fajo', 'pila', { t0: w(6, 2), t1: fin(1), x: 170, n: 7, w: 230, hh: 30, sobrevive: true, r: 70, refl: true,
  k: [[w(6, 2), 0], [w(6, 2) + 0.6, 7, 'out'], [w(6, 10), 7], [w(6, 14), 0, 'lin'], [w(6, 17), 0], [w(6, 18) + 0.2, 7, 'out']], barrido: [w(6, 18) + 0.25], caja: [-115, -200, 230, 200] });
E.sfx(w(6, 2), 'fill'); E.sfx(w(6, 17), 'fill');
E.obj('rotAcabo', 'rotulo', { t0: w(6, 13), t1: w(6, 17), sale: 0.2, x: 170, y: -320, texto: 'SE ACABÓ', size: 40, col: ROJO, peso: 700, pop: true, caja: [-100, -24, 200, 48] });
E.temblor(w(6, 14), 10, 0.35);
E.obj('ch1', 'chispas', { t0: w(6, 18) + 0.2, t1: w(6, 18) + 1.0, x: 170, y: -100, r0: 100, r1: 200, inspeccion: false });

// ---------- 2 · el aviso del banco en cada compra ----------
// 7: La(0) segunda(1) activa(2) el(3) aviso(4) del(5) banco(6) en(7) cada(8) compra(9)
// 8: Ver(0) la(1) cifra(2) en(3) la(4) pantalla(5) te(6) devuelve(7) parte(8) de(9) ese(10) dolor(11)
E.numero(2, N[1].T, N[1].S, { desde: 'fajo', hacia: 'movil2' });
E.figura('yo2', { t0: N[1].S - 0.1, t1: fin(2), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(7, 2), 'senalar'], [w(7, 8), 'pensar'], [w(8, 0), 'senalar'], [w(8, 7), 'encoger']],
  sonrisa: [[0, 0.4], [w(7, 2), 1], [w(8, 0), 0.4], [w(8, 7), -0.5]] });
E.obj('movil2', 'telefono', { t0: N[1].S - 0.1, t1: fin(2), x: -40, y: -250, w: 220, h: 380, pop: true,
  brillo: [[0, 0.4], [w(7, 2), 0.4], [w(7, 3), 1]], avisos: [[w(7, 4), 0], [w(7, 4) + 0.4, 1, 'out'], [w(7, 8), 1], [w(7, 8) + 0.4, 2, 'out'], [w(7, 9) + 0.1, 2], [w(7, 9) + 0.5, 3, 'out']],
  vibra: [[w(7, 4), 0], [w(7, 4) + 0.1, 1], [w(7, 4) + 0.4, 0], [w(7, 8), 0], [w(7, 8) + 0.1, 1], [w(7, 8) + 0.4, 0], [w(7, 9) + 0.1, 0], [w(7, 9) + 0.2, 1], [w(7, 9) + 0.5, 0]],
  barrido: [w(8, 2)], caja: [-110, -190, 150, 380] });
[w(7, 4), w(7, 8), w(7, 9) + 0.1].forEach(a => E.sfx(a, 'pop'));
E.obj('rotAviso', 'rotulo', { t0: w(7, 4) - 0.1, t1: fin(2), x: -40, y: -480, texto: 'AVISO DEL BANCO', size: 34, col: AM, peso: 700, pop: true, caja: [-170, -20, 340, 40] });
E.obj('dolor2', 'relleno', { t0: w(8, 0), t1: fin(2), x: 300, y: -260, w: 280, h: 52, pop: true, rotulo: 'DOLOR', sobrevive: true,
  f: [[w(8, 0), 0.04], [w(8, 7), 0.04], [w(8, 8) + 0.4, 0.5, 'out']], barrido: [w(8, 8) + 0.45], caja: [-140, -60, 280, 86] });
E.sfx(w(8, 7), 'fill');

// ---------- 3 · borra la tarjeta guardada ----------
// 9: La(0) tercera(1) borra(2) la(3) tarjeta(4) guardada(5) en(6) las(7) tiendas(8) de(9) internet(10)
// 10: Tener(0) que(1) buscar(2) la(3) cartera(4) te(5) da(6) un(7) minuto(8) para(9) pensarlo(10)
E.numero(3, N[2].T, N[2].S, { desde: 'dolor2', hacia: 'tienda' });
E.figura('yo3', { t0: N[2].S - 0.1, t1: TC, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(9, 2), 'senalar'], [w(9, 8), 'pensar'], [w(10, 0), 'coger'], [w(10, 4), 'ofrecer'], [w(10, 8), 'pensar']],
  sonrisa: [[0, 0.4], [w(9, 2), 0.8], [w(10, 2), 0.2], [w(10, 8), 0.6], [wf(10, -1), 1.2]] });
E.obj('tienda', 'compra', { t0: N[2].S - 0.1, t1: w(10, 0), sale: 0.25, x: 100, y: -260, w: 280, h: 360, pop: true,
  espera: [[w(9, 3), 0], [w(9, 4) + 0.3, 1]], caja: [-140, -180, 280, 360] });
E.obj('tarj9', 'tarjeta', { t0: N[2].S, t1: w(9, 6) + 0.2, sale: 0.2, x: 350, y: -380, w: 150, h: 94, pop: true, tachado: [[w(9, 2), 0], [w(9, 4), 1]],
  s: [[w(9, 5), 1], [w(9, 6) + 0.2, 0.3]], caja: [-75, -47, 150, 94] });
E.sfx(w(9, 2), 'thud'); E.golpe(w(9, 3), 0.04);
E.obj('rotBorrada', 'rotulo', { t0: w(9, 6), t1: w(10, 0), sale: 0.2, x: 350, y: -380, texto: 'BORRADA', size: 32, col: ROJO, peso: 700, pop: true, caja: [-85, -20, 170, 40] });
E.obj('cartera', 'cartera', { t0: w(10, 2) - 0.1, t1: TC, x: 60, y: -110, w: 230, h: 150, pop: true, p: [[w(10, 4), 0], [w(10, 5) + 0.3, 1, 'out']], caja: [-115, -150, 230, 225] });
E.obj('minuto', 'temporizador', { t0: w(10, 6) - 0.1, t1: TC, x: 280, y: -390, r: 95, texto: '1', sub: 'MIN', pop: true,
  p: [[w(10, 7), 0], [wf(10, -1), 1, 'lin']], hecho: [[wf(10, -1), 0], [wf(10, -1) + 0.3, 0.995]], barrido: [wf(10, -1) + 0.3], caja: [-115, -115, 230, 230] });
E.sfx(w(10, 7), 'fill');
E.obj('chMin', 'chispas', { t0: wf(10, -1) + 0.3, t1: wf(10, -1) + 1.1, x: 280, y: -380, r0: 90, r1: 180, inspeccion: false });

// ---------- cierre: resumen y envío ----------
// 11: Cuanto(0) más(1) fácil(2) es(3) pagar(4) más(5) fácil(6) es(7) gastar(8) de(9) más(10)
// 12: Mándaselo(0) a(1) ese(2) amigo(3) que(4) lo(5) paga(6) todo(7) con(8) el(9) móvil(10)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(12, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(11, 5), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(12, 0), capa: 'pantalla', x: 540, y: 960, items: ['Efectivo', 'Aviso', 'Sin tarjeta'], gap: 270,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [w(11, 8)], caja: [-400, -60, 800, 200] });
E.obj('confC', 'confeti', { t0: wf(11, -1), t1: wf(11, -1) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(wf(11, -1), 0.22); E.golpe(wf(11, -1), 0.04);
E.figura('yoF', { t0: w(12, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(12, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(12, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(12, 10)], vuelo: [[wf(12, -1), 0], [wf(12, -1) + 0.5, 1, 'in']] });
