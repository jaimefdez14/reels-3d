// L82 · La paradoja de Abilene (estilo B; reglas 15, 20, 21, 24), escena hecha a mano el 17-12-2026.
// Idea visual: el equipo vota la cena del viernes (A FAVOR sube a 4) y luego «CON GANAS» cae a 0. «PARADOJA DE ABILENE» y
// 1974. El coche hace 85 km a 40 °C; «QUERÍAN IR» baja de 4 a 0 y cada uno tiene un «?» encima. Punto 1: el orden de turno
// con el jefe el último y la barra de «dan la razón». Punto 2: «¿Y SI NO HACEMOS NADA?», el coche tachado y 85 km ahorrados.
// Punto 3: la urna con papeles sin firma y el resultado: NO 4, SÍ 1. Cierre: resumen y envío.
// Regla 20: «Por mí, bien.» va en bocadillo del muñeco durante el gancho; la voz solo narra.
// Dato: Jerry B. Harvey, «The Abilene Paradox», 1974; el viaje de Coleman a Abilene, unos 53 millas (≈ 85 km).
const w = E.w, wf = E.wf;
const D = TIMING.duration;
const AM = '#e6ce46', GRIS = '#9a9c9b', ROJO = '#e4574f', CLARO = '#c9ccca';
const YX = -370, TALLA = 430;
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

// ---------- objetos propios ----------
// coche de perfil, apoyado en el suelo (y = 0); humo 0..1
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
// urna con ranura; k papeles han caído dentro (0..n), se ven bajar por encima de la ranura
E.tipo('urna', (c, o, t) => {
  const W = o.w || 220, H = o.h || 170, n = o.n || 5, k = E.kf(o.k, t, 0);
  for (let i = 0; i < n; i++) { const v = cl(k - i); if (v <= 0 || v >= 1) continue; const y = -H / 2 - 80 + v * 80;
    c.save(); c.translate((i % 2 ? 8 : -8), y); c.globalAlpha *= 1 - v * 0.6; c.fillStyle = '#e9ebea'; c.fillRect(-36, -46, 72, 52); lineaObj(c, 3, '#7d8a83');
    c.beginPath(); c.moveTo(-24, -30); c.lineTo(24, -30); c.moveTo(-24, -16); c.lineTo(12, -16); c.stroke(); c.restore(); }
  c.fillStyle = C.relleno; lineaObj(c, 6, C.linea); c.beginPath(); c.roundRect(-W / 2, -H / 2, W, H, 14); c.fill(); c.stroke();
  c.fillStyle = '#060807'; c.beginPath(); c.roundRect(-W * 0.3, -H / 2 - 4, W * 0.6, 12, 6); c.fill();
  const ll = cl(k / n); if (ll > 0) { c.save(); c.beginPath(); c.roundRect(-W / 2 + 10, -H / 2 + 20, W - 20, H - 30, 8); c.clip();
    const g = c.createLinearGradient(0, -H / 2, 0, H / 2); g.addColorStop(0, C.amL); g.addColorStop(1, C.amD); c.fillStyle = g; const top = H / 2 - 10 - (H - 30) * ll; c.fillRect(-W / 2, top, W, H); c.restore(); }
  texto(c, 'VOTO', 0, 4, 34, ll > 0.5 ? '#3b3214' : GRIS, 700, 'center', false, 'middle', 4);
});
// aspa roja que se dibuja (p 0..1)
E.tipo('cruz', (c, o, t) => {
  const r = o.r || 90, p = cl(E.kf(o.p, t, 0)); lineaObj(c, 12, ROJO);
  const a = cl(p * 2), b = cl(p * 2 - 1);
  c.beginPath(); c.moveTo(-r, -r); c.lineTo(-r + 2 * r * a, -r + 2 * r * a); c.stroke();
  if (b > 0) { c.beginPath(); c.moveTo(r, -r); c.lineTo(r - 2 * r * b, -r + 2 * r * b); c.stroke(); }
});

E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.2 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(5, 0), gap: 70, y: 360 } });

const N = [6, 8, 10].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(12, 0) - 0.1;
const GX = [10, 150, 290];   // compañeros

E.camara([
  [0, [0, -380, 1.04]], [w(0, 6), [10, -390, 1.07]], [w(1, 0), [-5, -380, 1.03]], [w(1, 5), [5, -390, 1.06]],
  [w(2, 0), [0, -380, 1.03]], [w(2, 8), [-5, -390, 1.06]], [w(3, 0), [5, -385, 1.04]], [w(3, 8), [-5, -390, 1.06]], [w(4, 0), [0, -385, 1.04]], [w(4, 9), [5, -390, 1.06]],
  [N[0].T, [5, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(7, 0), [10, -385, 1.04]], [w(7, 8), [-10, -385, 1.06]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(9, 0), [-10, -385, 1.04]], [w(9, 9), [10, -390, 1.07]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(11, 0), [-10, -385, 1.04]], [w(11, 6), [10, -390, 1.07]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// ---------- gancho ----------
// 0: Viernes(0) por(1) la(2) tarde(3) en(4) el(5) equipo(6) deciden(7) salir(8) todos(9) a(10) cenar(11)
// 1: Nadie(0) tiene(1) ganas(2) Ni(3) siquiera(4) el(5) que(6) lo(7) ha(8) propuesto(9)
// 2: Se(0) llama(1) paradoja(2) de(3) Abilene(4) La(5) contó(6) un(7) profesor(8) estadounidense(9) en(10) 1974(11)
// 3: Una(0) familia(1) de(2) Texas(3) hizo(4) 85(5) kilómetros(6) a(7) cuarenta(8) grados(9) en(10) un(11) coche(12) sin(13) aire(14) para(15) comer(16) mal(17) en(18) Abilene(19)
// 4: A(0) la(1) vuelta(2) descubrieron(3) que(4) no(5) quería(6) ir(7) ninguno(8) Cada(9) uno(10) creía(11) que(12) los(13) demás(14) sí(15)
// 5: Tres(0) reglas(1) para(2) que(3) no(4) te(5) pase(6) en(7) el(8) trabajo(9)
E.figura('yo', { t0: 0, t1: N[0].T, sale: 0.25, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(0, 7), 'levantar'], [w(1, 0), 'encoger'], [w(1, 3), 'senalar'], [w(2, 0), 'ofrecer'], [w(3, 0), 'senalar'], [w(3, 8), 'manos_cabeza'],
    [w(4, 0), 'pensar'], [w(4, 5), 'encoger'], [w(5, 0), 'senalar']],
  sonrisa: [[0, 0.6], [w(0, 7), 1], [w(1, 0), -0.8], [w(2, 0), 0.4], [w(3, 8), -1.2], [w(4, 5), -0.6], [w(5, 0), 0.8]] });
E.obj('boca', 'bocadillo', { t0: w(0, 7), t1: w(1, 0), sale: 0.2, x: -125, y: -480, w: 220, h: 70, texto: 'Por mí, bien.', size: 28, pop: true,
  on: [[w(0, 7), 0], [w(0, 7) + 0.3, 1]], caja: [-110, -35, 220, 96] });
GX.forEach((x, i) => E.figura('g' + i, { t0: w(0, 5) + i * 0.15, t1: w(2, 0), sale: 0.2, x, talla: 280, dir: -1, color: 'gris', cara: true,
  poses: [[0, 'de_pie'], [w(0, 9) + i * 0.1, 'levantar'], [w(1, 0) + i * 0.1, 'encoger'], [i === 1 ? w(1, 7) : 99, 'manos_cabeza']],
  sonrisa: [[0, 0.6], [w(1, 0) + i * 0.1, -1]] }));
E.obj('cena0', 'rotulo', { t0: w(0, 0), t1: w(1, 0), sale: 0.2, x: 180, y: -470, texto: 'CENA DEL VIERNES', size: 28, col: CLARO, peso: 700, pop: true, caja: [-135, -17, 270, 34] });
E.obj('favor0', 'contador', { t0: w(0, 8), t1: w(1, 0), sale: 0.2, x: 150, y: -400, size: 44, pre: 'A FAVOR: ', miles: false, pop: true, v: [[w(0, 8), 0], [w(0, 11) + 0.3, 4, 'lin']], caja: [-150, -26, 300, 52] });
E.sfx(w(0, 8), 'fill');
E.obj('ganas1', 'contador', { t0: w(1, 0), t1: w(2, 0), sale: 0.2, x: 150, y: -420, size: 50, pre: 'CON GANAS: ', miles: false, col: ROJO, pop: true, v: [[w(1, 0), 4], [w(1, 2) + 0.3, 0, 'out']], caja: [-170, -28, 340, 56] });
E.obj('prop1', 'flecha', { t0: w(1, 7), t1: w(2, 0), sale: 0.2, x: 0, y: 0, de: [290, -470], hasta: [160, -330], curva: 0.2, w: 6, col: ROJO, p: [[w(1, 7), 0], [w(1, 9) + 0.2, 1, 'out']], inspeccion: false });
E.temblor(w(1, 2), 8, 0.3); E.golpe(w(1, 2), 0.04);
// «paradoja de Abilene… 1974»
E.obj('abil2', 'rotulo', { t0: w(2, 1), t1: w(3, 0), sale: 0.2, x: 140, y: -440, texto: 'PARADOJA DE ABILENE', size: 38, col: AM, peso: 700, pop: true, caja: [-240, -23, 480, 46] });
E.obj('ch2', 'chispas', { t0: w(2, 4), t1: w(2, 4) + 0.8, x: 140, y: -440, r0: 220, r1: 320, inspeccion: false });
E.golpe(w(2, 4), 0.05); E.destello(w(2, 4), 0.1);
E.obj('anio2', 'contador', { t0: w(2, 6), t1: w(3, 0), sale: 0.2, x: 140, y: -320, size: 80, miles: false, pop: true, v: [[w(2, 6), 2026], [w(2, 11) + 0.4, 1974, 'out']], caja: [-120, -44, 240, 88] });
// «85 kilómetros a cuarenta grados en un coche sin aire»
E.obj('coche3', 'coche', { t0: w(3, 4), t1: w(4, 3), sale: 0.2, x: [[w(3, 4), -20], [w(3, 19), 160, 'inout'], [w(4, 0), 160], [w(4, 2) + 0.3, 10, 'inout']], y: 0, w: 280, pop: true,
  humo: [[w(3, 4), 0], [w(3, 5), 1]], caja: [-140, -170, 280, 170] });
E.sfx(w(3, 4), 'whoosh');
E.obj('km3', 'contador', { t0: w(3, 5), t1: w(4, 0), sale: 0.2, x: 140, y: -440, size: 60, suf: ' KM', miles: false, pop: true, v: [[w(3, 5), 0], [w(3, 6) + 0.5, 85, 'out']], caja: [-110, -34, 220, 68] });
E.obj('grados3', 'contador', { t0: w(3, 8), t1: w(4, 0), sale: 0.2, x: 140, y: -350, size: 50, suf: ' °C', miles: false, col: ROJO, pop: true, v: [[w(3, 8), 20], [w(3, 9) + 0.4, 40, 'out']], caja: [-90, -28, 180, 56] });
E.obj('mal3', 'rotulo', { t0: w(3, 16), t1: w(4, 0), sale: 0.2, x: 140, y: -270, texto: 'PARA COMER MAL', size: 26, col: GRIS, peso: 700, pop: true, caja: [-115, -16, 230, 32] });
E.sfx(w(3, 5), 'fill'); E.temblor(w(3, 9), 6, 0.25);
// «no quería ir ninguno… cada uno creía que los demás sí»
E.obj('quer4', 'contador', { t0: w(4, 3), t1: w(5, 0), sale: 0.2, x: 150, y: -450, size: 46, pre: 'QUERÍAN IR: ', suf: ' DE 4', miles: false, col: ROJO, pop: true, v: [[w(4, 5), 4], [w(4, 8) + 0.4, 0, 'out']], caja: [-210, -26, 420, 52] });
GX.forEach((x, i) => {
  E.figura('h' + i, { t0: w(4, 9) + i * 0.15, t1: w(5, 0), sale: 0.2, x, talla: 280, dir: -1, color: 'gris', cara: true, poses: [[0, 'encoger']], sonrisa: [[0, -0.3]] });
  E.obj('hq' + i, 'rotulo', { t0: w(4, 11) + i * 0.15, t1: w(5, 0), sale: 0.2, x, y: -340, texto: '?', size: 56, col: AM, peso: 700, pop: true, caja: [-22, -30, 44, 60] });
});
E.sfx(w(4, 9), 'fill');
// «Tres reglas»
[0, 1, 2].forEach(i => { const a = w(5, 0) + 0.3 + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 30 + i * 120, y: -440, r: 40, n: '€', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(5, -1), 1], [wf(5, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(5, -1), 1], [wf(5, -1) + 0.3, 0.4]], caja: [-40, -40, 80, 80] }); });
E.destello(wf(5, -1), 0.12);

// ---------- 1 · el jefe habla el último ----------
// 6: La(0) primera(1) el(2) jefe(3) habla(4) el(5) último(6)
// 7: Si(0) el(1) que(2) manda(3) opina(4) primero(5) los(6) demás(7) se(8) limitan(9) a(10) darle(11) la(12) razón(13)
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'turno1' });
E.figura('yo1', { t0: N[0].S - 0.1, t1: fin(1), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(6, 2), 'senalar'], [w(6, 6), 'apartarse'], [w(7, 0), 'pensar'], [w(7, 6), 'encoger']],
  sonrisa: [[0, 0.4], [w(6, 2), 1], [w(7, 0), 0], [w(7, 6), -0.8]] });
E.obj('turno1', 'lista', { t0: N[0].S - 0.1, t1: fin(1), x: 110, y: -380, n: 3, w: 300, gap: 70, pop: true, sobrevive: true, p: [[w(6, 2), 0], [w(6, 6) + 0.4, 3, 'lin']],
  brillo: [[w(6, 5), 0], [w(6, 6) + 0.3, 3]], caja: [-150, -105, 300, 210] });
E.obj('t1a', 'rotulo', { t0: w(6, 2), t1: fin(1), sale: 0.2, x: 360, y: -450, texto: 'EQUIPO', size: 24, col: CLARO, peso: 700, pop: true, caja: [-55, -15, 110, 30] });
E.obj('t1b', 'rotulo', { t0: w(6, 3), t1: fin(1), sale: 0.2, x: 360, y: -380, texto: 'EQUIPO', size: 24, col: CLARO, peso: 700, pop: true, caja: [-55, -15, 110, 30] });
E.obj('t1c', 'rotulo', { t0: w(6, 5), t1: fin(1), sale: 0.2, x: 360, y: -310, texto: 'JEFE', size: 30, col: AM, peso: 700, pop: true, caja: [-45, -18, 90, 36] });
E.sfx(w(6, 2), 'fill'); E.destello(w(6, 6), 0.08);
E.obj('rRaz1', 'rotulo', { t0: w(7, 6), t1: fin(1), sale: 0.2, x: 140, y: -205, texto: 'SI OPINA PRIMERO: TODOS DE ACUERDO', size: 22, col: ROJO, peso: 700, pop: true, caja: [-250, -14, 500, 28] });
E.obj('bRaz1', 'barra', { t0: w(7, 6), t1: fin(1), sale: 0.2, x: 140, y: -155, w: 400, h: 44, pop: true, f: [[w(7, 8), 0], [w(7, 13) + 0.3, 1, 'out']], caja: [-200, -22, 400, 44] });
E.sfx(w(7, 8), 'fill');

// ---------- 2 · pregunta qué pasaría si no se hiciera nada ----------
// 8: La(0) segunda(1) pregunta(2) qué(3) pasaría(4) si(5) no(6) se(7) hiciera(8) nada(9)
// 9: A(0) veces(1) la(2) respuesta(3) es(4) que(5) no(6) pasa(7) nada(8) Y(9) te(10) ahorras(11) el(12) viaje(13)
E.numero(2, N[1].T, N[1].S, { desde: 'turno1', hacia: 'preg2' });
E.figura('yo2', { t0: N[1].S - 0.1, t1: fin(2), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(8, 2), 'pensar'], [w(9, 0), 'encoger'], [w(9, 6), 'senalar'], [w(9, 11), 'celebrar']],
  sonrisa: [[0, 0.4], [w(8, 2), 0], [w(9, 6), 0.8], [w(9, 11), 1.5]] });
E.obj('preg2', 'rotulo', { t0: N[1].S - 0.1, t1: fin(2), x: 140, y: -450, texto: '¿Y SI NO HACEMOS NADA?', size: 36, col: AM, peso: 700, pop: true, sobrevive: true, caja: [-250, -22, 500, 44] });
E.obj('nada2', 'rotulo', { t0: w(9, 6), t1: fin(2), sale: 0.2, x: 140, y: -370, texto: 'NO PASA NADA', size: 34, col: CLARO, peso: 700, pop: true, caja: [-140, -20, 280, 40] });
E.obj('coche2', 'coche', { t0: w(9, 9), t1: fin(2), sale: 0.2, x: 160, y: 0, w: 260, pop: true, caja: [-130, -170, 260, 170] });
E.obj('cruz2', 'cruz', { t0: w(9, 11), t1: fin(2), sale: 0.2, x: 160, y: -95, r: 85, p: [[w(9, 11), 0], [w(9, 12) + 0.3, 1, 'out']], inspeccion: false });
E.obj('km2', 'contador', { t0: w(9, 11), t1: fin(2), sale: 0.2, x: 140, y: -290, size: 40, pre: '+', suf: ' KM AHORRADOS', miles: false, pop: true, v: [[w(9, 11), 0], [w(9, 13) + 0.4, 85, 'out']], barrido: [w(9, 13) + 0.4], caja: [-200, -24, 400, 48] });
E.sfx(w(9, 9), 'whoosh'); E.golpe(w(9, 12), 0.04);

// ---------- 3 · que se vote en secreto, en un papel ----------
// 10: La(0) tercera(1) que(2) se(3) vote(4) en(5) secreto(6) en(7) un(8) papel(9)
// 11: Por(0) escrito(1) y(2) sin(3) firma(4) la(5) gente(6) dice(7) lo(8) que(9) de(10) verdad(11) piensa(12)
E.numero(3, N[2].T, N[2].S, { desde: 'preg2', hacia: 'urna3' });
E.figura('yo3', { t0: N[2].S - 0.1, t1: TC, sale: 0.2, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(10, 4), 'meter'], [w(11, 0), 'ofrecer'], [w(11, 5), 'senalar'], [w(11, 11), 'celebrar']],
  sonrisa: [[0, 0.4], [w(10, 4), 0.8], [w(11, 5), 0.6], [w(11, 11), 1.4]] });
E.obj('urna3', 'urna', { t0: N[2].S - 0.1, t1: TC, x: 40, y: -170, w: 220, h: 170, n: 5, pop: true, k: [[w(10, 4), 0], [w(11, 4) + 0.3, 5, 'lin']], caja: [-110, -165, 220, 250] });
E.sfx(w(10, 4), 'fill');
E.obj('firma3', 'rotulo', { t0: w(11, 3), t1: TC, sale: 0.2, x: 40, y: -450, texto: 'SIN FIRMA', size: 32, col: CLARO, peso: 700, pop: true, caja: [-95, -19, 190, 38] });
E.obj('no3', 'contador', { t0: w(11, 6), t1: TC, sale: 0.2, x: 330, y: -330, size: 56, pre: 'NO: ', miles: false, col: ROJO, pop: true, v: [[w(11, 7), 0], [w(11, 12) + 0.3, 4, 'lin']], caja: [-90, -32, 180, 64] });
E.obj('si3', 'contador', { t0: w(11, 6), t1: TC, sale: 0.2, x: 330, y: -230, size: 56, pre: 'SÍ: ', miles: false, pop: true, v: [[w(11, 7), 0], [w(11, 9), 1, 'lin']], caja: [-90, -32, 180, 64] });
E.sfx(w(11, 7), 'fill'); E.golpe(w(11, 12) + 0.3, 0.04);

// ---------- cierre: resumen y envío ----------
// 12: Que(0) nadie(1) proteste(2) no(3) significa(4) que(5) todos(6) estén(7) de(8) acuerdo(9)
// 13: Mándaselo(0) a(1) ese(2) compañero(3) que(4) dice(5) que(6) sí(7) a(8) todo(9) en(10) las(11) reuniones(12)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(13, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(12, 4), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(13, 0), capa: 'pantalla', x: 540, y: 960, items: ['El jefe, el último', '¿Y si no?', 'En secreto'], gap: 280,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [wf(12, -1)], caja: [-410, -60, 820, 200] });
E.obj('confC', 'confeti', { t0: wf(12, -1), t1: wf(12, -1) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(wf(12, -1), 0.22); E.golpe(wf(12, -1), 0.04);
E.figura('yoF', { t0: w(13, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(13, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(13, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(13, 12)], vuelo: [[wf(13, -1), 0], [wf(13, -1) + 0.5, 1, 'in']] });
