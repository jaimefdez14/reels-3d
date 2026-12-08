// L50 · El síndrome del impostor (estilo B; reglas 15, 20, 21, 24), escena rehecha a mano el 08-12-2026.
// Idea visual: le dan una medalla, la gente aplaude y él la aparta («ha sido suerte»); la máscara del impostor; el año 1978
// que rueda y tres mujeres brillantes cuyas medallas se apagan («fraude»). Punto 1: un cuaderno que se rellena línea a
// línea cada viernes hasta ser una prueba. Punto 2: la barra de confianza se llena y el amigo contesta que también le
// pasa. Punto 3: la medalla vuelve y se llena de amarillo al aceptarla; «suerte» se tacha. Cierre: la máscara cae.
// Regla 20: «Se van a dar cuenta.» va en bocadillo del muñeco; «Gracias.» y «A mí también.» son bocadillos sin voz.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
const AM = '#e6ce46', GRIS = '#9a9c9b', ROJO = '#e4574f';
const YX = -370, TALLA = 430;

// medalla: cinta y disco con estrella; llena 0..1 rellena el disco de amarillo desde abajo; apagada 0..1 la pasa a gris
E.tipo('medalla', (c, o, t) => {
  const r = o.r || 70, ll = E.clamp(E.kf(o.llena, t, 1)), ap = E.clamp(E.kf(o.apagada, t, 0));
  c.fillStyle = mix('#3a4540', '#8a7420', 1 - ap); c.beginPath(); c.moveTo(-r * 0.7, -r * 2.1); c.lineTo(-r * 0.15, -r * 2.1); c.lineTo(r * 0.2, -r * 0.7); c.lineTo(-r * 0.35, -r * 0.7); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(r * 0.7, -r * 2.1); c.lineTo(r * 0.15, -r * 2.1); c.lineTo(-r * 0.2, -r * 0.7); c.lineTo(r * 0.35, -r * 0.7); c.closePath(); c.fill();
  c.fillStyle = '#1a201d'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();
  if (ll > 0) { c.save(); c.beginPath(); c.rect(-r, r - 2 * r * ll, 2 * r, 2 * r * ll); c.clip(); const g = c.createRadialGradient(-r * 0.35, -r * 0.4, r * 0.05, 0, 0, r * 1.05);
    g.addColorStop(0, mix('#6d7270', C.amL, 1 - ap)); g.addColorStop(1, mix('#3e4241', C.amD, 1 - ap)); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.restore(); }
  lineaObj(c, 5, mix('#56605a', C.amL, 1 - ap)); c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke();
  c.fillStyle = mix('#2a2d2c', C.amOsc, 1 - ap); c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.24 : r * 0.55; c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } c.closePath(); c.fill();
});
// cuaderno de logros: anillas a la izquierda y n renglones; p 0..n renglones rellenos de amarillo (el decimal, a medias)
E.tipo('cuaderno', (c, o, t) => {
  const W = o.w || 300, H = o.h || 380, n = o.n || 6, p = E.kf(o.p, t, 0);
  c.fillStyle = '#121714'; lineaObj(c, 5, '#56605a'); c.beginPath(); c.roundRect(-W / 2, -H / 2, W, H, 16); c.fill(); c.stroke();
  for (let i = 0; i < 6; i++) { const y = -H / 2 + 40 + i * (H - 80) / 5; lineaObj(c, 5, '#7d8a83'); c.beginPath(); c.arc(-W / 2, y, 12, -Math.PI / 2, Math.PI / 2, true); c.stroke(); }
  for (let i = 0; i < n; i++) { const y = -H / 2 + 50 + i * (H - 100) / (n - 1), k = E.clamp(p - i), x0 = -W / 2 + 40, x1 = W / 2 - 64 - (i % 2) * 30;
    lineaObj(c, 10, '#2c3430'); c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke();
    if (k > 0) { lineaObj(c, 10, AM); c.beginPath(); c.moveTo(x0, y); c.lineTo(x0 + (x1 - x0) * k, y); c.stroke(); }
    if (k >= 1) check(c, W / 2 - 34, y, 26, E.clamp((p - i - 1) * 4 + 1), AM, 5); }
});
// máscara del impostor (antifaz claro con agujeros y palo)
E.tipo('mascara', (c, o, t) => {
  const r = o.r || 110;
  lineaObj(c, 8, '#7d8a83'); c.beginPath(); c.moveTo(r * 0.55, r * 0.35); c.lineTo(r * 0.75, r * 1.5); c.stroke();
  c.fillStyle = '#c9ccca'; c.beginPath(); c.moveTo(-r, -r * 0.2); c.quadraticCurveTo(-r, -r * 0.65, -r * 0.4, -r * 0.6); c.quadraticCurveTo(0, -r * 0.5, r * 0.4, -r * 0.6);
  c.quadraticCurveTo(r, -r * 0.65, r, -r * 0.2); c.quadraticCurveTo(r * 0.95, r * 0.45, r * 0.35, r * 0.4); c.quadraticCurveTo(0, r * 0.15, -r * 0.35, r * 0.4); c.quadraticCurveTo(-r * 0.95, r * 0.45, -r, -r * 0.2); c.fill();
  c.fillStyle = '#0b0e0c'; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s * r * 0.45, -r * 0.12, r * 0.26, r * 0.16, s * 0.15, 0, 7); c.fill(); }
});
// rótulo que se tacha con una línea roja (p 0..1)
E.tipo('tachon', (c, o, t) => {
  const s = o.size || 44, p = E.clamp(E.kf(o.p, t, 0)); texto(c, o.texto, 0, 0, s, o.col || GRIS, 700, 'center', false, 'middle', 4);
  if (p > 0) { const hw = (o.ancho || 200) / 2; lineaObj(c, 8, ROJO); c.beginPath(); c.moveTo(-hw, 2); c.lineTo(-hw + 2 * hw * p, -2); c.stroke(); }
});

E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.2 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(4, 0), gap: 70, y: 360 } });

const N = [5, 7, 9].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(11, 10) - 0.1;   // resumen en «notado», tras caer la máscara

E.camara([
  [0, [0, -380, 1.04]], [w(0, 6), [-5, -385, 1.06]], [w(1, 0), [0, -380, 1.03]], [w(1, 7), [-10, -390, 1.07]], [w(1, 14), [0, -385, 1.04]],
  [w(2, 0), [0, -380, 1.02]], [w(2, 4), [5, -390, 1.06]], [w(3, 0), [0, -380, 1.03]], [w(3, 6), [10, -385, 1.05]], [w(3, 14), [-5, -390, 1.06]],
  [w(4, 0), [0, -385, 1.04]], [N[0].T, [5, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(6, 0), [10, -385, 1.04]], [w(6, 10), [-10, -385, 1.06]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(8, 0), [-10, -385, 1.04]], [w(8, 5), [10, -385, 1.06]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(10, 0), [-10, -385, 1.04]], [w(10, 8), [10, -385, 1.06]], [w(11, 0), [0, -380, 1.03]], [w(11, 5), [-5, -390, 1.06]],
  [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);
// aplauso: alterna dos poses cada 0,22 s
const aplaudir = (a, b) => { const L = []; for (let x = a; x < b; x += 0.22) L.push([x, Math.round((x - a) / 0.22) % 2 ? 'ofrecer' : 'celebrar']); return L; };

// ---------- gancho ----------
// 0: Te(0) felicitan(1) por(2) un(3) proyecto(4) y(5) piensas(6) que(7) ha(8) sido(9) suerte(10)
// 1: Que(0) el(1) mes(2) que(3) viene(4) se(5) darán(6) cuenta(7) de(8) que(9) no(10) sabes(11) tanto(12) Y(13) llevas(14) años(15) así(16)
// 2: Tiene(0) nombre(1) síndrome(2) del(3) impostor(4)
// 3: Lo(0) describieron(1) dos(2) psicólogas(3) en(4) 1978(5) Estudiaban(6) a(7) mujeres(8) con(9) carreras(10) brillantes(11) que(12) se(13) sentían(14) un(15) fraude(16)
// 4: Tres(0) reglas(1) para(2) quitarle(3) fuerza(4)
E.figura('yo', { t0: 0, t1: N[0].T, sale: 0.25, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'celebrar'], [w(0, 6), 'pensar'], [w(0, 9), 'apartarse'], [w(1, 0), 'manos_cabeza'], [w(1, 13), 'triste'],
    [w(2, 0), 'de_pie'], [w(2, 2), 'ofrecer'], [w(3, 0), 'pensar'], [w(3, 6), 'senalar'], [w(4, 0), 'pensar'], [w(4, 2), 'senalar']],
  sonrisa: [[0, 1.5], [w(0, 6), 0.2], [w(0, 10), -0.8], [w(1, 0), -1.3], [w(2, 0), -0.6], [w(3, 0), 0.2], [w(4, 0), 0.6]] });
// la medalla del proyecto: llega llena y se apaga cuando piensa que ha sido suerte
E.obj('med0', 'medalla', { t0: 0, t1: w(1, 13), sale: 0.3, x: -100, y: -260, r: 70, pop: true,
  llena: [[0, 0.3], [w(0, 1), 0.3], [w(0, 4), 1, 'out']], apagada: [[w(0, 9), 0], [w(0, 10) + 0.3, 1]],
  rot: [[w(0, 9), 0], [w(0, 10) + 0.3, 0.25]], barrido: [w(0, 4)], caja: [-70, -147, 140, 217] });
E.sfx(w(0, 1), 'fill');
E.obj('chMed', 'chispas', { t0: w(0, 4), t1: w(0, 4) + 0.8, x: -100, y: -260, r0: 80, r1: 170, inspeccion: false });
E.golpe(w(0, 4), 0.04);
[{ id: 'g1', x: 190 }, { id: 'g2', x: 300 }, { id: 'g3', x: 410 }].forEach((q, i) => E.figura(q.id, { t0: 0, t1: w(1, 14), sale: 0.3, x: q.x, talla: 300, color: 'gris', dir: -1, cara: i === 1,
  poses: [...aplaudir(0, w(0, 9) + i * 0.1), [w(0, 10), 'de_pie'], [w(1, 6) + i * 0.1, 'senalar']], sonrisa: [[0, 1.2], [w(1, 6), 0]] }));
E.obj('rotSuerte', 'rotulo', { t0: w(0, 10) - 0.1, t1: w(1, 0) + 0.2, sale: 0.2, x: 40, y: -470, texto: 'SUERTE', size: 46, col: GRIS, peso: 700, pop: true, caja: [-100, -26, 200, 52] });
E.obj('boca', 'bocadillo', { t0: w(1, 0) + 0.2, t1: w(1, 13), sale: 0.2, x: -120, y: -480, w: 320, h: 76, texto: 'Se van a dar cuenta.', size: 30, pop: true,
  on: [[w(1, 0) + 0.2, 0], [w(1, 0) + 0.5, 1]], caja: [-160, -38, 320, 102] });
E.temblor(w(1, 7), 10, 0.35);
// «Y llevas años así»: las hojas del calendario se amontonan
E.obj('hojas', 'papeles', { t0: w(1, 13), t1: w(2, 0), sale: 0.15, x: 150, y: -6, n: 12, k: [[w(1, 13), 0], [wf(1, -1) + 0.2, 12, 'lin']], caja: [-95, -200, 190, 205] });
E.obj('rotAnos', 'rotulo', { t0: w(1, 14), t1: w(2, 0), sale: 0.15, x: 150, y: -300, texto: 'AÑOS', size: 44, col: GRIS, peso: 700, pop: true, caja: [-70, -26, 140, 52] });
// «síndrome del impostor»: la máscara
E.obj('rotNombre', 'rotulo', { t0: w(2, 1), t1: w(3, 1), sale: 0.25, x: 110, y: -480, texto: 'SÍNDROME DEL IMPOSTOR', size: 42, col: AM, peso: 700, pop: true, caja: [-300, -24, 600, 48] });
E.obj('masc0', 'mascara', { t0: w(2, 0) + 0.2, t1: w(3, 1), sale: 0.25, x: 150, y: -260, r: 130, pop: true, rot: [[w(2, 2), -0.15], [w(2, 4), 0.1], [w(3, 0), -0.05]], caja: [-130, -85, 260, 285] });
E.obj('chNombre', 'chispas', { t0: w(2, 4), t1: w(2, 4) + 0.8, x: 110, y: -480, r0: 200, r1: 320, inspeccion: false });
E.golpe(w(2, 4), 0.05); E.destello(w(2, 4), 0.1);
// «dos psicólogas en 1978»
[{ id: 'ps1', x: 280 }, { id: 'ps2', x: 400 }].forEach((q, i) => E.figura(q.id, { t0: w(3, 1) + i * 0.15, t1: w(3, 6) + 0.1, sale: 0.25, x: q.x, talla: 330, color: 'claro', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(3, 3) + i * 0.1, 'pensar']], sonrisa: 0.6 }));
E.obj('anio', 'contador', { t0: w(3, 1), t1: w(3, 7), sale: 0.2, x: 0, y: -420, size: 110, miles: false, pop: true,
  v: [[w(3, 2), 0], [w(3, 5) + 0.45, 1978, 'out']], barrido: [w(3, 5) + 0.5], caja: [-150, -60, 300, 120] });
E.obj('chAnio', 'chispas', { t0: w(3, 5) + 0.45, t1: w(3, 5) + 1.25, x: 0, y: -420, r0: 140, r1: 240, inspeccion: false });
E.golpe(w(3, 5) + 0.45, 0.04);
// «mujeres con carreras brillantes que se sentían un fraude»: sus medallas se encienden y luego se apagan
[30, 190, 350].forEach((x, i) => {
  E.figura('mu' + i, { t0: w(3, 7) + i * 0.12, t1: w(4, 0), sale: 0.25, x, talla: 290, color: 'claro', dir: -1, cara: i === 1,
    poses: [[0, 'de_pie'], [w(3, 11) + i * 0.1, 'celebrar'], [w(3, 14) + i * 0.1, 'triste']], sonrisa: [[0, 0.8], [w(3, 14), -1]] });
  E.obj('mm' + i, 'medalla', { t0: w(3, 10) + i * 0.12, t1: w(4, 0), sale: 0.25, x, y: -380, r: 36, pop: true, llena: [[w(3, 10), 0], [w(3, 11) + 0.3, 1, 'out']],
    apagada: [[w(3, 15), 0], [w(3, 16) + 0.3, 1]], caja: [-36, -80, 72, 116] }); });
E.sfx(w(3, 10), 'fill');
E.obj('rotFraude', 'rotulo', { t0: w(3, 15), t1: w(4, 0), sale: 0.2, x: 190, y: -490, texto: 'FRAUDE', size: 44, col: ROJO, peso: 700, pop: true, caja: [-100, -26, 200, 52] });
E.temblor(w(3, 16), 12, 0.4);
// «Tres reglas para quitarle fuerza»
[0, 1, 2].forEach(i => { const a = w(4, 0) + 0.3 + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 70 + i * 120, y: -500, r: 34, n: '!', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(4, -1), 1], [wf(4, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(4, -1), 1], [wf(4, -1) + 0.3, 0.4]], caja: [-34, -34, 68, 68] }); });
E.destello(wf(4, -1), 0.12);

// ---------- 1 · apunta lo que te sale bien ----------
// 5: La(0) primera(1) apunta(2) lo(3) que(4) te(5) sale(6) bien(7)
// 6: Una(0) línea(1) cada(2) viernes(3) Dentro(4) de(5) tres(6) meses(7) cuando(8) dudes(9) tendrás(10) pruebas(11) no(12) impresiones(13)
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'cuaderno' });
E.figura('yo1', { t0: N[0].S - 0.1, t1: fin(1), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(5, 2), 'coger'], [w(5, 6), 'senalar'], [w(6, 0), 'coger'], [w(6, 4), 'senalar'], [w(6, 8), 'pensar'], [w(6, 10), 'celebrar']],
  sonrisa: [[0, 0.4], [w(5, 6), 1], [w(6, 8), 0], [w(6, 10), 1.5]] });
E.obj('cuaderno', 'cuaderno', { t0: N[0].S - 0.1, t1: fin(1), x: 150, y: -230, w: 300, h: 400, n: 6, pop: true, sobrevive: true, refl: true,
  p: [[w(5, 2), 0], [w(5, 7) + 0.2, 1, 'out'], [w(6, 1), 1], [w(6, 3) + 0.2, 2, 'out'], [w(6, 4), 2], [w(6, 7) + 0.3, 6, 'lin']], barrido: [w(6, 11)], caja: [-162, -200, 324, 400] });
E.sfx(w(5, 2), 'fill'); E.sfx(w(6, 4), 'fill');
E.obj('dias1', 'dias', { t0: w(6, 0), t1: w(6, 9), sale: 0.2, x: 150, y: -490, letras: ['L', 'M', 'X', 'J', 'V'], gap: 70, pop: true,
  luz: [[w(6, 0), -1], [w(6, 2), -1], [w(6, 3), 4], [w(6, 4), 4], [w(6, 7), 4]], caja: [-170, -32, 340, 64] });
E.obj('meses', 'contador', { t0: w(6, 4), t1: fin(1), x: 150, y: 70, size: 56, suf: ' MESES', miles: false, pop: true,
  v: [[w(6, 5), 0], [w(6, 7) + 0.3, 3, 'out']], caja: [-140, -34, 280, 68] });
E.obj('rotPruebas', 'rotulo', { t0: w(6, 10), t1: fin(1), x: 150, y: -490, texto: 'PRUEBAS', size: 46, col: AM, peso: 700, pop: true, caja: [-110, -26, 220, 52] });
E.obj('ch1', 'chispas', { t0: w(6, 11), t1: w(6, 11) + 0.8, x: 150, y: -230, r0: 160, r1: 260, inspeccion: false });
E.golpe(w(6, 11), 0.05); E.destello(w(6, 11), 0.1);

// ---------- 2 · cuéntaselo a alguien de confianza ----------
// 7: La(0) segunda(1) cuéntaselo(2) a(3) alguien(4) de(5) confianza(6)
// 8: Casi(0) siempre(1) te(2) contestará(3) que(4) también(5) le(6) pasa(7)
E.numero(2, N[1].T, N[1].S, { desde: 'cuaderno', hacia: 'confi' });
E.figura('yo2', { t0: N[1].S - 0.1, t1: fin(2), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(7, 2), 'ofrecer'], [w(7, 6), 'senalar'], [w(8, 3), 'pensar'], [w(8, 7), 'celebrar']],
  sonrisa: [[0, 0.2], [w(7, 2), 0.6], [w(8, 3), 0.3], [w(8, 7), 1.5]] });
E.figura('amigo', { t0: w(7, 3), t1: fin(2), x: 330, talla: 410, color: 'claro', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(7, 6), 'pensar'], [w(8, 3), 'ofrecer'], [w(8, 6), 'senalar']], sonrisa: [[0, 0.4], [w(8, 3), 1.2]] });
E.obj('confi', 'relleno', { t0: N[1].S - 0.1, t1: fin(2), x: -20, y: -470, w: 320, h: 52, pop: true, rotulo: 'CONFIANZA', sobrevive: true,
  f: [[w(7, 4), 0], [wf(7, -1) + 0.3, 0.95, 'out']], barrido: [w(8, 7)], caja: [-160, -60, 320, 86] });
E.sfx(w(7, 4), 'fill');
E.obj('bocaA', 'bocadillo', { t0: w(8, 3), t1: fin(2) - 0.1, sale: 0.2, x: 300, y: -510, w: 260, h: 70, texto: 'A mí también.', size: 28, pop: true,
  on: [[w(8, 3), 0], [w(8, 3) + 0.3, 1]], caja: [-130, -35, 260, 96] });
E.obj('pulso2', 'pulso', { t0: w(8, 7), t1: w(8, 7) + 0.7, x: 0, y: -220, r0: 60, r1: 200, inspeccion: false });
E.obj('ch2', 'chispas', { t0: w(8, 7), t1: w(8, 7) + 0.8, x: -20, y: -470, r0: 100, r1: 200, inspeccion: false });

// ---------- 3 · acepta los elogios sin rebajarlos ----------
// 9: La(0) tercera(1) acepta(2) los(3) elogios(4) sin(5) rebajarlos(6)
// 10: Di(0) gracias(1) y(2) ya(3) Sin(4) añadir(5) que(6) fue(7) cuestión(8) de(9) suerte(10)
E.numero(3, N[2].T, N[2].S, { desde: 'confi', hacia: 'med3' });
E.figura('yo3', { t0: N[2].S - 0.1, t1: w(11, 0) + 0.1, sale: 0.2, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(9, 2), 'coger'], [w(9, 5), 'levantar'], [w(10, 0), 'ofrecer'], [w(10, 4), 'senalar'], [w(10, 10), 'celebrar']],
  sonrisa: [[0, 0.4], [w(9, 2), 1], [w(10, 0), 1.5], [w(10, 4), 0.8], [w(10, 10), 1.5]] });
E.figura('jefe3', { t0: N[2].S, t1: w(11, 0) + 0.1, sale: 0.2, x: 400, talla: 360, color: 'gris', dir: -1, cara: true,
  poses: [[0, 'de_pie'], [w(9, 2), 'ofrecer'], [w(10, 1), 'celebrar']], sonrisa: 1.2 });
E.obj('med3', 'medalla', { t0: N[2].S - 0.1, t1: w(11, 0) + 0.1, sale: 0.2, x: 60, y: -250, r: 80, pop: true,
  llena: [[w(9, 2), 0], [wf(9, -1) + 0.2, 1, 'lin']], barrido: [w(10, 3)], caja: [-80, -168, 160, 248] });
E.sfx(w(9, 2), 'fill');
E.obj('ch3', 'chispas', { t0: wf(9, -1) + 0.2, t1: wf(9, -1) + 1.0, x: 60, y: -250, r0: 100, r1: 200, inspeccion: false });
E.golpe(wf(9, -1) + 0.2, 0.04);
E.obj('bocaG', 'bocadillo', { t0: w(10, 0), t1: w(10, 4), sale: 0.2, x: -200, y: -500, w: 200, h: 70, texto: 'Gracias.', size: 30, pop: true,
  on: [[w(10, 0), 0], [w(10, 0) + 0.3, 1]], caja: [-100, -35, 200, 96] });
E.obj('tachSuerte', 'tachon', { t0: w(10, 4), t1: w(11, 0) + 0.1, sale: 0.2, x: 60, y: -490, texto: 'FUE SUERTE', size: 42, ancho: 290, pop: true,
  p: [[w(10, 9), 0], [w(10, 10) + 0.3, 1, 'out']], caja: [-150, -24, 300, 48] });
E.temblor(w(10, 10), 10, 0.35);

// ---------- cierre: la máscara cae, resumen y envío ----------
// 11: Si(0) llevas(1) años(2) sintiéndote(3) un(4) fraude(5) y(6) nadie(7) lo(8) ha(9) notado(10) igual(11) es(12) que(13) no(14) lo(15) eres(16)
// 12: Mándaselo(0) a(1) ese(2) amigo(3) que(4) nunca(5) se(6) cree(7) lo(8) que(9) vale(10)
E.figura('yo4', { t0: w(11, 0) + 0.15, t1: TC, sale: 0.2, x: -200, talla: TALLA, cara: true,
  poses: [[0, 'ofrecer'], [w(11, 6), 'celebrar']], sonrisa: [[0, -0.6], [w(11, 6), 1.6]] });
E.obj('masc4', 'mascara', { t0: w(11, 0) + 0.15, t1: TC, sale: 0.2, r: 120, pop: true,
  x: [[0, 120], [w(11, 5), 120], [w(11, 5) + 0.5, 200, 'in']], y: [[0, -280], [w(11, 5), -280], [w(11, 5) + 0.5, -50, 'in']], rot: [[w(11, 5), 0], [w(11, 5) + 0.5, 1.3, 'in']],
  caja: [-120, -80, 240, 260] });
E.obj('rotFraude4', 'rotulo', { t0: w(11, 3), t1: w(11, 6), sale: 0.15, x: 120, y: -470, texto: 'FRAUDE', size: 44, col: ROJO, peso: 700, pop: true, caja: [-100, -26, 200, 52] });
E.sfx(w(11, 5), 'whoosh'); E.temblor(w(11, 5) + 0.5, 10, 0.3);
E.obj('rayosC', 'rayos', { t0: TC, t1: w(12, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(11, 12), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(12, 0), capa: 'pantalla', x: 540, y: 960, items: ['Apunta', 'Cuéntaselo', 'Di gracias'], gap: 270,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [w(11, 16)], caja: [-400, -60, 800, 200] });
E.obj('confC', 'confeti', { t0: wf(11, -1), t1: wf(11, -1) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(wf(11, -1), 0.22); E.golpe(wf(11, -1), 0.04);
E.figura('yoF', { t0: w(12, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(12, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(12, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(12, 10)], vuelo: [[wf(12, -1), 0], [wf(12, -1) + 0.5, 1, 'in']] });
