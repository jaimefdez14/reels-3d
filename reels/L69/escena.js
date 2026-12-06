// L69 · El efecto Benjamin Franklin (estilo B; reglas 15, 20, 21, 24)
// Idea visual: el muñeco amarillo y un rival gris; un favor pequeño (un libro que va y vuelve) llena la barra del aprecio
// y acerca a los dos. Cada regla es una pieza: algo pequeño (un bloque que se encoge y un reloj de 5 minutos),
// lo que el otro sabe hacer bien (una casilla que se enciende y la barra de lo que dominamos), y dar las gracias
// (un corazón, una lista que se marca y un círculo que se cierra: «repetir»).
// Contador que suma: los minutos ruedan de 0 a 5 dentro del reloj. Algo que se rellena por punto: el reloj, la barra, la lista.
// Regla 20: «¿Me dejaría ese libro?» va en bocadillo del muñeco mientras la voz dice «pídele un favor».
const w = E.w, wf = E.wf;
const D = TIMING.duration;
const GRIS = '#9a9c9b';
E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.25 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(3, 0), gap: 70, y: 360 } });

// «La primera: // …» → T en «La», S en la primera palabra del punto
const N = [4, 6, 8].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(10, 0) - 0.1;   // resumen

E.camara([
  [0, [0, -380, 1.04]], [w(0, 6), [10, -385, 1.06]], [w(0, 8), [-15, -390, 1.07]], [w(1, 0), [0, -380, 1.02]], [w(1, 8), [10, -385, 1.04]],
  [w(1, 17), [-10, -390, 1.06]], [w(2, 0), [0, -380, 1.02]], [w(2, 9), [10, -385, 1.05]], [w(3, 0), [0, -385, 1.03]], [N[0].T, [10, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(5, 0), [15, -385, 1.04]], [w(5, 8), [-10, -385, 1.05]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(7, 0), [-15, -385, 1.04]], [w(7, 8), [15, -385, 1.05]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(9, 0), [-10, -385, 1.04]], [w(9, 8), [10, -385, 1.05]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
  [w(10, 7), [0, -380, 1.02]], [w(11, 0), [0, -385, 1.04]], [D, [10, -390, 1.06]],
]);

// ---------- gancho ----------
// 0: Si(0) quieres(1) caerle(2) bien(3) a(4) alguien(5) pídele(6) un(7) favor(8)   [bocadillo «¿Me dejaría ese libro?»]
// el rival, de espaldas y con el ceño fruncido; la barra de «caerle bien» casi vacía; «pídele un favor»: el muñeco pide
// (bocadillo) y en «favor» el rival se gira, la barra se llena y sale un corazón
E.figura('yo0', { t0: 0, t1: w(1, 0), sale: 0.25, x: -330, talla: 360, cara: true,
  poses: [[0, 'pensar'], [w(0, 2), 'senalar'], [w(0, 6), 'ofrecer'], [w(0, 8) + 0.4, 'celebrar']],
  sonrisa: [[0, 0], [w(0, 2), 0.5], [w(0, 6), 0.8], [w(0, 8) + 0.3, 1.5]] });
E.figura('riv0', { t0: 0, t1: w(1, 0), sale: 0.25, x: 340, talla: 360, color: 'gris', cara: true,
  dir: [[0, 1], [w(0, 8) - 0.05, 1], [w(0, 8), -1]],
  poses: [[0, 'apartarse'], [w(0, 8), 'ofrecer'], [w(0, 8) + 0.5, 'celebrar']],
  sonrisa: [[0, -1.2], [w(0, 8), -1.2], [w(0, 8) + 0.3, 1.3]] });
E.obj('bien0', 'relleno', { t0: 0, t1: w(1, 0), sale: 0.2, x: 250, y: -470, w: 240, h: 40, rotulo: 'CAERLE BIEN',
  f: [[0, 0.08], [w(0, 2), 0.08], [w(0, 3) + 0.3, 0.15, 'out'], [w(0, 8), 0.15], [wf(0, -1) + 0.4, 1, 'out']], caja: [-120, -54, 240, 74] });
E.sfx(w(0, 8), 'fill');
E.obj('bocaH', 'bocadillo', { t0: w(0, 6) - 0.05, t1: w(1, 0), sale: 0.2, x: -170, y: -440, w: 400, h: 76, texto: '¿Me dejaría ese libro?', size: 30, pop: true,
  on: [[w(0, 6), 0], [w(0, 6) + 0.3, 1]], caja: [-200, -38, 400, 102] });
E.obj('cor0', 'corazon', { t0: w(0, 8) + 0.1, t1: w(1, 0), sale: 0.2, x: 60, y: -300, r: 46, pop: true, caja: [-55, -50, 110, 100] });
E.obj('chCor0', 'chispas', { t0: w(0, 8) + 0.15, t1: w(0, 8) + 0.95, x: 60, y: -300, r0: 50, r1: 140, inspeccion: false });
E.temblor(w(0, 8), 14, 0.45); E.golpe(w(0, 8), 0.05);

// 1: Se(0) llama(1) efecto(2) Benjamin(3) Franklin(4) Franklin(5) tenía(6) un(7) rival(8) en(9) política(10) y(11) le(12) pidió(13) prestado(14) un(15) libro(16) raro(17)
E.obj('rotBF', 'rotulo', { t0: w(1, 2) - 0.1, t1: w(1, 7), sale: 0.25, x: 0, y: -470, texto: 'EFECTO BENJAMIN FRANKLIN', size: 34, col: '#e6ce46', peso: 700, pop: true, caja: [-320, -20, 640, 40] });
E.obj('chBF', 'chispas', { t0: w(1, 4), t1: w(1, 4) + 0.8, x: 0, y: -470, r0: 160, r1: 300, inspeccion: false });
E.golpe(w(1, 4), 0.04);
E.figura('yo1', { t0: w(1, 0) - 0.05, t1: w(3, 0), sale: 0.25, x: -330, talla: 360, cara: true, toca: ['libro'],
  poses: [[0, 'de_pie'], [w(1, 2), 'senalar'], [w(1, 6), 'de_pie'], [w(1, 11), 'ofrecer'], [w(1, 17), 'pensar'],
    [w(2, 2), 'coger'], [w(2, 6), 'celebrar'], [w(2, 9), 'de_pie'], [w(2, 11), 'senalar']],
  sonrisa: [[0, 0.5], [w(1, 8), -0.4], [w(1, 11), 0.6], [w(2, 4), 1], [w(2, 6), 1.5]] });
E.figura('riv1', { t0: w(1, 0) - 0.05, t1: w(3, 0), sale: 0.25, x: [[0, 340], [w(2, 5), 340], [w(2, 7) + 0.2, 120, 'inout']], talla: 360, color: 'gris', dir: -1, cara: true, toca: ['libro'],
  poses: [[0, 'apartarse'], [w(1, 16), 'ofrecer'], [w(2, 5), 'andar'], [w(2, 7) + 0.2, 'celebrar'], [w(2, 10), 'de_pie']],
  sonrisa: [[0, -1.2], [w(1, 16), -0.4], [w(2, 1), 0.4], [w(2, 6), 1.4]] });
E.obj('rotRival', 'rotulo', { t0: w(1, 8) - 0.1, t1: w(2, 5), sale: 0.25, x: 180, y: -470, texto: 'RIVAL EN POLÍTICA', size: 26, col: GRIS, pop: true, caja: [-185, -16, 370, 32] });
E.obj('maraña1', 'maraña', { t0: w(1, 8), t1: w(2, 8), sale: 0.2, x: 0, y: -300, r: 50, p: [[w(1, 8), 0], [w(1, 10) + 0.3, 1, 'out'], [w(2, 5), 1], [w(2, 7), 0, 'inout']],
  rot: [[w(1, 8), 0], [w(2, 8), 1, 'lin']], caja: [-66, -38, 132, 76] });
E.obj('bocaF', 'bocadillo', { t0: w(1, 12), t1: w(1, 17) + 0.2, sale: 0.2, x: -190, y: -450, w: 140, h: 64, on: 1, pop: true, caja: [-70, -32, 140, 90] });
// el libro: aparece en la mano del rival («libro raro»), y en «se lo dejó» vuela hasta Franklin
E.obj('libro', 'pieza', { t0: w(1, 16) - 0.05, t1: w(3, 0), sale: 0.2, r: 30, pop: true, rot: [[w(1, 16), 0.15], [w(2, 4), -0.15]],
  x: [[0, 230], [w(2, 2), 230], [w(2, 4), -225, 'inout']], y: [[0, -230], [w(2, 2), -230], [w(2, 3), -330, 'out'], [w(2, 4), -230, 'in']], caja: [-30, -30, 60, 60] });
E.obj('pulsoL', 'pulso', { t0: w(1, 16), t1: w(1, 16) + 0.6, x: 230, y: -230, r0: 30, r1: 100, inspeccion: false });
E.obj('pulsoL2', 'pulso', { t0: w(2, 4), t1: w(2, 4) + 0.6, x: -225, y: -230, r0: 30, r1: 100, inspeccion: false });

// 2: El(0) rival(1) se(2) lo(3) dejó(4) y(5) acabaron(6) siendo(7) amigos(8) A(9) quien(10) ayudamos(11) le(12) cogemos(13) aprecio(14)
E.obj('cor2', 'corazon', { t0: w(2, 8) - 0.05, t1: w(3, 0), sale: 0.2, x: -100, y: -340, r: 44, pop: true, caja: [-52, -48, 104, 96] });
E.obj('chCor2', 'chispas', { t0: w(2, 8), t1: w(2, 8) + 0.8, x: -100, y: -340, r0: 50, r1: 140, inspeccion: false });
E.golpe(w(2, 8), 0.04);
E.obj('aprecio', 'relleno', { t0: w(2, 9) - 0.1, t1: w(3, 0), sale: 0.2, x: 60, y: -480, w: 300, h: 40, pop: true, rotulo: 'APRECIO',
  f: [[w(2, 11), 0], [w(2, 14) + 0.3, 1, 'out']], barrido: [w(2, 14) + 0.35], caja: [-150, -54, 300, 74] });
E.sfx(w(2, 11), 'fill');
E.destello(w(2, 14) + 0.3, 0.12);

// 3: Tres(0) reglas(1) para(2) usarlo(3) en(4) el(5) trabajo(6)
// en la oficina: el muñeco señala tres monedas; la primera se convierte en el número 1
E.figura('yo3', { t0: w(3, 0) - 0.05, t1: fin(0), x: -340, cara: true,
  poses: [[0, 'de_pie'], [w(3, 0), 'senalar'], [w(3, 4), 'ofrecer']], sonrisa: 0.8 });
E.obj('mesa3', 'escritorio', { t0: w(3, 3) - 0.1, t1: N[0].T, sale: 0.2, x: 190, silla: false, pop: true, brillo: [[w(3, 4), 0], [w(3, 6), 1]], caja: [-170, -400, 340, 400] });
[0, 1, 2].forEach(i => { const a = w(3, 0) + i * 0.13;
  E.obj('m' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: -80 + i * 110, y: -480, r: 32, n: '', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 0.4]], caja: [-32, -32, 64, 64] }); });

// ---------- 1 · pide algo pequeño ----------
// 4: La(0) primera(1) pide(2) algo(3) pequeño(4)
// 5: Un(0) consejo(1) o(2) una(3) opinión(4) Algo(5) que(6) no(7) lleve(8) más(9) de(10) cinco(11) minutos(12)
E.numero(1, N[0].T, N[0].S, { desde: 'm1', hacia: 'peq' });
E.figura('yoP1', { t0: N[0].S - 0.1, t1: fin(1), x: -355, cara: true,
  poses: [[0, 'de_pie'], [w(4, 2), 'ofrecer'], [w(4, 4), 'senalar'], [w(5, 1), 'pensar'], [w(5, 5), 'senalar'], [wf(5, -1) + 0.2, 'celebrar']],
  sonrisa: [[0, 0.3], [w(4, 4), 1], [w(5, 1), 0.4], [wf(5, -1) + 0.2, 1.5]] });
E.figura('comp1', { t0: N[0].S, t1: fin(1), x: 400, talla: 300, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(5, 1), 'ofrecer'], [w(5, 5), 'de_pie'], [wf(5, -1) + 0.2, 'celebrar']], sonrisa: [[0, 0.3], [w(5, 1), 1]] });
E.obj('peq', 'pieza', { t0: N[0].S - 0.1, t1: w(5, 5) - 0.1, sale: 0.2, x: 100, y: -290, pop: true,
  r: [[w(4, 3), 85], [w(4, 4) + 0.35, 32, 'back']], on: [[w(4, 3), 0], [w(4, 4) + 0.3, 1]], caja: [-85, -85, 170, 170] });
E.obj('pulsoP', 'pulso', { t0: w(4, 4) + 0.3, t1: w(4, 4) + 0.9, x: 100, y: -290, r0: 30, r1: 110, inspeccion: false });
E.sfx(w(4, 4), 'thud');
E.obj('rotOp', 'rotulo', { t0: w(5, 1) - 0.1, t1: w(5, 5), sale: 0.2, x: 100, y: -470, texto: [[0, 'UN CONSEJO'], [w(5, 3), 'UNA OPINIÓN']], size: 30, col: '#e6ce46', pop: true, caja: [-120, -18, 240, 36] });
E.obj('bocaP1', 'bocadillo', { t0: w(5, 1), t1: w(5, 5), sale: 0.2, x: 370, y: -400, w: 130, h: 64, on: 1, pop: true, caja: [-65, -32, 130, 90] });
// «Algo que no lleve más de cinco minutos»: el reloj se rellena y los minutos ruedan de 0 a 5
E.obj('reloj', 'temporizador', { t0: w(5, 5) + 0.05, t1: fin(1), x: 100, y: -300, r: 95, texto: '', sub: 'MIN', pop: true, sobrevive: true,
  p: [[w(5, 8), 0], [wf(5, -1) + 0.2, 1, 'inout']], hecho: [[wf(5, -1) + 0.2, 0], [wf(5, -1) + 0.5, 1]], caja: [-110, -110, 220, 220] });
E.obj('min', 'contador', { t0: w(5, 5), t1: wf(5, -1) + 0.3, sale: 0.15, x: 100, y: -310, size: 80, miles: false, inspeccion: false,
  v: [[w(5, 8), 0], [w(5, 12) + 0.2, 5, 'out']] });
E.sfx(w(5, 8), 'fill');
E.obj('chR', 'chispas', { t0: wf(5, -1) + 0.3, t1: wf(5, -1) + 1.1, x: 100, y: -300, r0: 110, r1: 210, inspeccion: false });
E.golpe(wf(5, -1) + 0.3, 0.04);

// ---------- 2 · pide lo que esa persona sabe hacer bien ----------
// 6: La(0) segunda(1) pide(2) lo(3) que(4) esa(5) persona(6) sabe(7) hacer(8) bien(9)
// 7: A(0) todos(1) nos(2) gusta(3) que(4) nos(5) pregunten(6) por(7) lo(8) que(9) dominamos(10)
E.numero(2, N[1].T, N[1].S, { desde: 'reloj', hacia: 'casillas' });
E.figura('yoP2', { t0: N[1].S - 0.1, t1: fin(2), x: -355, cara: true,
  poses: [[0, 'de_pie'], [w(6, 2), 'pensar'], [w(6, 5), 'senalar'], [w(7, 0), 'de_pie'], [w(7, 4), 'ofrecer'], [wf(7, -1), 'celebrar']],
  sonrisa: [[0, 0.3], [w(6, 7), 0.9], [w(7, 4), 0.6], [wf(7, -1), 1.4]] });
E.figura('comp2', { t0: N[1].S, t1: fin(2), x: 400, talla: 320, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(6, 7), 'levantar'], [w(7, 1), 'celebrar'], [w(7, 4), 'de_pie'], [w(7, 8), 'senalar']], sonrisa: [[0, 0.2], [w(6, 7), 0.9], [w(7, 1), 1.5]] });
E.obj('casillas', 'cuadricula', { t0: N[1].S - 0.1, t1: fin(2), x: 90, y: -310, cols: 3, rows: 2, lado: 72, gap: 16, on: [4], pop: true,
  p: [[w(6, 7), 0], [w(6, 9) + 0.2, 1, 'out']], apagar: [[w(6, 7), 0], [w(6, 9) + 0.2, 1]], caja: [-124, -88, 248, 176] });
E.obj('pulsoC', 'pulso', { t0: w(6, 9) + 0.1, t1: w(6, 9) + 0.7, x: 178, y: -266, r0: 30, r1: 100, inspeccion: false });
E.sfx(w(6, 7), 'fill');
E.obj('rotSabe', 'rotulo', { t0: w(6, 7) - 0.1, t1: w(7, 0) - 0.05, sale: 0.15, x: 90, y: -470, texto: 'SABE HACER BIEN', size: 28, col: '#e6ce46', pop: true, caja: [-150, -16, 300, 32] });
E.obj('pregunta', 'moneda', { t0: w(7, 5), t1: w(7, 7) + 0.1, entra: 0.06, sale: 0.15, r: 26, n: '?', libre: true, estela: 5, inspeccion: false,
  x: [[w(7, 5), -250], [w(7, 7), 330, 'inout']], y: [[w(7, 5), -360], [w(7, 6), -430, 'out'], [w(7, 7), -330, 'in']] });
E.obj('domina', 'relleno', { t0: w(7, 0) + 0.1, t1: fin(2), x: 90, y: -480, w: 300, h: 40, pop: true, sobrevive: true, rotulo: 'LO QUE DOMINAMOS', r: 50,
  f: [[w(7, 7), 0], [wf(7, -1) + 0.2, 1, 'out']], barrido: [wf(7, -1) + 0.25], caja: [-150, -54, 300, 74] });
E.sfx(w(7, 7), 'fill');
E.obj('chD', 'chispas', { t0: wf(7, -1) + 0.2, t1: wf(7, -1) + 1.0, x: 90, y: -480, r0: 120, r1: 220, inspeccion: false });
E.golpe(wf(7, -1) + 0.2, 0.04);

// ---------- 3 · da las gracias y cuenta cómo te fue ----------
// 8: La(0) tercera(1) da(2) las(3) gracias(4) y(5) cuenta(6) cómo(7) te(8) fue(9)
// 9: Saber(0) que(1) su(2) ayuda(3) sirvió(4) es(5) lo(6) que(7) hace(8) que(9) quiera(10) repetir(11)
E.numero(3, N[2].T, N[2].S, { desde: 'domina', hacia: 'informe' });
E.figura('yoP3', { t0: N[2].S - 0.1, t1: TC, x: -355, cara: true,
  poses: [[0, 'de_pie'], [w(8, 2), 'ofrecer'], [w(8, 5), 'senalar'], [w(9, 0), 'de_pie'], [w(9, 10), 'celebrar']],
  sonrisa: [[0, 0.5], [w(8, 3), 1.3], [w(9, 10), 1.5]] });
E.figura('comp3', { t0: N[2].S, t1: TC, x: 400, talla: 320, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(8, 4), 'coger'], [w(9, 3), 'celebrar'], [w(9, 9), 'ofrecer']], sonrisa: [[0, 0.3], [w(8, 4), 1], [w(9, 3), 1.5]] });
E.obj('informe', 'lista', { t0: N[2].S - 0.1, t1: TC, x: 90, y: -270, n: 3, w: 260, gap: 64, pop: true,
  p: [[w(8, 6), 0], [wf(8, -1) + 0.4, 3, 'lin']], brillo: [[w(9, 0), 0], [w(9, 4) + 0.2, 3, 'lin']], caja: [-130, -82, 260, 164] });
E.sfx(w(8, 6), 'fill');
E.obj('corG', 'corazon', { t0: w(8, 3) - 0.05, t1: TC, x: 90, y: -460, r: 40, pop: true, sobrevive: true,
  s: [[w(9, 3), 1], [w(9, 4) + 0.3, 1.2, 'back'], [w(9, 6), 1]], caja: [-48, -44, 96, 88] });
E.obj('chG', 'chispas', { t0: w(8, 4), t1: w(8, 4) + 0.8, x: 90, y: -460, r0: 50, r1: 130, inspeccion: false });
E.obj('chS', 'chispas', { t0: w(9, 4), t1: w(9, 4) + 0.8, x: 90, y: -270, r0: 110, r1: 200, inspeccion: false });
E.golpe(w(9, 4), 0.04);
// «quiera repetir»: un círculo se dibuja alrededor del corazón y se cierra
E.obj('ciclo', 'arcoAbierto', { t0: w(9, 9), t1: TC, x: 90, y: -460, r: 62, w: 6, rodea: true, p: [[w(9, 10), 0], [wf(9, -1) + 0.1, 1, 'inout']], caja: [-62, -62, 124, 124] });
E.destello(wf(9, -1) + 0.1, 0.12);

// ---------- cierre: resumen y envío ----------
// 10: Pedir(0) ayuda(1) no(2) te(3) hace(4) quedar(5) peor(6) te(7) acerca(8) a(9) quien(10) te(11) la(12) da(13)
// 11: Mándaselo(0) a(1) ese(2) amigo(3) al(4) que(5) le(6) cuesta(7) pedir(8) cualquier(9) cosa(10)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(10, 7) + 0.1, capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(10, 4), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(10, 7) + 0.1, sale: 0.25, capa: 'pantalla', x: 540, y: 960, items: ['Algo pequeño', 'Lo que sabe', 'Da las gracias'], gap: 300,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [w(10, 6)], caja: [-450, -60, 900, 200] });
// «te acerca a quien te la da»: los dos se acercan y sale un corazón
E.figura('yoA', { t0: w(10, 7) + 0.1, t1: w(11, 0), sale: 0.2, x: [[0, -330], [w(10, 8), -330], [w(10, 10) + 0.2, -170, 'inout']], talla: 380, cara: true,
  poses: [[0, 'andar'], [w(10, 10) + 0.2, 'celebrar']], sonrisa: 1.4 });
E.figura('compA', { t0: w(10, 7) + 0.1, t1: w(11, 0), sale: 0.2, x: [[0, 330], [w(10, 8), 330], [w(10, 10) + 0.2, 170, 'inout']], talla: 360, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'andar'], [w(10, 10) + 0.2, 'ofrecer']], sonrisa: 1.4 });
E.obj('corA', 'corazon', { t0: w(10, 11), t1: w(11, 0), sale: 0.2, x: 0, y: -440, r: 44, pop: true, caja: [-52, -48, 104, 96] });
E.obj('confC', 'confeti', { t0: w(10, 11), t1: w(10, 11) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(w(10, 11), 0.22); E.golpe(w(10, 11), 0.04);
E.figura('yoF', { t0: w(11, 0), t1: D + 1, x: -150, cara: true, poses: [[0, 'de_pie'], [w(11, 1), 'senalar']] });
E.figura('amigo', { t0: w(11, 2), t1: D + 1, x: 400, talla: 300, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(11, 7), 'encoger']], sonrisa: [[0, 0.2], [w(11, 7), -0.6]] });
E.obj('enviar', 'enviar', { t0: w(11, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(11, 10)], vuelo: [[wf(11, -1), 0], [wf(11, -1) + 0.5, 1, 'in']] });
