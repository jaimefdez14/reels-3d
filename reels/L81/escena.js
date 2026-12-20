// L81 · El Proyecto Aristóteles (estilo B; reglas 15, 20, 21, 24), escena hecha a mano el 20-12-2026.
// Idea visual: el jefe gris pregunta «?» y el muñeco se calla; tres semanas después estalla la bomba. Google estudia 180
// equipos (rejilla que se llena), los mejores se encienden y el TALENTO se tacha; lo que tenían era decir ALGO VA MAL y
// ME HE EQUIVOCADO SIN MIEDO. Punto 1: el jefe levanta la mano el primero y los errores dichos suben de 0 a 3. Punto 2:
// GRACIAS frente a BRONCA, y los avisos bajan de 3 a 0. Punto 3: el reloj de la reunión, diez segundos que cuentan y
// alguien que levanta la mano. Cierre: resumen y envío.
// Regla 20: «Mejor no digo nada.» y «¿Qué se nos está escapando?» van en bocadillo del muñeco; la voz solo narra.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
const AM = '#e6ce46', ROJO = '#e4574f', CLARO = '#c9ccca';
const YX = -370, TALLA = 430;
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

// ---------- objetos propios ----------
// bomba con mecha (p 0..1 se consume) y estallido (b 0..1)
E.tipo('bomba', (c, o, t) => {
  const r = o.r || 55, p = cl(E.kf(o.p, t, 0)), b = cl(E.kf(o.b, t, 0));
  if (b < 1) {
    c.save(); c.globalAlpha *= 1 - b;
    c.fillStyle = '#3a4540'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();
    c.fillStyle = '#5d6160'; c.fillRect(-14, -r - 14, 28, 18);
    const L = 50 * (1 - p); lineaObj(c, 5, '#8d9692'); c.beginPath(); c.moveTo(0, -r - 14); c.quadraticCurveTo(10, -r - 14 - L * 0.6, 22 * (1 - p), -r - 14 - L); c.stroke();
    if (p < 1) { c.fillStyle = AM; c.beginPath(); c.arc(22 * (1 - p), -r - 14 - L, 8 + 3 * Math.sin(t * 40), 0, 7); c.fill(); }
    c.restore();
  }
  if (b > 0) {
    const R = r * (0.6 + 1.0 * b); c.save(); c.globalAlpha *= b < 0.5 ? 1 : 2 - 2 * b * 0.9;
    c.fillStyle = ROJO; c.beginPath();
    for (let i = 0; i < 20; i++) { const a = i / 20 * 2 * Math.PI, rr = i % 2 ? R * 0.55 : R; c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
    c.closePath(); c.fill();
    c.fillStyle = AM; c.beginPath();
    for (let i = 0; i < 16; i++) { const a = i / 16 * 2 * Math.PI + 0.2, rr = i % 2 ? R * 0.3 : R * 0.58; c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
    c.closePath(); c.fill(); c.restore();
  }
});
// rejilla de equipos: n puntos que aparecen (de 0 a cols*filas); top (0..1) enciende los mejores en amarillo
E.tipo('equipos', (c, o, t) => {
  const cols = o.cols || 9, filas = o.filas || 3, g = o.gap || 44, n = E.kf(o.n, t, 0), top = cl(E.kf(o.top, t, 0));
  const mejores = [3, 11, 22];
  for (let i = 0; i < cols * filas; i++) {
    const k = cl(n - i); if (k <= 0) continue;
    const x = (i % cols - (cols - 1) / 2) * g, y = (Math.floor(i / cols) - (filas - 1) / 2) * g;
    const on = mejores.includes(i) ? top : 0;
    c.fillStyle = on > 0.5 ? AM : '#8d9692'; c.beginPath(); c.arc(x, y, 14 * (0.4 + 0.6 * k) * (1 + 0.35 * on), 0, 7); c.fill();
  }
});
// raya roja que tacha (p 0..1)
E.tipo('tachon', (c, o, t) => {
  const W = o.w || 200, p = cl(E.kf(o.p, t, 0)); if (p <= 0) return; lineaObj(c, 9, ROJO);
  c.beginPath(); c.moveTo(-W / 2, 4); c.lineTo(-W / 2 + W * p, -4); c.stroke();
});
// señal de aviso: triángulo amarillo con «!»
E.tipo('aviso', (c, o, t) => {
  const r = o.r || 70; c.fillStyle = AM; c.beginPath(); c.moveTo(0, -r); c.lineTo(r * 1.1, r * 0.75); c.lineTo(-r * 1.1, r * 0.75); c.closePath(); c.fill();
  texto(c, '!', 0, r * 0.12, r * 1.1, '#111', 800, 'center', false, 'middle', 0);
});
// aspa roja que se dibuja (p 0..1)
E.tipo('cruz', (c, o, t) => {
  const r = o.r || 90, p = cl(E.kf(o.p, t, 0)); lineaObj(c, 12, ROJO);
  const a = cl(p * 2), b = cl(p * 2 - 1);
  c.beginPath(); c.moveTo(-r, -r); c.lineTo(-r + 2 * r * a, -r + 2 * r * a); c.stroke();
  if (b > 0) { c.beginPath(); c.moveTo(r, -r); c.lineTo(r - 2 * r * b, -r + 2 * r * b); c.stroke(); }
});
// reloj de reunión: cuña gris (fracción de reunión) y cuña amarilla (los segundos de silencio)
E.tipo('reloj', (c, o, t) => {
  const r = o.r || 100, g = cl(E.kf(o.gris, t, 0)), a = cl(E.kf(o.am, t, 0)), a0 = -Math.PI / 2;
  c.fillStyle = C.relleno; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();
  if (g > 0) { c.fillStyle = '#5d6160'; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r - 8, a0, a0 + g * 2 * Math.PI); c.closePath(); c.fill(); }
  if (a > 0) { c.fillStyle = C.amL; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r - 8, a0 + g * 2 * Math.PI, a0 + (g + a) * 2 * Math.PI); c.closePath(); c.fill(); }
  lineaObj(c, 6, C.linea); c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke();
  for (let i = 0; i < 12; i++) { const an = i / 12 * 2 * Math.PI; lineaObj(c, 5, '#8d9692'); c.beginPath(); c.moveTo(Math.cos(an) * r * 0.86, Math.sin(an) * r * 0.86); c.lineTo(Math.cos(an) * r, Math.sin(an) * r); c.stroke(); }
  const an = a0 + (g + a) * 2 * Math.PI; lineaObj(c, 8, C.txt); c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(an) * r * 0.78, Math.sin(an) * r * 0.78); c.stroke();
  c.fillStyle = C.txt; c.beginPath(); c.arc(0, 0, 10, 0, 7); c.fill();
});

E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.2 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(4, 0), gap: 70, y: 360 } });

const N = [5, 7, 9].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(11, 0) - 0.1;

E.camara([
  [0, [0, -380, 1.04]], [w(0, 6), [10, -390, 1.07]], [w(1, 0), [-5, -380, 1.03]], [w(1, 7), [5, -390, 1.07]],
  [w(2, 0), [0, -380, 1.03]], [w(2, 10), [-5, -390, 1.06]], [w(3, 0), [5, -385, 1.04]], [w(3, 12), [-5, -390, 1.06]], [w(4, 0), [0, -385, 1.04]],
  [N[0].T, [5, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(5, 8), [10, -385, 1.04]], [w(6, 0), [-10, -385, 1.06]], [w(6, 12), [5, -390, 1.04]], [w(6, 24), [-5, -385, 1.06]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(7, 6), [-10, -385, 1.04]], [w(8, 0), [10, -390, 1.06]], [w(8, 10), [-5, -385, 1.05]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(9, 6), [-10, -385, 1.04]], [w(10, 0), [10, -390, 1.06]], [w(10, 9), [-5, -385, 1.07]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// ---------- gancho ----------
// 0: En(0) la(1) reunión(2) el(3) jefe(4) pregunta(5) si(6) alguien(7) ve(8) algún(9) problema(10) Silencio(11)
// 1: Tres(0) semanas(1) después(2) el(3) problema(4) que(5) todos(6) veían(7) estalla(8)
// 2: En(0) el(1) Proyecto(2) Aristóteles(3) Google(4) estudió(5) 180(6) equipos(7) para(8) saber(9) qué(10) tenían(11) los(12) mejores(13) Y(14) no(15) era(16) el(17) talento(18)
// 3: Era(0) poder(1) decir(2) que(3) algo(4) va(5) mal(6) o(7) que(8) te(9) has(10) equivocado(11) sin(12) miedo(13) a(14) quedar(15) mal(16)
// 4: Tres(0) reglas(1) para(2) conseguirlo(3) en(4) tu(5) equipo(6)
E.figura('yo', { t0: 0, t1: N[0].T, sale: 0.25, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(0, 6), 'pensar'], [w(0, 11), 'encoger'], [w(1, 0), 'de_pie'], [w(1, 8), 'manos_cabeza'],
    [w(2, 0), 'senalar'], [w(2, 14), 'pensar'], [w(3, 0), 'ofrecer'], [w(3, 12), 'celebrar'], [w(4, 0), 'senalar']],
  sonrisa: [[0, 0.4], [w(0, 6), -0.3], [w(0, 11), -0.8], [w(1, 8), -1.3], [w(2, 0), 0.4], [w(2, 14), 0], [w(3, 12), 1.4], [w(4, 0), 0.8]] });
E.figura('jefe0', { t0: w(0, 3), t1: w(2, 0), sale: 0.2, x: 250, talla: 300, dir: -1, color: 'gris', cara: true,
  poses: [[0, 'de_pie'], [w(0, 5), 'ofrecer'], [w(0, 11), 'pensar'], [w(1, 8), 'manos_cabeza']],
  sonrisa: [[0, 0.6], [w(0, 11), 0], [w(1, 8), -1.2]] });
E.obj('preg0', 'rotulo', { t0: w(0, 5), t1: w(0, 11), sale: 0.2, x: 250, y: -400, texto: '?', size: 72, col: AM, peso: 800, pop: true, caja: [-30, -40, 60, 80] });
E.obj('boca0', 'bocadillo', { t0: w(0, 9), t1: w(1, 3), sale: 0.2, x: -150, y: -480, w: 280, h: 70, texto: 'Mejor no digo nada.', size: 24, pop: true,
  on: [[w(0, 9), 0], [w(0, 9) + 0.3, 1]], caja: [-140, -35, 280, 96] });
E.obj('sil0', 'rotulo', { t0: w(0, 11), t1: w(1, 0), sale: 0.2, x: 140, y: -400, texto: 'SILENCIO', size: 40, col: CLARO, peso: 700, pop: true, caja: [-120, -24, 240, 48] });
E.sfx(w(0, 5), 'fill'); E.golpe(w(0, 11), 0.03);
// «Tres semanas después, el problema que todos veían estalla»
E.obj('sem1', 'contador', { t0: w(1, 0), t1: w(2, 0), sale: 0.2, x: 160, y: -400, size: 40, pre: 'SEMANAS: ', miles: false, pop: true, v: [[w(1, 0), 0], [w(1, 2) + 0.3, 3, 'out']], caja: [-150, -24, 300, 48] });
E.obj('bomba1', 'bomba', { t0: w(1, 2), t1: w(2, 0), sale: 0.2, x: 60, y: -220, r: 55, pop: true,
  p: [[w(1, 2), 0], [w(1, 8), 1, 'lin']], b: [[w(1, 8), 0], [w(1, 8) + 0.5, 1, 'out']], caja: [-90, -125, 180, 215] });
E.sfx(w(1, 0), 'fill'); E.sfx(w(1, 3), 'whoosh'); E.temblor(w(1, 8), 12, 0.35); E.golpe(w(1, 8), 0.06); E.destello(w(1, 8), 0.12);
// «Proyecto Aristóteles: Google estudió 180 equipos… y no era el talento»
E.obj('pa2', 'rotulo', { t0: w(2, 2), t1: w(3, 0), sale: 0.2, x: 140, y: -470, texto: 'PROYECTO ARISTÓTELES', size: 34, col: AM, peso: 700, pop: true, caja: [-250, -21, 500, 42] });
E.obj('ch2', 'chispas', { t0: w(2, 3), t1: w(2, 3) + 0.8, x: 140, y: -470, r0: 240, r1: 330, inspeccion: false });
E.golpe(w(2, 3), 0.04);
E.obj('eq2', 'contador', { t0: w(2, 4), t1: w(3, 0), sale: 0.2, x: 140, y: -390, size: 40, pre: 'GOOGLE: ', suf: ' EQUIPOS', miles: false, pop: true, v: [[w(2, 5), 0], [w(2, 7) + 0.3, 180, 'out']], caja: [-230, -24, 460, 48] });
E.obj('rej2', 'equipos', { t0: w(2, 5), t1: w(3, 0), sale: 0.2, x: 140, y: -260, cols: 9, filas: 3, gap: 46,
  n: [[w(2, 5), 0], [w(2, 7) + 0.3, 27, 'out']], top: [[w(2, 12), 0], [w(2, 13) + 0.2, 1, 'out']], caja: [-210, -70, 420, 140] });
E.sfx(w(2, 5), 'fill'); E.sfx(w(2, 13), 'fill');
E.obj('tal2', 'rotulo', { t0: w(2, 16), t1: w(3, 0), sale: 0.2, x: 140, y: -130, texto: 'TALENTO', size: 40, col: CLARO, peso: 700, pop: true, caja: [-120, -24, 240, 48] });
E.obj('tach2', 'tachon', { t0: w(2, 17), t1: w(3, 0), sale: 0.2, x: 140, y: -130, w: 250, p: [[w(2, 17), 0], [w(2, 18) + 0.3, 1, 'out']], inspeccion: false });
E.golpe(w(2, 18), 0.04);
// «poder decir que algo va mal, o que te has equivocado, sin miedo a quedar mal»
E.obj('mal3', 'rotulo', { t0: w(3, 1), t1: w(4, 0), sale: 0.2, x: 140, y: -440, texto: '«ALGO VA MAL»', size: 36, col: CLARO, peso: 700, pop: true, caja: [-170, -22, 340, 44] });
E.obj('eqv3', 'rotulo', { t0: w(3, 9), t1: w(4, 0), sale: 0.2, x: 140, y: -360, texto: '«ME HE EQUIVOCADO»', size: 36, col: CLARO, peso: 700, pop: true, caja: [-220, -22, 440, 44] });
E.obj('sin3', 'rotulo', { t0: w(3, 12), t1: w(4, 0), sale: 0.2, x: 140, y: -260, texto: 'SIN MIEDO', size: 52, col: AM, peso: 800, pop: true, caja: [-160, -30, 320, 60] });
E.obj('bSin3', 'barra', { t0: w(3, 12), t1: w(4, 0), sale: 0.2, x: 140, y: -180, w: 320, h: 40, pop: true, f: [[w(3, 12), 0], [w(3, 16) + 0.3, 1, 'out']], caja: [-160, -20, 320, 40] });
E.sfx(w(3, 1), 'fill'); E.sfx(w(3, 9), 'fill'); E.sfx(w(3, 12), 'fill'); E.golpe(w(3, 13), 0.05); E.destello(w(3, 13), 0.1);
// «Tres reglas»
[0, 1, 2].forEach(i => { const a = w(4, 0) + 0.3 + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 30 + i * 120, y: -440, r: 40, n: '!', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(4, -1), 1], [wf(4, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(4, -1), 1], [wf(4, -1) + 0.3, 0.4]], caja: [-40, -40, 80, 80] }); });
E.destello(wf(4, -1), 0.12);

// ---------- 1 · el jefe reconoce sus errores el primero ----------
// 5: La(0) primera(1) el(2) jefe(3) es(4) el(5) primero(6) en(7) reconocer(8) sus(9) errores(10) y(11) en(12) voz(13) alta(14)
// 6: Si(0) el(1) que(2) manda(3) nunca(4) reconoce(5) un(6) error(7) nadie(8) más(9) se(10) atreve(11) Si(12) diriges(13) un(14) equipo(15) cuenta(16) un(17) error(18) tuyo(19) de(20) esta(21) semana(22) y(23) verás(24) cómo(25) aparecen(26) los(27) de(28) los(29) demás(30)
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'preg1' });
E.figura('yo1', { t0: N[0].S - 0.1, t1: fin(1), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(5, 2), 'senalar'], [w(6, 0), 'pensar'], [w(6, 8), 'encoger'], [w(6, 12), 'senalar'], [w(6, 24), 'celebrar']],
  sonrisa: [[0, 0.4], [w(5, 2), 0.8], [w(6, 0), 0], [w(6, 8), -0.7], [w(6, 12), 0.6], [w(6, 24), 1.5]] });
E.obj('preg1', 'rotulo', { t0: N[0].S - 0.1, t1: fin(1), x: 140, y: -460, texto: 'EL JEFE, PRIMERO', size: 42, col: AM, peso: 700, pop: true, sobrevive: true, caja: [-230, -25, 460, 50] });
E.figura('jefe1', { t0: w(5, 2), t1: w(6, 12), sale: 0.2, x: 250, talla: 300, dir: -1, color: 'gris', cara: true,
  poses: [[0, 'de_pie'], [w(5, 8), 'levantar'], [w(6, 0), 'de_pie'], [w(6, 4), 'encoger']],
  sonrisa: [[0, 0.4], [w(5, 8), 0.8], [w(6, 4), -0.6]] });
E.obj('err1', 'rotulo', { t0: w(5, 9), t1: w(6, 0), sale: 0.2, x: 140, y: -380, texto: '«ME EQUIVOQUÉ»', size: 34, col: AM, peso: 700, pop: true, caja: [-180, -21, 360, 42] });
E.obj('voz1', 'rotulo', { t0: w(5, 12), t1: w(6, 0), sale: 0.2, x: 30, y: -150, texto: 'EN VOZ ALTA', size: 30, col: CLARO, peso: 700, pop: true, caja: [-120, -18, 240, 36] });
E.sfx(w(5, 9), 'fill'); E.sfx(w(5, 12), 'fill');
E.obj('cnt1', 'contador', { t0: w(6, 0), t1: fin(1), sale: 0.2, x: 140, y: -380, size: 40, pre: 'ERRORES DICHOS: ', miles: false, pop: true,
  v: [[w(6, 0), 0], [w(6, 16), 0], [w(6, 19) + 0.2, 1, 'out'], [w(6, 25), 1], [w(6, 30) + 0.3, 3, 'out']], caja: [-230, -24, 460, 48] });
E.obj('cero1', 'cruz', { t0: w(6, 8), t1: w(6, 12), sale: 0.2, x: 250, y: -150, r: 60, p: [[w(6, 8), 0], [w(6, 11), 1, 'out']], inspeccion: false });
E.sfx(w(6, 0), 'fill'); E.temblor(w(6, 10), 6, 0.25);
const GX = [60, 250];
GX.forEach((x, i) => E.figura('e1' + i, { t0: w(6, 12) + i * 0.15, t1: fin(1), sale: 0.2, x, talla: 260, dir: -1, color: 'gris', cara: true,
  poses: [[0, 'de_pie'], [w(6, 17) + i * 0.1, 'pensar'], [w(6, 25) + i * 0.6, 'levantar']], sonrisa: [[0, 0], [w(6, 25) + i * 0.6, 0.9]] }));
E.sfx(w(6, 17), 'fill'); E.sfx(w(6, 25), 'fill'); E.sfx(w(6, 26) + 0.3, 'fill'); E.golpe(w(6, 30) + 0.3, 0.04); E.destello(w(6, 30), 0.08);

// ---------- 2 · gracias por las malas noticias ----------
// 7: La(0) segunda(1) da(2) las(3) gracias(4) por(5) las(6) malas(7) noticias(8)
// 8: Si(0) al(1) que(2) avisa(3) de(4) un(5) problema(6) le(7) cae(8) la(9) bronca(10) la(11) próxima(12) vez(13) se(14) calla(15)
E.numero(2, N[1].T, N[1].S, { desde: 'preg1', hacia: 'preg2' });
E.figura('yo2', { t0: N[1].S - 0.1, t1: fin(2), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(7, 2), 'ofrecer'], [w(8, 0), 'pensar'], [w(8, 8), 'senalar'], [w(8, 13), 'encoger']],
  sonrisa: [[0, 0.6], [w(7, 4), 1.2], [w(8, 0), 0], [w(8, 8), -0.8], [w(8, 13), -0.6]] });
E.obj('preg2', 'rotulo', { t0: N[1].S - 0.1, t1: fin(2), x: 140, y: -460, texto: 'GRACIAS POR AVISAR', size: 40, col: AM, peso: 700, pop: true, sobrevive: true, caja: [-240, -24, 480, 48] });
E.figura('av2', { t0: N[1].S, t1: fin(2), sale: 0.2, x: 270, talla: 280, dir: -1, color: 'gris', cara: true,
  poses: [[0, 'de_pie'], [w(7, 6), 'ofrecer'], [w(8, 9), 'triste'], [w(8, 13), 'encoger']],
  sonrisa: [[0, 0], [w(7, 4), 0.8], [w(8, 9), -1.2]] });
E.obj('gr2', 'rotulo', { t0: w(7, 4), t1: w(8, 0), sale: 0.2, x: 70, y: -380, texto: 'GRACIAS', size: 40, col: AM, peso: 700, pop: true, caja: [-110, -24, 220, 48] });
E.obj('chg2', 'chispas', { t0: w(7, 4), t1: w(7, 4) + 0.8, x: 70, y: -380, r0: 130, r1: 200, inspeccion: false });
E.obj('av2s', 'aviso', { t0: w(7, 6), t1: fin(2), sale: 0.2, x: 70, y: -260, r: 60, pop: true, caja: [-70, -62, 140, 110] });
E.sfx(w(7, 4), 'fill'); E.sfx(w(7, 7), 'whoosh');
E.obj('br2', 'rotulo', { t0: w(8, 8), t1: fin(2), sale: 0.2, x: 70, y: -380, texto: 'BRONCA', size: 44, col: ROJO, peso: 800, pop: true, caja: [-115, -26, 230, 52] });
E.temblor(w(8, 10), 10, 0.3); E.golpe(w(8, 10), 0.05);
E.obj('navs2', 'contador', { t0: w(8, 0), t1: fin(2), sale: 0.2, x: 40, y: -140, size: 36, pre: 'AVISOS: ', miles: false, pop: true,
  v: [[w(8, 0), 0], [w(8, 6) + 0.3, 3, 'out'], [w(8, 12), 3], [w(8, 15) + 0.3, 0, 'out']], caja: [-120, -22, 240, 44] });
E.obj('cr2', 'cruz', { t0: w(8, 13), t1: fin(2), sale: 0.2, x: 70, y: -260, r: 55, p: [[w(8, 13), 0], [w(8, 15) + 0.2, 1, 'out']], inspeccion: false });
E.sfx(w(8, 1), 'fill'); E.sfx(w(8, 12), 'fill'); E.golpe(w(8, 15), 0.04);

// ---------- 3 · cierra la reunión con la pregunta ----------
// 9: La(0) tercera(1) cierra(2) cada(3) reunión(4) preguntando(5) qué(6) se(7) os(8) está(9) escapando(10)
// 10: Y(0) aguanta(1) diez(2) segundos(3) en(4) silencio(5) Se(6) hacen(7) eternos(8) Alguien(9) acaba(10) hablando(11)
E.numero(3, N[2].T, N[2].S, { desde: 'preg2', hacia: 'preg3' });
E.figura('yo3', { t0: N[2].S - 0.1, t1: TC, sale: 0.2, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(9, 2), 'senalar'], [w(9, 6), 'ofrecer'], [w(10, 1), 'pensar'], [w(10, 6), 'encoger'], [w(10, 9), 'celebrar']],
  sonrisa: [[0, 0.4], [w(9, 2), 0.6], [w(10, 1), 0], [w(10, 6), -0.4], [w(10, 9), 1.5]] });
E.obj('preg3', 'rotulo', { t0: N[2].S - 0.1, t1: w(10, 0), sale: 0.2, x: 140, y: -460, texto: 'LA ÚLTIMA PREGUNTA', size: 38, col: AM, peso: 700, pop: true, sobrevive: true, caja: [-230, -23, 460, 46] });
E.obj('rel3', 'reloj', { t0: w(9, 3), t1: TC, sale: 0.2, x: 120, y: -270, r: 100, pop: true,
  gris: [[w(9, 3), 0], [w(9, 6), 0.85, 'inout']], am: [[w(10, 2), 0], [w(10, 8) + 0.3, 0.15, 'lin']], caja: [-102, -102, 204, 204] });
E.sfx(w(9, 3), 'fill'); E.sfx(w(9, 6), 'fill');
E.figura('hab3', { t0: w(9, 4), t1: TC, sale: 0.2, x: 330, talla: 240, dir: -1, color: 'gris', cara: true,
  poses: [[0, 'de_pie'], [w(10, 2), 'pensar'], [w(10, 9), 'levantar']], sonrisa: [[0, 0], [w(10, 6), -0.4], [w(10, 9), 1]] });
E.obj('boca3', 'bocadillo', { t0: w(10, 0), t1: w(10, 9), sale: 0.2, x: -150, y: -480, w: 300, h: 70, texto: '¿Qué se nos está escapando?', size: 22, pop: true,
  on: [[w(10, 0), 0], [w(10, 0) + 0.3, 1]], caja: [-150, -35, 300, 96] });
E.obj('seg3', 'contador', { t0: w(10, 1), t1: TC, sale: 0.2, x: 190, y: -450, size: 36, pre: 'SEGUNDOS: ', miles: false, pop: true,
  v: [[w(10, 2), 0], [w(10, 8) + 0.3, 10, 'lin']], caja: [-150, -22, 300, 44] });
E.sfx(w(10, 2), 'fill'); E.temblor(w(10, 7), 4, 0.3);
E.obj('ch3', 'chispas', { t0: w(10, 9), t1: w(10, 9) + 0.8, x: 330, y: -280, r0: 90, r1: 160, inspeccion: false });
E.golpe(w(10, 9), 0.05); E.destello(w(10, 9), 0.1);

// ---------- cierre: resumen y envío ----------
// 11: Un(0) equipo(1) con(2) miedo(3) no(4) tiene(5) menos(6) problemas(7) solo(8) te(9) enteras(10) más(11) tarde(12)
// 12: Mándaselo(0) a(1) ese(2) jefe(3) al(4) que(5) nadie(6) se(7) atreve(8) a(9) decirle(10) nada(11)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(12, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(11, 4), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(12, 0), capa: 'pantalla', x: 540, y: 960, items: ['El jefe, primero', 'Gracias por avisar', 'La última pregunta'], gap: 280,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [wf(11, -1)], caja: [-410, -60, 820, 200] });
E.obj('confC', 'confeti', { t0: w(11, 8), t1: w(11, 8) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(w(11, 8), 0.22); E.golpe(w(11, 8), 0.04);
E.figura('yoF', { t0: w(12, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(12, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(12, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(12, 10)], vuelo: [[wf(12, -1), 0], [wf(12, -1) + 0.5, 1, 'in']] });
