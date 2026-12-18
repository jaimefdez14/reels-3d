// L69 · El efecto Benjamin Franklin (estilo B; reglas 15, 20, 21, 24), escena hecha a mano el 18-12-2026.
// Idea visual: el muñeco y un compañero gris que no le mira; la barra de SINTONÍA cae. «HACERLE UN FAVOR» se tacha y sale
// «PÍDELE UNO». «EFECTO BENJAMIN FRANKLIN»: el libro va del rival al muñeco y vuelve; la barra de APRECIO se llena y sale
// un corazón. Punto 1: consejo, opinión, archivo y el contador de minutos hasta 5. Punto 2: el compañero de EXCEL, el
// bocadillo «¿Tú cómo lo harías?» y la barra de lo que le gusta que le pregunten. Punto 3: GRACIAS, PARA QUÉ TE SIRVIÓ y la
// barra de GANAS. Cierre: resumen y envío.
// Regla 20: «Ni me mira.» (gancho) y «¿Tú cómo lo harías?» (punto 2) van en bocadillo del muñeco; la voz solo narra.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
const AM = '#e6ce46', GRIS = '#9a9c9b', ROJO = '#e4574f', CLARO = '#c9ccca';
const YX = -370, TALLA = 430;
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

// ---------- objetos propios ----------
// raya roja que tacha un texto (p 0..1)
E.tipo('tachon', (c, o, t) => {
  const W = o.w || 200, p = cl(E.kf(o.p, t, 0)); if (p <= 0) return; lineaObj(c, 9, ROJO);
  c.beginPath(); c.moveTo(-W / 2, 4); c.lineTo(-W / 2 + W * p, -4); c.stroke();
});
// libro cerrado de perfil
E.tipo('libro', (c, o, t) => {
  const W = o.w || 110, H = o.h || 80;
  c.fillStyle = '#e9ebea'; c.beginPath(); c.roundRect(-W / 2 + 8, -H / 2 + 6, W - 8, H - 12, 4); c.fill();
  c.fillStyle = AM; c.beginPath(); c.roundRect(-W / 2, -H / 2, W, 14, 5); c.fill(); c.beginPath(); c.roundRect(-W / 2, H / 2 - 14, W, 14, 5); c.fill();
  c.beginPath(); c.roundRect(-W / 2, -H / 2, 16, H, 5); c.fill();
  lineaObj(c, 3, '#9a9c9b'); for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-W / 2 + 26, -H / 2 + 24 + i * 12); c.lineTo(W / 2 - 6, -H / 2 + 24 + i * 12); c.stroke(); }
});
// corazón que late
E.tipo('corazon', (c, o, t) => {
  const r = (o.r || 40) * (1 + 0.08 * Math.sin(t * 9));
  c.fillStyle = o.col || ROJO; c.beginPath(); c.moveTo(0, r * 0.9);
  c.bezierCurveTo(-r * 1.4, -r * 0.1, -r * 0.8, -r * 1.1, 0, -r * 0.45);
  c.bezierCurveTo(r * 0.8, -r * 1.1, r * 1.4, -r * 0.1, 0, r * 0.9); c.fill();
});

E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.2 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(5, 0), gap: 70, y: 360 } });

const N = [6, 8, 11].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(13, 0) - 0.1;
const RX = 240;   // el compañero

E.camara([
  [0, [0, -380, 1.04]], [w(0, 6), [10, -390, 1.07]], [w(1, 0), [-5, -380, 1.03]], [w(1, 7), [5, -390, 1.06]],
  [w(2, 0), [0, -380, 1.03]], [w(2, 8), [-5, -390, 1.06]], [w(3, 0), [5, -385, 1.04]], [w(4, 0), [-5, -390, 1.06]], [w(5, 0), [0, -385, 1.04]],
  [N[0].T, [5, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(7, 0), [10, -385, 1.04]], [w(7, 6), [-10, -385, 1.06]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(9, 0), [-10, -385, 1.04]], [w(10, 0), [10, -390, 1.07]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(12, 0), [-10, -385, 1.04]], [w(12, 9), [10, -390, 1.07]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// ---------- gancho ----------
// 0: Necesitas(0) que(1) un(2) compañero(3) te(4) ayude(5) y(6) no(7) os(8) lleváis(9) bien(10)
// 1: Lo(0) lógico(1) sería(2) hacerle(3) tú(4) un(5) favor(6) Funciona(7) mejor(8) al(9) revés(10) pídele(11) tú(12) uno(13)
// 2: Se(0) llama(1) efecto(2) Benjamin(3) Franklin(4) Franklin(5) tenía(6) un(7) rival(8) político(9) y(10) le(11) pidió(12) prestado(13) un(14) libro(15) difícil(16) de(17) encontrar(18)
// 3: El(0) rival(1) se(2) lo(3) dejó(4) y(5) acabaron(6) siendo(7) amigos(8)
// 4: A(0) quien(1) ayudamos(2) le(3) acabamos(4) cogiendo(5) aprecio(6)
// 5: Tres(0) reglas(1) para(2) usarlo(3) en(4) el(5) trabajo(6)
E.figura('yo', { t0: 0, t1: N[0].T, sale: 0.25, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(0, 3), 'senalar'], [w(0, 7), 'encoger'], [w(1, 0), 'pensar'], [w(1, 3), 'ofrecer'], [w(1, 7), 'apartarse'], [w(1, 11), 'senalar'],
    [w(2, 0), 'senalar'], [w(2, 12), 'coger'], [w(3, 0), 'ofrecer'], [w(3, 6), 'celebrar'], [w(4, 0), 'senalar'], [w(5, 0), 'senalar']],
  sonrisa: [[0, 0.2], [w(0, 7), -0.8], [w(1, 0), 0], [w(1, 11), 0.8], [w(2, 0), 0.4], [w(3, 6), 1.5], [w(4, 0), 0.8]] });
E.obj('boca', 'bocadillo', { t0: w(0, 7), t1: w(1, 0), sale: 0.2, x: -150, y: -480, w: 200, h: 70, texto: 'Ni me mira.', size: 28, pop: true,
  on: [[w(0, 7), 0], [w(0, 7) + 0.3, 1]], caja: [-100, -35, 200, 96] });
E.figura('riv', { t0: w(0, 2), t1: N[0].T, sale: 0.25, x: RX, talla: 300, dir: -1, color: 'gris', cara: true,
  poses: [[0, 'de_pie'], [w(0, 7), 'apartarse'], [w(2, 12), 'pensar'], [w(2, 15), 'ofrecer'], [w(3, 4), 'de_pie'], [w(3, 6), 'celebrar'], [w(4, 0), 'de_pie']],
  sonrisa: [[0, -0.6], [w(0, 7), -1], [w(2, 15), 0], [w(3, 4), 0.8], [w(3, 6), 1.5]] });
E.obj('ayuda0', 'rotulo', { t0: w(0, 0), t1: w(1, 0), sale: 0.2, x: 170, y: -470, texto: 'NECESITAS AYUDA', size: 30, col: CLARO, peso: 700, pop: true, caja: [-145, -18, 290, 36] });
E.obj('rSin0', 'rotulo', { t0: w(0, 7), t1: w(1, 0), sale: 0.2, x: 170, y: -410, texto: 'SINTONÍA', size: 26, col: ROJO, peso: 700, pop: true, caja: [-70, -16, 140, 32] });
E.obj('bSin0', 'barra', { t0: w(0, 7), t1: w(1, 0), sale: 0.2, x: 170, y: -360, w: 260, h: 40, pop: true, f: [[w(0, 7), 0.8], [w(0, 10) + 0.3, 0.08, 'out']], caja: [-130, -20, 260, 40] });
E.sfx(w(0, 7), 'fill'); E.temblor(w(0, 10), 6, 0.25);
// «hacerle tú un favor… al revés: pídele tú uno»
E.obj('favor1', 'rotulo', { t0: w(1, 3), t1: w(2, 0), sale: 0.2, x: 140, y: -460, texto: 'HACERLE UN FAVOR', size: 34, col: CLARO, peso: 700, pop: true, caja: [-170, -20, 340, 40] });
E.obj('tach1', 'tachon', { t0: w(1, 8), t1: w(2, 0), sale: 0.2, x: 140, y: -460, w: 330, p: [[w(1, 8), 0], [w(1, 10) + 0.2, 1, 'out']], inspeccion: false });
E.obj('pide1', 'rotulo', { t0: w(1, 11), t1: w(2, 0), sale: 0.2, x: 140, y: -390, texto: 'PÍDELE UNO', size: 44, col: AM, peso: 700, pop: true, caja: [-140, -26, 280, 52] });
E.golpe(w(1, 11), 0.05); E.destello(w(1, 11), 0.08);
// «efecto Benjamin Franklin… un libro»
E.obj('efecto2', 'rotulo', { t0: w(2, 2), t1: w(3, 0), sale: 0.2, x: 120, y: -470, texto: 'EFECTO BENJAMIN FRANKLIN', size: 34, col: AM, peso: 700, pop: true, caja: [-260, -20, 520, 40] });
E.obj('ch2', 'chispas', { t0: w(2, 4), t1: w(2, 4) + 0.8, x: 120, y: -470, r0: 240, r1: 330, inspeccion: false });
E.golpe(w(2, 4), 0.05); E.destello(w(2, 4), 0.1);
E.obj('rival2', 'rotulo', { t0: w(2, 8), t1: w(3, 0), sale: 0.2, x: RX, y: -360, texto: 'RIVAL', size: 28, col: ROJO, peso: 700, pop: true, caja: [-55, -17, 110, 34] });
E.obj('libro2', 'libro', { t0: w(2, 15), t1: w(4, 0), sale: 0.2, x: [[w(2, 15), 40], [w(3, 0), 40], [w(3, 4) + 0.4, -40, 'inout'], [w(3, 6), -40], [w(3, 8), 40, 'inout']], y: -375, pop: true,
  caja: [-55, -40, 110, 80] });
E.sfx(w(2, 15), 'whoosh'); E.sfx(w(3, 4), 'whoosh');
E.obj('rApr3', 'rotulo', { t0: w(3, 5), t1: w(5, 0), sale: 0.2, x: 60, y: -290, texto: 'APRECIO', size: 26, col: AM, peso: 700, pop: true, caja: [-70, -16, 140, 32] });
E.obj('bApr3', 'barra', { t0: w(3, 5), t1: w(5, 0), sale: 0.2, x: 60, y: -240, w: 220, h: 40, pop: true, f: [[w(3, 5), 0.1], [w(4, 6) + 0.4, 1, 'out']], caja: [-110, -20, 220, 40] });
E.sfx(w(3, 5), 'fill');
E.obj('cor3', 'corazon', { t0: w(3, 8), t1: w(5, 0), sale: 0.2, x: RX, y: -360, r: 34, pop: true, caja: [-50, -50, 100, 90] });
E.destello(w(3, 8), 0.1);
E.obj('cAyu4', 'contador', { t0: w(4, 0), t1: w(5, 0), sale: 0.2, x: 60, y: -460, size: 44, pre: 'FAVORES: ', miles: false, pop: true, v: [[w(4, 1), 0], [w(4, 5), 3, 'lin']], caja: [-150, -26, 300, 52] });
E.sfx(w(4, 1), 'fill');
// «Tres reglas»
[0, 1, 2].forEach(i => { const a = w(5, 0) + 0.3 + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 30 + i * 120, y: -440, r: 40, n: '€', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(5, -1), 1], [wf(5, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(5, -1), 1], [wf(5, -1) + 0.3, 0.4]], caja: [-40, -40, 80, 80] }); });
E.destello(wf(5, -1), 0.12);

// ---------- 1 · pide algo pequeño ----------
// 6: La(0) primera(1) pide(2) algo(3) pequeño(4)
// 7: Un(0) consejo(1) una(2) opinión(3) un(4) archivo(5) Nada(6) que(7) le(8) quite(9) más(10) de(11) cinco(12) minutos(13)
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'preg1' });
E.figura('yo1', { t0: N[0].S - 0.1, t1: fin(1), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(6, 2), 'ofrecer'], [w(7, 0), 'senalar'], [w(7, 6), 'pensar'], [w(7, 12), 'celebrar']],
  sonrisa: [[0, 0.4], [w(6, 2), 0.8], [w(7, 6), 0.2], [w(7, 12), 1.4]] });
E.obj('preg1', 'rotulo', { t0: N[0].S - 0.1, t1: fin(1), x: 140, y: -460, texto: 'ALGO PEQUEÑO', size: 42, col: AM, peso: 700, pop: true, sobrevive: true, caja: [-180, -25, 360, 50] });
['CONSEJO', 'OPINIÓN', 'ARCHIVO'].forEach((s, i) => E.obj('p1' + i, 'rotulo', { t0: w(7, 1 + i * 2), t1: fin(1), sale: 0.2, x: 140, y: -380 + i * 60, texto: s, size: 32, col: CLARO, peso: 700, pop: true, caja: [-95, -19, 190, 38] }));
E.sfx(w(7, 1), 'fill');
E.obj('min1', 'contador', { t0: w(7, 6), t1: fin(1), sale: 0.2, x: 140, y: -170, size: 56, pre: '≤ ', suf: ' MIN', miles: false, pop: true, v: [[w(7, 6), 0], [w(7, 13) + 0.3, 5, 'lin']], caja: [-120, -32, 240, 64] });
E.obj('bMin1', 'barra', { t0: w(7, 6), t1: fin(1), sale: 0.2, x: 140, y: -100, w: 300, h: 40, pop: true, f: [[w(7, 6), 0], [w(7, 13) + 0.3, 1, 'lin']], caja: [-150, -20, 300, 40] });
E.sfx(w(7, 6), 'fill'); E.golpe(w(7, 13) + 0.3, 0.04);

// ---------- 2 · pregúntale por lo que domina ----------
// 8: La(0) segunda(1) pregúntale(2) por(3) lo(4) que(5) domina(6)
// 9: Si(0) es(1) el(2) que(3) más(4) sabe(5) de(6) Excel(7) pregúntale(8) por(9) Excel(10)
// 10: A(0) nadie(1) le(2) molesta(3) que(4) le(5) pregunten(6) por(7) lo(8) que(9) mejor(10) se(11) le(12) da(13)
E.numero(2, N[1].T, N[1].S, { desde: 'preg1', hacia: 'preg2' });
E.figura('yo2', { t0: N[1].S - 0.1, t1: fin(2), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(8, 2), 'senalar'], [w(9, 0), 'pensar'], [w(9, 8), 'ofrecer'], [w(10, 0), 'senalar'], [w(10, 10), 'celebrar']],
  sonrisa: [[0, 0.4], [w(9, 0), 0.2], [w(9, 8), 0.8], [w(10, 10), 1.4]] });
E.obj('preg2', 'rotulo', { t0: N[1].S - 0.1, t1: fin(2), x: 185, y: -460, texto: 'LO QUE DOMINA', size: 42, col: AM, peso: 700, pop: true, sobrevive: true, caja: [-215, -25, 430, 50] });
E.figura('exc2', { t0: w(9, 0), t1: fin(2), sale: 0.2, x: RX, talla: 300, dir: -1, color: 'gris', cara: true,
  poses: [[0, 'de_pie'], [w(9, 9), 'pensar'], [w(10, 0), 'celebrar']], sonrisa: [[0, 0], [w(9, 9), 0.6], [w(10, 0), 1.5]] });
E.obj('rExc2', 'rotulo', { t0: w(9, 5), t1: fin(2), sale: 0.2, x: RX, y: -360, texto: 'EXCEL', size: 30, col: AM, peso: 700, pop: true, caja: [-55, -18, 110, 36] });
E.obj('boca2', 'bocadillo', { t0: w(9, 8), t1: w(10, 0), sale: 0.2, x: -175, y: -480, w: 230, h: 70, texto: '¿Tú cómo lo harías?', size: 22, pop: true,
  on: [[w(9, 8), 0], [w(9, 8) + 0.3, 1]], caja: [-115, -35, 230, 96] });
E.sfx(w(9, 5), 'fill');
E.obj('rGus2', 'rotulo', { t0: w(10, 0), t1: fin(2), sale: 0.2, x: 40, y: -390, texto: 'LE GUSTA', size: 26, col: AM, peso: 700, pop: true, caja: [-70, -16, 140, 32] });
E.obj('bGus2', 'barra', { t0: w(10, 0), t1: fin(2), sale: 0.2, x: 40, y: -340, w: 220, h: 40, pop: true, f: [[w(10, 1), 0], [w(10, 13) + 0.3, 1, 'out']], caja: [-110, -20, 220, 40] });
E.obj('cMol2', 'contador', { t0: w(10, 2), t1: fin(2), sale: 0.2, x: 40, y: -260, size: 34, pre: 'MOLESTIA: ', miles: false, col: ROJO, pop: true, v: [[w(10, 2), 10], [w(10, 6), 0, 'out']], caja: [-120, -20, 240, 40] });
E.sfx(w(10, 1), 'fill'); E.destello(w(10, 13), 0.08);

// ---------- 3 · cuéntale cómo te fue ----------
// 11: La(0) tercera(1) cuéntale(2) cómo(3) te(4) fue(5)
// 12: Dale(0) las(1) gracias(2) y(3) cuéntale(4) para(5) qué(6) te(7) sirvió(8) La(9) próxima(10) vez(11) te(12) ayudará(13) con(14) ganas(15)
E.numero(3, N[2].T, N[2].S, { desde: 'preg2', hacia: 'preg3' });
E.figura('yo3', { t0: N[2].S - 0.1, t1: TC, sale: 0.2, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(11, 2), 'senalar'], [w(12, 0), 'ofrecer'], [w(12, 4), 'senalar'], [w(12, 13), 'celebrar']],
  sonrisa: [[0, 0.4], [w(12, 0), 1], [w(12, 13), 1.5]] });
E.obj('preg3', 'rotulo', { t0: N[2].S - 0.1, t1: TC, x: 140, y: -460, texto: 'CUÉNTALE CÓMO TE FUE', size: 36, col: AM, peso: 700, pop: true, sobrevive: true, caja: [-230, -22, 460, 44] });
E.figura('com3', { t0: w(11, 3), t1: TC, sale: 0.2, x: RX, talla: 300, dir: -1, color: 'gris', cara: true,
  poses: [[0, 'de_pie'], [w(12, 2), 'pensar'], [w(12, 13), 'celebrar']], sonrisa: [[0, 0.2], [w(12, 2), 0.8], [w(12, 13), 1.5]] });
E.obj('grac3', 'rotulo', { t0: w(12, 1), t1: TC, sale: 0.2, x: 20, y: -390, texto: 'GRACIAS', size: 34, col: CLARO, peso: 700, pop: true, caja: [-80, -20, 160, 40] });
E.obj('sirv3', 'rotulo', { t0: w(12, 5), t1: TC, sale: 0.2, x: 20, y: -330, texto: 'PARA QUÉ SIRVIÓ', size: 26, col: CLARO, peso: 700, pop: true, caja: [-125, -16, 250, 32] });
E.obj('cor3b', 'corazon', { t0: w(12, 2), t1: TC, sale: 0.2, x: RX, y: -360, r: 30, col: AM, pop: true, caja: [-45, -45, 90, 80] });
E.sfx(w(12, 1), 'fill');
E.obj('rGan3', 'rotulo', { t0: w(12, 9), t1: TC, sale: 0.2, x: 20, y: -250, texto: 'GANAS', size: 26, col: AM, peso: 700, pop: true, caja: [-60, -16, 120, 32] });
E.obj('bGan3', 'barra', { t0: w(12, 9), t1: TC, sale: 0.2, x: 20, y: -200, w: 220, h: 40, pop: true, f: [[w(12, 10), 0], [w(12, 15) + 0.3, 1, 'out']], caja: [-110, -20, 220, 40] });
E.sfx(w(12, 10), 'fill'); E.golpe(w(12, 15) + 0.3, 0.04);

// ---------- cierre: resumen y envío ----------
// 13: El(0) compañero(1) que(2) no(3) te(4) miraba(5) ahora(6) te(7) pregunta(8) qué(9) tal(10) va(11) lo(12) tuyo(13)
// 14: Mándaselo(0) a(1) ese(2) amigo(3) al(4) que(5) le(6) cuesta(7) pedir(8) cualquier(9) cosa(10)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(14, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(13, 5), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(14, 0), capa: 'pantalla', x: 540, y: 960, items: ['Algo pequeño', 'Lo que domina', 'Cómo te fue'], gap: 280,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [wf(13, -1)], caja: [-410, -60, 820, 200] });
E.obj('confC', 'confeti', { t0: w(13, 6), t1: w(13, 6) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(w(13, 6), 0.22); E.golpe(w(13, 6), 0.04);
E.figura('yoF', { t0: w(14, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(14, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(14, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(14, 10)], vuelo: [[wf(14, -1), 0], [wf(14, -1) + 0.5, 1, 'in']] });
