// L60 · La ley de Price (estilo B; reglas 15, 20, 21, 24), escena hecha a mano el 21-12-2026.
// Idea visual: la oficina como rejilla de 15 personas; cuatro se encienden en amarillo y sacan «CASI TODO». Price, 1963:
// cien autores (rejilla de 100 puntos), diez se encienden y la barra de lo firmado llega a la mitad; √100 = 10. Punto 1: la
// lupa recorre la oficina y las reuniones bajan de 12 a 3. Punto 2: la agenda de 8 horas, dos amarillas por la mañana.
// Punto 3: uno de los amarillos se va y medio departamento se apaga (100 % → 50 %). Cierre: resumen y envío.
// Regla 20: «Pregúntale a Marta.» va en bocadillo del muñeco; la voz solo narra.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
const AM = '#e6ce46', ROJO = '#e4574f', CLARO = '#c9ccca';
const YX = -370, TALLA = 430;
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

// ---------- objetos propios ----------
// oficina: 5 x 3 personas. n = cuántas aparecen; lit = se encienden las clave; fuera = la clave 6 se va; apag = se apaga
// medio departamento (las que dependían de ella)
const CLAVE = [1, 6, 8, 12], DEPENDE = [0, 5, 7, 10, 11];
E.tipo('oficina', (c, o, t) => {
  const g = o.gap || 74, n = E.kf(o.n, t, 15), lit = cl(E.kf(o.lit, t, 0)), fu = cl(E.kf(o.fuera, t, 0)), ap = cl(E.kf(o.apag, t, 0));
  for (let i = 0; i < 15; i++) {
    const k = cl(n - i); if (k <= 0) continue;
    let x = (i % 5 - 2) * g, y = (Math.floor(i / 5) - 1) * g * 1.15; const clave = CLAVE.includes(i);
    let col = clave && lit > 0.5 ? AM : '#8d9692', a = k;
    if (i === 6) { x += fu * 260; a *= 1 - fu; }
    if (DEPENDE.includes(i) && ap > 0) { col = '#3a3d3c'; }
    c.save(); c.globalAlpha *= a; const s = (0.5 + 0.5 * k) * (clave ? 1 + 0.18 * lit : 1);
    c.translate(x, y); c.scale(s, s); c.fillStyle = col;
    c.beginPath(); c.arc(0, -22, 12, 0, 7); c.fill(); c.beginPath(); c.roundRect(-11, -6, 22, 32, 9); c.fill(); c.restore();
  }
});
// cien puntos (10 x 10): n aparecen; top enciende diez
const DIEZ = [3, 17, 22, 38, 41, 56, 64, 79, 85, 92];
E.tipo('cien', (c, o, t) => {
  const g = o.gap || 26, n = E.kf(o.n, t, 100), top = cl(E.kf(o.top, t, 0));
  for (let i = 0; i < 100; i++) { const k = cl((n - i) / 3); if (k <= 0) continue;
    const on = DIEZ.includes(i) ? top : 0; c.fillStyle = on > 0.5 ? AM : '#6f7372';
    c.beginPath(); c.arc((i % 10 - 4.5) * g, (Math.floor(i / 10) - 4.5) * g, 8 * k * (1 + 0.4 * on), 0, 7); c.fill(); }
});
// lupa (aro + mango)
E.tipo('lupa', (c, o, t) => {
  lineaObj(c, 9, CLARO); c.beginPath(); c.arc(0, 0, 42, 0, 7); c.stroke();
  lineaObj(c, 14, CLARO); c.beginPath(); c.moveTo(30, 30); c.lineTo(64, 64); c.stroke();
});
// agenda: 8 franjas horarias; m = cuántas aparecen; buenas (0..1) pinta en amarillo las dos primeras
E.tipo('agenda', (c, o, t) => {
  const m = E.kf(o.m, t, 8), b = cl(E.kf(o.buenas, t, 0)), g = o.gap || 54;
  for (let i = 0; i < 8; i++) { const k = cl(m - i); if (k <= 0) continue;
    const x = (i - 3.5) * g; c.save(); c.globalAlpha *= k; c.fillStyle = i < 2 && b > 0.5 ? AM : '#5d6160';
    c.beginPath(); c.roundRect(x - 22, -30, 44, 60, 8); c.fill(); c.restore();
    if (k > 0.9) texto(c, String(9 + i), x, 52, 20, '#8d9692', 600, 'center', false, 'middle', 0); }
});

E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.2 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(4, 0), gap: 70, y: 360 } });

const N = [5, 7, 9].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(11, 0) - 0.1;

E.camara([
  [0, [0, -380, 1.04]], [w(0, 8), [10, -390, 1.07]], [w(1, 0), [-5, -380, 1.03]], [w(1, 5), [5, -390, 1.06]],
  [w(2, 0), [0, -380, 1.03]], [w(2, 9), [-5, -390, 1.06]], [w(3, 0), [5, -385, 1.04]], [w(3, 10), [-5, -390, 1.06]], [w(3, 19), [5, -385, 1.05]], [w(4, 0), [0, -385, 1.04]],
  [N[0].T, [5, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(5, 5), [10, -385, 1.04]], [w(6, 0), [-10, -385, 1.06]], [w(6, 8), [5, -390, 1.05]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(7, 6), [-10, -385, 1.04]], [w(8, 0), [10, -390, 1.06]], [w(8, 8), [-5, -385, 1.05]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(9, 6), [-10, -385, 1.04]], [w(10, 0), [10, -390, 1.06]], [w(10, 9), [-5, -385, 1.07]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// ---------- gancho ----------
// 0: En(0) tu(1) oficina(2) hay(3) cuatro(4) o(5) cinco(6) personas(7) que(8) sacan(9) adelante(10) casi(11) todo(12)
// 1: No(0) es(1) casualidad(2) Tiene(3) nombre(4) la(5) ley(6) de(7) Price(8)
// 2: Derek(0) Price(1) la(2) describió(3) en(4) 1963(5) contando(6) artículos(7) científicos(8) si(9) hay(10) cien(11) autores(12) diez(13) firman(14) la(15) mitad(16)
// 3: Diez(0) la(1) raíz(2) cuadrada(3) de(4) cien(5) Fuera(6) de(7) la(8) ciencia(9) no(10) se(11) cumple(12) al(13) pie(14) de(15) la(16) letra(17) pero(18) en(19) tu(20) oficina(21) pasa(22) algo(23) muy(24) parecido(25)
// 4: Con(0) esta(1) ley(2) puedes(3) hacer(4) tres(5) cosas(6)
E.figura('yo', { t0: 0, t1: N[0].T, sale: 0.25, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(0, 2), 'senalar'], [w(0, 9), 'pensar'], [w(1, 0), 'encoger'], [w(1, 3), 'senalar'],
    [w(2, 0), 'pensar'], [w(2, 13), 'senalar'], [w(3, 6), 'encoger'], [w(3, 19), 'senalar'], [w(4, 0), 'ofrecer']],
  sonrisa: [[0, 0.4], [w(0, 9), 0], [w(1, 3), 0.8], [w(2, 13), 1.2], [w(3, 6), 0], [w(3, 19), 0.8]] });
E.obj('ofi0', 'oficina', { t0: w(0, 1), t1: w(2, 0), sale: 0.2, x: 160, y: -290, pop: true,
  n: [[w(0, 1), 0], [w(0, 7) + 0.3, 15, 'lin']], lit: [[w(0, 9), 0], [w(0, 10), 1]], caja: [-165, -122, 330, 236] });
E.obj('boca0', 'bocadillo', { t0: w(0, 9), t1: w(1, 4), sale: 0.2, x: -150, y: -480, w: 260, h: 70, texto: 'Pregúntale a Marta.', size: 24, pop: true,
  on: [[w(0, 9), 0], [w(0, 9) + 0.3, 1]], caja: [-130, -35, 260, 96] });
E.obj('todo0', 'rotulo', { t0: w(0, 11), t1: w(2, 0), sale: 0.2, x: 140, y: -110, texto: 'CASI TODO', size: 40, col: AM, peso: 800, pop: true, caja: [-130, -24, 260, 48] });
E.sfx(w(0, 2), 'fill'); E.sfx(w(0, 9), 'fill'); E.golpe(w(0, 12), 0.04); E.destello(w(0, 10), 0.08);
// «Tiene nombre: la ley de Price»
E.obj('ley1', 'rotulo', { t0: w(1, 5), t1: w(2, 0), sale: 0.2, x: 140, y: -470, texto: 'LEY DE PRICE', size: 46, col: AM, peso: 800, pop: true, caja: [-185, -27, 370, 54] });
E.obj('ch1', 'chispas', { t0: w(1, 6), t1: w(1, 6) + 0.8, x: 140, y: -470, r0: 200, r1: 290, inspeccion: false });
E.golpe(w(1, 6), 0.05); E.destello(w(1, 6), 0.1);
// «Derek Price, 1963… si hay cien autores, diez firman la mitad»
E.obj('anio2', 'contador', { t0: w(2, 1), t1: w(3, 0), sale: 0.2, x: 140, y: -470, size: 44, miles: false, pop: true, v: [[w(2, 1), 1900], [w(2, 5) + 0.3, 1963, 'out']], caja: [-85, -26, 170, 52] });
E.obj('art2', 'rotulo', { t0: w(2, 6), t1: w(2, 10), sale: 0.2, x: 140, y: -390, texto: 'ARTÍCULOS CIENTÍFICOS', size: 30, col: CLARO, peso: 700, pop: true, caja: [-215, -18, 430, 36] });
E.sfx(w(2, 1), 'fill'); E.sfx(w(2, 6), 'fill');
E.obj('aut2', 'contador', { t0: w(2, 10), t1: w(3, 6), sale: 0.2, x: 140, y: -390, size: 36, pre: 'AUTORES: ', miles: false, pop: true, v: [[w(2, 10), 0], [w(2, 12) + 0.3, 100, 'out']], caja: [-140, -22, 280, 44] });
E.obj('cien2', 'cien', { t0: w(2, 10), t1: w(3, 6), sale: 0.2, x: 140, y: -230, gap: 24, n: [[w(2, 10), 0], [w(2, 12) + 0.3, 103, 'lin']], top: [[w(2, 13), 0], [w(2, 13) + 0.2, 1]], caja: [-125, -125, 250, 250] });
E.sfx(w(2, 10), 'fill'); E.sfx(w(2, 13), 'fill');
E.obj('mit2', 'barra', { t0: w(2, 14), t1: w(3, 6), sale: 0.2, x: 140, y: -60, w: 300, h: 34, pop: true, f: [[w(2, 14), 0], [w(2, 16) + 0.3, 0.5, 'out']], caja: [-150, -17, 300, 34] });
E.sfx(w(2, 14), 'fill'); E.golpe(w(2, 16) + 0.3, 0.04);
// «Diez: la raíz cuadrada de cien… en tu oficina pasa algo muy parecido»
E.obj('raiz3', 'rotulo', { t0: w(3, 0), t1: w(3, 6), sale: 0.2, x: 140, y: -470, texto: '√100 = 10', size: 48, col: AM, peso: 800, pop: true, caja: [-150, -28, 300, 56] });
E.golpe(w(3, 2), 0.05); E.destello(w(3, 2), 0.08);
E.obj('cien3', 'rotulo', { t0: w(3, 7), t1: w(3, 18), sale: 0.2, x: 140, y: -330, texto: 'FUERA DE LA CIENCIA', size: 30, col: CLARO, peso: 700, pop: true, caja: [-195, -18, 390, 36] });
E.obj('pie3', 'rotulo', { t0: w(3, 11), t1: w(3, 18), sale: 0.2, x: 140, y: -260, texto: 'NO ES EXACTA', size: 36, col: ROJO, peso: 700, pop: true, caja: [-145, -21, 290, 42] });
E.sfx(w(3, 7), 'fill'); E.sfx(w(3, 11), 'fill');
E.obj('ofi3', 'oficina', { t0: w(3, 19), t1: w(4, 0), sale: 0.2, x: 140, y: -290, pop: true, n: 15, lit: [[w(3, 21), 0], [w(3, 22), 1]], caja: [-165, -122, 330, 236] });
E.obj('casi3', 'rotulo', { t0: w(3, 23), t1: w(4, 0), sale: 0.2, x: 140, y: -470, texto: 'MUY PARECIDO', size: 40, col: AM, peso: 800, pop: true, caja: [-160, -24, 320, 48] });
E.sfx(w(3, 19), 'fill'); E.sfx(w(3, 23), 'fill');
// «tres cosas»
[0, 1, 2].forEach(i => { const a = w(4, 0) + 0.3 + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 30 + i * 120, y: -440, r: 40, n: '√', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(4, -1), 1], [wf(4, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(4, -1), 1], [wf(4, -1) + 0.3, 0.4]], caja: [-40, -40, 80, 80] }); });
E.destello(wf(4, -1), 0.12);

// ---------- 1 · averigua quiénes son ----------
// 5: La(0) primera(1) averigua(2) quiénes(3) son(4) esos(5) pocos(6)
// 6: Y(0) fíjate(1) en(2) lo(3) que(4) no(5) hacen(6) casi(7) nunca(8) están(9) en(10) todas(11) las(12) reuniones(13)
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'preg1' });
E.figura('yo1', { t0: N[0].S - 0.1, t1: fin(1), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(5, 2), 'pensar'], [w(5, 5), 'senalar'], [w(6, 1), 'pensar'], [w(6, 9), 'senalar']],
  sonrisa: [[0, 0.4], [w(5, 2), 0], [w(5, 5), 0.8], [w(6, 1), 0.2], [w(6, 9), 0.9]] });
E.obj('preg1', 'rotulo', { t0: N[0].S - 0.1, t1: fin(1), x: 140, y: -460, texto: '¿QUIÉNES SON?', size: 42, col: AM, peso: 700, pop: true, sobrevive: true, caja: [-200, -25, 400, 50] });
E.obj('ofi1', 'oficina', { t0: N[0].S, t1: w(6, 0), sale: 0.2, x: 140, y: -270, pop: true, n: 15, lit: [[w(5, 5), 0], [w(5, 6), 1]], caja: [-165, -122, 330, 236] });
E.obj('lupa1', 'lupa', { t0: w(5, 2), t1: w(6, 0), sale: 0.2, x: [[w(5, 2), 0], [w(5, 6), 280, 'inout']], y: -280, pop: true, inspeccion: false });
E.sfx(w(5, 2), 'whoosh'); E.sfx(w(5, 6), 'fill'); E.destello(w(5, 6), 0.08);
E.obj('reu1', 'contador', { t0: w(6, 1), t1: fin(1), sale: 0.2, x: 140, y: -380, size: 40, pre: 'REUNIONES: ', miles: false, pop: true, v: [[w(6, 1), 0], [w(6, 6), 12, 'out'], [w(6, 8), 12], [w(6, 13) + 0.3, 3, 'out']], caja: [-160, -24, 320, 48] });
E.obj('bReu1', 'barra', { t0: w(6, 1), t1: fin(1), sale: 0.2, x: 140, y: -300, w: 320, h: 40, pop: true, f: [[w(6, 1), 0], [w(6, 6), 1, 'out'], [w(6, 8), 1], [w(6, 13) + 0.3, 0.25, 'out']], caja: [-160, -20, 320, 40] });
E.obj('enfo1', 'rotulo', { t0: w(6, 9), t1: fin(1), sale: 0.2, x: 140, y: -210, texto: 'NO EN TODAS', size: 36, col: AM, peso: 800, pop: true, caja: [-130, -21, 260, 42] });
E.sfx(w(6, 1), 'fill'); E.sfx(w(6, 8), 'fill'); E.golpe(w(6, 13) + 0.3, 0.04);

// ---------- 2 · lo que da resultado ----------
// 7: La(0) segunda(1) mira(2) qué(3) parte(4) de(5) tu(6) trabajo(7) da(8) resultado(9)
// 8: Suele(0) ser(1) una(2) parte(3) pequeña(4) de(5) tu(6) agenda(7) Dale(8) las(9) mejores(10) horas(11) del(12) día(13)
E.numero(2, N[1].T, N[1].S, { desde: 'preg1', hacia: 'preg2' });
E.figura('yo2', { t0: N[1].S - 0.1, t1: fin(2), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(7, 2), 'pensar'], [w(8, 0), 'senalar'], [w(8, 8), 'ofrecer'], [w(8, 11), 'celebrar']],
  sonrisa: [[0, 0.4], [w(7, 2), 0.2], [w(8, 0), 0.8], [w(8, 11), 1.5]] });
E.obj('preg2', 'rotulo', { t0: N[1].S - 0.1, t1: fin(2), x: 140, y: -460, texto: 'LO QUE DA RESULTADO', size: 38, col: AM, peso: 700, pop: true, sobrevive: true, caja: [-230, -23, 460, 46] });
E.obj('ag2', 'agenda', { t0: w(7, 3), t1: fin(2), sale: 0.2, x: 140, y: -290, pop: true, m: [[w(7, 3), 0], [w(7, 7) + 0.3, 8, 'lin']], buenas: [[w(8, 3), 0], [w(8, 4), 1]], caja: [-220, -32, 440, 100] });
E.sfx(w(7, 3), 'fill');
E.obj('peq2', 'contador', { t0: w(8, 2), t1: fin(2), sale: 0.2, x: 140, y: -390, size: 40, pre: 'HORAS CLAVE: ', miles: false, pop: true, v: [[w(8, 2), 0], [w(8, 4) + 0.3, 2, 'out']], caja: [-170, -24, 340, 48] });
E.obj('man2', 'rotulo', { t0: w(8, 9), t1: fin(2), sale: 0.2, x: 140, y: -160, texto: 'LAS MEJORES HORAS', size: 34, col: AM, peso: 800, pop: true, caja: [-195, -20, 390, 40] });
E.obj('bMan2', 'barra', { t0: w(8, 9), t1: fin(2), sale: 0.2, x: 140, y: -100, w: 320, h: 30, pop: true, f: [[w(8, 9), 0], [w(8, 13) + 0.3, 1, 'out']], caja: [-160, -15, 320, 30] });
E.sfx(w(8, 3), 'fill'); E.sfx(w(8, 9), 'fill'); E.golpe(w(8, 11), 0.05); E.destello(w(8, 11), 0.08);

// ---------- 3 · cuida a esos pocos ----------
// 9: La(0) tercera(1) si(2) diriges(3) un(4) equipo(5) cuida(6) a(7) esos(8) pocos(9)
// 10: Cuando(0) se(1) va(2) uno(3) no(4) se(5) va(6) una(7) persona(8) se(9) va(10) medio(11) departamento(12)
E.numero(3, N[2].T, N[2].S, { desde: 'preg2', hacia: 'preg3' });
E.figura('yo3', { t0: N[2].S - 0.1, t1: TC, sale: 0.2, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(9, 2), 'senalar'], [w(9, 6), 'ofrecer'], [w(10, 0), 'pensar'], [w(10, 9), 'manos_cabeza']],
  sonrisa: [[0, 0.4], [w(9, 6), 1], [w(10, 0), 0], [w(10, 9), -1.3]] });
E.obj('preg3', 'rotulo', { t0: N[2].S - 0.1, t1: TC, x: 140, y: -460, texto: 'CUIDA A ESOS POCOS', size: 40, col: AM, peso: 700, pop: true, sobrevive: true, caja: [-220, -24, 440, 48] });
E.obj('ofi3b', 'oficina', { t0: w(9, 3), t1: TC, sale: 0.2, x: 140, y: -240, pop: true, n: [[w(9, 3), 0], [w(9, 5) + 0.3, 15, 'lin']], lit: [[w(9, 7), 0], [w(9, 8), 1]],
  fuera: [[w(10, 1), 0], [w(10, 3) + 0.3, 1, 'in']], apag: [[w(10, 11), 0], [w(10, 11) + 0.1, 1]], caja: [-165, -122, 330, 236] });
E.sfx(w(9, 3), 'fill'); E.sfx(w(9, 8), 'fill'); E.sfx(w(10, 1), 'whoosh');
E.obj('dep3', 'contador', { t0: w(10, 4), t1: TC, sale: 0.2, x: 140, y: -390, size: 40, pre: 'DEPARTAMENTO: ', suf: ' %', miles: false, pop: true,
  v: [[w(10, 4), 100], [w(10, 10), 100], [w(10, 12) + 0.3, 50, 'out']], caja: [-210, -24, 420, 48] });
E.obj('bDep3', 'barra', { t0: w(10, 4), t1: TC, sale: 0.2, x: 140, y: -90, w: 320, h: 34, pop: true, f: [[w(10, 4), 1], [w(10, 10), 1], [w(10, 12) + 0.3, 0.5, 'out']], caja: [-160, -17, 320, 34] });
E.sfx(w(10, 4), 'fill'); E.temblor(w(10, 11), 10, 0.3); E.golpe(w(10, 11), 0.06);

// ---------- cierre: resumen y envío ----------
// 11: El(0) trabajo(1) nunca(2) se(3) reparte(4) a(5) partes(6) iguales(7) El(8) sueldo(9) casi(10) siempre(11) sí(12)
// 12: Mándaselo(0) a(1) ese(2) compañero(3) que(4) saca(5) adelante(6) medio(7) departamento(8)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(12, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(11, 4), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(12, 0), capa: 'pantalla', x: 540, y: 960, items: ['¿Quiénes son?', 'Lo que rinde', 'Cuídalos'], gap: 280,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [wf(11, -1)], caja: [-410, -60, 820, 200] });
E.obj('confC', 'confeti', { t0: w(11, 8), t1: w(11, 8) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(w(11, 8), 0.22); E.golpe(w(11, 8), 0.04);
E.figura('yoF', { t0: w(12, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(12, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(12, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(12, 8)], vuelo: [[wf(12, -1), 0], [wf(12, -1) + 0.5, 1, 'in']] });
