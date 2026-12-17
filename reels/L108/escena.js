// L108 · El sesgo del statu quo (estilo B; reglas 15, 20, 21, 24), escena hecha a mano el 17-12-2026.
// Idea visual: «5 AÑOS» rueda y «NO TE GUSTA»; el móvil acumula ofertas sin abrir. «ESTÁS BIEN» se tacha y la barra de
// PEREZA se llena; la puerta de salida se entreabre y se cierra. «SESGO DEL STATU QUO», 1988 y dos barras: lo que ya tienes
// se llena más que lo nuevo. Punto 1: la oferta de mañana, el SÍ tachado y la barra de INERCIA. Punto 2: doce meses que
// pasan sin marcarse y «CURRÍCULUM: SIN CAMBIOS». Punto 3: dos entrevistadores, «ENTREVISTAS: 2» y la barra de «PARA
// NEGOCIAR» que se llena. Cierre: resumen y envío.
// Regla 20: «Mejor lo malo conocido.» va en bocadillo del muñeco durante el gancho; la voz solo narra.
// Dato: Samuelson y Zeckhauser, «Status quo bias in decision making», 1988.
const w = E.w, wf = E.wf;
const D = TIMING.duration;
const AM = '#e6ce46', GRIS = '#9a9c9b', ROJO = '#e4574f', CLARO = '#c9ccca';
const YX = -370, TALLA = 430;
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

// ---------- objetos propios ----------
// aspa roja que se dibuja (p 0..1)
E.tipo('cruz', (c, o, t) => {
  const r = o.r || 90, p = cl(E.kf(o.p, t, 0)); lineaObj(c, 12, ROJO);
  const a = cl(p * 2), b = cl(p * 2 - 1);
  c.beginPath(); c.moveTo(-r, -r); c.lineTo(-r + 2 * r * a, -r + 2 * r * a); c.stroke();
  if (b > 0) { c.beginPath(); c.moveTo(r, -r); c.lineTo(r - 2 * r * b, -r + 2 * r * b); c.stroke(); }
});
// raya roja que tacha un texto (p 0..1)
E.tipo('tachon', (c, o, t) => {
  const W = o.w || 200, p = cl(E.kf(o.p, t, 0)); if (p <= 0) return; lineaObj(c, 9, ROJO);
  c.beginPath(); c.moveTo(-W / 2, 4); c.lineTo(-W / 2 + W * p, -4); c.stroke();
});
// hoja de currículum con líneas
E.tipo('cv', (c, o, t) => {
  const W = o.w || 180, H = o.h || 230;
  c.fillStyle = '#e9ebea'; c.beginPath(); c.roundRect(-W / 2, -H / 2, W, H, 10); c.fill();
  c.fillStyle = '#7d8a83'; c.beginPath(); c.arc(-W / 2 + 40, -H / 2 + 42, 22, 0, 7); c.fill();
  lineaObj(c, 6, '#7d8a83');
  c.beginPath(); c.moveTo(-W / 2 + 74, -H / 2 + 34); c.lineTo(W / 2 - 22, -H / 2 + 34); c.moveTo(-W / 2 + 74, -H / 2 + 52); c.lineTo(W / 2 - 50, -H / 2 + 52); c.stroke();
  for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(-W / 2 + 22, -H / 2 + 96 + i * 26); c.lineTo(W / 2 - 22 - (i % 2) * 40, -H / 2 + 96 + i * 26); c.stroke(); }
});

E.config({ fondo: 'negro', sub: 'dos', cursiva: true, subY: 690, polvo: true, gancho: { lineas: [0], escala: 1.2 },
  progreso: { n: 3, estilo: 'puntos', aparece: w(3, 0), gap: 70, y: 360 } });

const N = [4, 6, 8].map(li => ({ T: w(li, 0) - 0.05, S: w(li, 2) - 0.12 }));
const fin = k => N[k].T + 0.45;
const TC = w(10, 0) - 0.1;

E.camara([
  [0, [0, -380, 1.04]], [w(0, 7), [10, -390, 1.07]], [w(0, 14), [-5, -385, 1.05]], [w(1, 0), [0, -380, 1.03]], [w(1, 5), [5, -390, 1.06]],
  [w(2, 0), [0, -380, 1.03]], [w(2, 8), [-5, -390, 1.06]], [w(2, 16), [5, -385, 1.05]], [w(3, 0), [0, -385, 1.04]],
  [N[0].T, [5, -390, 1.06]],
  [N[0].S - 0.05, [0, -380, 1], 'lin'], [w(5, 0), [10, -385, 1.04]], [w(5, 8), [-10, -385, 1.06]], [N[1].T, [0, -390, 1.06]],
  [N[1].S - 0.05, [0, -380, 1], 'lin'], [w(7, 0), [-10, -385, 1.04]], [w(7, 9), [10, -390, 1.07]], [N[2].T, [0, -390, 1.05]],
  [N[2].S - 0.05, [0, -380, 1], 'lin'], [w(9, 0), [-10, -385, 1.04]], [w(9, 9), [10, -390, 1.07]], [TC - 0.1, [0, -385, 1.04]], [TC, [0, -390, 1.05]],
]);

// ---------- gancho ----------
// 0: Llevas(0) cinco(1) años(2) en(3) un(4) trabajo(5) que(6) no(7) te(8) gusta(9) Y(10) este(11) año(12) tampoco(13) vas(14) a(15) mirar(16) ofertas(17)
// 1: No(0) es(1) que(2) estés(3) bien(4) Es(5) que(6) cambiar(7) da(8) pereza(9)
// 2: Se(0) llama(1) sesgo(2) del(3) statu(4) quo(5) Dos(6) economistas(7) lo(8) midieron(9) en(10) 1988(11) lo(12) que(13) ya(14) tienes(15) te(16) parece(17) mejor(18) solo(19) porque(20) es(21) lo(22) que(23) tienes(24)
// 3: Tres(0) preguntas(1) para(2) hacerte(3) una(4) vez(5) al(6) año(7)
E.figura('yo', { t0: 0, t1: N[0].T, sale: 0.25, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(0, 7), 'encoger'], [w(0, 10), 'ofrecer'], [w(1, 0), 'pensar'], [w(1, 7), 'senalar'], [w(1, 8), 'apartarse'],
    [w(2, 0), 'senalar'], [w(2, 12), 'coger'], [w(3, 0), 'senalar']],
  sonrisa: [[0, 0], [w(0, 7), -0.8], [w(0, 10), 0.6], [w(1, 0), 0], [w(1, 8), -0.8], [w(2, 0), 0.4], [w(3, 0), 0.8]] });
E.obj('boca', 'bocadillo', { t0: w(0, 10), t1: w(1, 0), sale: 0.2, x: -150, y: -480, w: 300, h: 70, texto: 'Mejor lo malo conocido.', size: 26, pop: true,
  on: [[w(0, 10), 0], [w(0, 10) + 0.3, 1]], caja: [-150, -35, 300, 96] });
E.obj('anios0', 'contador', { t0: w(0, 1), t1: w(0, 13), sale: 0.2, x: 200, y: -450, size: 70, suf: ' AÑOS', miles: false, pop: true, v: [[w(0, 1), 0], [w(0, 2) + 0.4, 5, 'out']], caja: [-150, -40, 300, 80] });
E.sfx(w(0, 1), 'fill');
E.obj('gusta0', 'rotulo', { t0: w(0, 7), t1: w(0, 13), sale: 0.2, x: 150, y: -360, texto: 'NO TE GUSTA', size: 34, col: ROJO, peso: 700, pop: true, caja: [-130, -20, 260, 40] });
E.temblor(w(0, 9), 6, 0.25);
E.obj('movil0', 'telefono', { t0: w(0, 13), t1: w(1, 0), sale: 0.2, x: 150, y: -250, w: 150, h: 260, pop: true, avisos: [[w(0, 14), 0], [w(0, 17) + 0.3, 12, 'lin']],
  vibra: [[w(0, 14), 0], [w(0, 14) + 0.1, 1], [w(0, 17) + 0.3, 1], [w(0, 17) + 0.5, 0]], caja: [-75, -130, 150, 260] });
E.obj('sinabrir0', 'rotulo', { t0: w(0, 16), t1: w(1, 0), sale: 0.2, x: 230, y: -450, texto: 'OFERTAS SIN ABRIR', size: 30, col: CLARO, peso: 700, pop: true, caja: [-160, -18, 320, 36] });
E.sfx(w(0, 14), 'fill');
// «No es que estés bien. Es que cambiar da pereza.»
E.obj('bien1', 'rotulo', { t0: w(1, 0), t1: w(2, 0), sale: 0.2, x: 150, y: -460, texto: 'ESTÁS BIEN', size: 42, col: CLARO, peso: 700, pop: true, caja: [-140, -24, 280, 48] });
E.obj('tach1', 'tachon', { t0: w(1, 3), t1: w(2, 0), sale: 0.2, x: 150, y: -460, w: 270, p: [[w(1, 3), 0], [w(1, 4) + 0.2, 1, 'out']], inspeccion: false });
E.golpe(w(1, 4), 0.04);
E.obj('puerta1', 'puerta', { t0: w(1, 5), t1: w(2, 0), sale: 0.2, x: 60, y: 0, w: 150, h: 300, pop: true, p: [[w(1, 6), 0], [w(1, 7) + 0.3, 0.8, 'out'], [w(1, 9), 0.8], [w(1, 9) + 0.15, 0, 'in']], caja: [-75, -300, 150, 300] });
E.obj('rPer1', 'rotulo', { t0: w(1, 8), t1: w(2, 0), sale: 0.2, x: 280, y: -330, texto: 'PEREZA', size: 30, col: ROJO, peso: 700, pop: true, caja: [-70, -18, 140, 36] });
E.obj('bPer1', 'barra', { t0: w(1, 8), t1: w(2, 0), sale: 0.2, x: 280, y: -270, w: 180, h: 44, pop: true, f: [[w(1, 8), 0], [w(1, 9) + 0.4, 1, 'out']], caja: [-90, -22, 180, 44] });
E.sfx(w(1, 8), 'fill'); E.temblor(w(1, 9) + 0.15, 8, 0.3);
// «sesgo del statu quo… 1988… lo que ya tienes te parece mejor»
E.obj('sesgo2', 'rotulo', { t0: w(2, 2), t1: w(3, 0), sale: 0.2, x: 140, y: -460, texto: 'SESGO DEL STATU QUO', size: 38, col: AM, peso: 700, pop: true, caja: [-240, -23, 480, 46] });
E.obj('ch2', 'chispas', { t0: w(2, 5), t1: w(2, 5) + 0.8, x: 140, y: -460, r0: 220, r1: 320, inspeccion: false });
E.golpe(w(2, 5), 0.05); E.destello(w(2, 5), 0.1);
E.obj('anio2', 'contador', { t0: w(2, 7), t1: w(2, 12), sale: 0.2, x: 140, y: -330, size: 80, miles: false, pop: true, v: [[w(2, 7), 2026], [w(2, 11) + 0.4, 1988, 'out']], caja: [-120, -44, 240, 88] });
E.obj('rTie2', 'rotulo', { t0: w(2, 12), t1: w(3, 0), sale: 0.2, x: 140, y: -370, texto: 'LO QUE YA TIENES', size: 26, col: AM, peso: 700, pop: true, caja: [-120, -16, 240, 32] });
E.obj('bTie2', 'barra', { t0: w(2, 12), t1: w(3, 0), sale: 0.2, x: 140, y: -320, w: 380, h: 44, pop: true, f: [[w(2, 14), 0], [w(2, 18) + 0.4, 0.9, 'out']], caja: [-190, -22, 380, 44] });
E.obj('rNue2', 'rotulo', { t0: w(2, 12), t1: w(3, 0), sale: 0.2, x: 140, y: -240, texto: 'LO NUEVO', size: 26, col: CLARO, peso: 700, pop: true, caja: [-70, -16, 140, 32] });
E.obj('bNue2', 'barra', { t0: w(2, 12), t1: w(3, 0), sale: 0.2, x: 140, y: -190, w: 380, h: 44, pop: true, f: [[w(2, 14), 0], [w(2, 18) + 0.4, 0.45, 'out']], caja: [-190, -22, 380, 44] });
E.sfx(w(2, 14), 'fill'); E.destello(w(2, 24), 0.08);
// «Tres preguntas»
[0, 1, 2].forEach(i => { const a = w(3, 0) + 0.3 + i * 0.13;
  E.obj('q' + (i + 1), 'moneda', { t0: a, t1: i === 0 ? fin(0) : N[0].T - 0.05, sale: 0.2, sobrevive: i === 0, x: 30 + i * 120, y: -440, r: 40, n: '€', pop: true, sfx: i === 0,
    s: i === 0 ? [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 1.3, 'back']] : 1, luz: i === 0 ? 1 : [[0, 1], [wf(3, -1), 1], [wf(3, -1) + 0.3, 0.4]], caja: [-40, -40, 80, 80] }); });
E.destello(wf(3, -1), 0.12);

// ---------- 1 · ¿volvería a elegir este trabajo hoy? ----------
// 4: La(0) primera(1) volvería(2) a(3) elegir(4) este(5) trabajo(6) hoy(7)
// 5: Si(0) te(1) lo(2) ofrecieran(3) mañana(4) dirías(5) que(6) sí(7) Si(8) la(9) respuesta(10) es(11) no(12) te(13) quedas(14) por(15) inercia(16)
E.numero(1, N[0].T, N[0].S, { desde: 'q1', hacia: 'preg1' });
E.figura('yo1', { t0: N[0].S - 0.1, t1: fin(1), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(4, 2), 'pensar'], [w(5, 0), 'senalar'], [w(5, 8), 'encoger'], [w(5, 14), 'triste']],
  sonrisa: [[0, 0.4], [w(4, 2), 0], [w(5, 0), 0.6], [w(5, 8), -0.4], [w(5, 14), -1]] });
E.obj('preg1', 'rotulo', { t0: N[0].S - 0.1, t1: fin(1), x: 140, y: -460, texto: '¿LO ELEGIRÍAS HOY?', size: 38, col: AM, peso: 700, pop: true, sobrevive: true, caja: [-230, -23, 460, 46] });
E.obj('ofer1', 'rotulo', { t0: w(5, 0) + 0.1, t1: fin(1), sale: 0.2, x: 140, y: -380, texto: 'OFERTA PARA MAÑANA', size: 28, col: CLARO, peso: 700, pop: true, caja: [-170, -17, 340, 34] });
E.obj('si1', 'rotulo', { t0: w(5, 5), t1: fin(1), sale: 0.2, x: 40, y: -290, texto: 'SÍ', size: 60, col: CLARO, peso: 700, pop: true, caja: [-50, -34, 100, 68] });
E.obj('no1', 'rotulo', { t0: w(5, 5), t1: fin(1), sale: 0.2, x: 250, y: -290, texto: 'NO', size: 60, col: ROJO, peso: 700, pop: true, caja: [-55, -34, 110, 68] });
E.obj('cruz1', 'cruz', { t0: w(5, 11), t1: fin(1), sale: 0.2, x: 40, y: -290, r: 50, p: [[w(5, 11), 0], [w(5, 12) + 0.3, 1, 'out']], inspeccion: false });
E.sfx(w(5, 5), 'fill'); E.golpe(w(5, 12), 0.04);
E.obj('rIne1', 'rotulo', { t0: w(5, 14), t1: fin(1), sale: 0.2, x: 140, y: -200, texto: 'INERCIA', size: 30, col: ROJO, peso: 700, pop: true, caja: [-80, -18, 160, 36] });
E.obj('bIne1', 'barra', { t0: w(5, 14), t1: fin(1), sale: 0.2, x: 140, y: -140, w: 380, h: 44, pop: true, f: [[w(5, 14), 0], [w(5, 16) + 0.4, 1, 'out']], caja: [-190, -22, 380, 44] });
E.sfx(w(5, 14), 'fill');

// ---------- 2 · ¿qué he aprendido este año? ----------
// 6: La(0) segunda(1) qué(2) he(3) aprendido(4) este(5) año(6)
// 7: Si(0) tu(1) currículum(2) no(3) ha(4) cambiado(5) en(6) doce(7) meses(8) tú(9) tampoco(10)
E.numero(2, N[1].T, N[1].S, { desde: 'preg1', hacia: 'preg2' });
E.figura('yo2', { t0: N[1].S - 0.1, t1: fin(2), x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(6, 2), 'pensar'], [w(7, 0), 'senalar'], [w(7, 9), 'triste']],
  sonrisa: [[0, 0.4], [w(6, 2), 0], [w(7, 0), 0.2], [w(7, 9), -1.2]] });
E.obj('preg2', 'rotulo', { t0: N[1].S - 0.1, t1: fin(2), x: 140, y: -460, texto: '¿QUÉ HE APRENDIDO?', size: 38, col: AM, peso: 700, pop: true, sobrevive: true, caja: [-230, -23, 460, 46] });
E.obj('cv2', 'cv', { t0: w(7, 1), t1: fin(2), sale: 0.2, x: 40, y: -280, w: 170, h: 220, pop: true, caja: [-85, -110, 170, 220] });
E.obj('igual2', 'rotulo', { t0: w(7, 3), t1: fin(2), sale: 0.2, x: 300, y: -300, texto: 'SIN', size: 30, col: ROJO, peso: 700, pop: true, caja: [-40, -18, 80, 36] });
E.obj('igual2b', 'rotulo', { t0: w(7, 3), t1: fin(2), sale: 0.2, x: 300, y: -255, texto: 'CAMBIOS', size: 30, col: ROJO, peso: 700, pop: true, caja: [-80, -18, 160, 36] });
E.sfx(w(7, 1), 'whoosh');
E.obj('meses2', 'bloques', { t0: w(7, 6), t1: fin(2), sale: 0.2, x: 120, y: -110, n: 12, w: 460, h: 60, parte: [[w(7, 6), 0], [w(7, 6) + 0.3, 1, 'out']], hechos: 0, pop: true, caja: [-230, -40, 460, 80] });
E.obj('cMes2', 'contador', { t0: w(7, 6), t1: fin(2), sale: 0.2, x: 120, y: -30, size: 34, suf: ' MESES', miles: false, pop: true, v: [[w(7, 6), 0], [w(7, 8) + 0.3, 12, 'lin']], caja: [-110, -20, 220, 40] });
E.sfx(w(7, 6), 'fill'); E.temblor(w(7, 10), 6, 0.25);

// ---------- 3 · ¿cuánto me pagarían fuera? ----------
// 8: La(0) tercera(1) cuánto(2) me(3) pagarían(4) fuera(5)
// 9: Haz(0) dos(1) entrevistas(2) al(3) año(4) aunque(5) no(6) pienses(7) irte(8) Con(9) lo(10) que(11) te(12) ofrezcan(13) fuera(14) hablas(15) con(16) tu(17) jefe(18) de(19) otra(20) manera(21)
E.numero(3, N[2].T, N[2].S, { desde: 'preg2', hacia: 'preg3' });
E.figura('yo3', { t0: N[2].S - 0.1, t1: TC, sale: 0.2, x: YX, talla: TALLA, cara: true,
  poses: [[0, 'de_pie'], [w(8, 2), 'pensar'], [w(9, 0), 'senalar'], [w(9, 5), 'encoger'], [w(9, 9), 'ofrecer'], [w(9, 15), 'celebrar']],
  sonrisa: [[0, 0.4], [w(8, 2), 0], [w(9, 0), 0.8], [w(9, 9), 0.8], [w(9, 15), 1.5]] });
E.obj('preg3', 'rotulo', { t0: N[2].S - 0.1, t1: TC, x: 140, y: -460, texto: '¿CUÁNTO ME PAGARÍAN FUERA?', size: 32, col: AM, peso: 700, pop: true, sobrevive: true, caja: [-260, -20, 520, 40] });
const GX = [60, 250];
GX.forEach((x, i) => E.figura('e' + i, { t0: w(9, 0) + i * 0.15, t1: w(9, 9), sale: 0.2, x, talla: 260, dir: -1, color: 'gris', cara: true,
  poses: [[0, 'de_pie'], [w(9, 2) + i * 0.1, 'ofrecer']], sonrisa: [[0, 0.6]] }));
E.obj('ent3', 'contador', { t0: w(9, 0), t1: w(9, 9), sale: 0.2, x: 150, y: -380, size: 44, pre: 'ENTREVISTAS: ', miles: false, pop: true, v: [[w(9, 0) + 0.2, 0], [w(9, 2) + 0.3, 2, 'lin']], caja: [-200, -26, 400, 52] });
E.sfx(w(9, 1), 'fill');
E.figura('jefe3', { t0: w(9, 10), t1: TC, sale: 0.2, x: 250, talla: 300, dir: -1, color: 'gris', cara: true,
  poses: [[0, 'de_pie'], [w(9, 16), 'pensar'], [w(9, 19), 'encoger']], sonrisa: [[0, 0], [w(9, 20), 0.6]] });
E.obj('rNeg3', 'rotulo', { t0: w(9, 9), t1: TC, sale: 0.2, x: 140, y: -400, texto: 'PARA NEGOCIAR', size: 28, col: AM, peso: 700, pop: true, caja: [-110, -17, 220, 34] });
E.obj('bNeg3', 'barra', { t0: w(9, 9), t1: TC, sale: 0.2, x: 140, y: -345 - 0, w: 380, h: 40, pop: true, f: [[w(9, 10), 0.2], [w(9, 15) + 0.4, 1, 'out']], caja: [-190, -20, 380, 40], z: 1 });
E.sfx(w(9, 10), 'fill'); E.golpe(w(9, 15) + 0.4, 0.04);

// ---------- cierre: resumen y envío ----------
// 10: Quedarte(0) también(1) es(2) una(3) decisión(4) Que(5) sea(6) tuya(7) no(8) de(9) la(10) pereza(11)
// 11: Mándaselo(0) a(1) ese(2) amigo(3) que(4) lleva(5) años(6) diciendo(7) que(8) se(9) va(10) a(11) ir(12)
E.obj('rayosC', 'rayos', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, r: 520, z: -2, p: [[TC, 0], [w(10, 4), 1, 'out']], inspeccion: false, sinDim: true });
E.obj('resumen', 'resumen', { t0: TC, t1: w(11, 0), capa: 'pantalla', x: 540, y: 960, items: ['¿Hoy, otra vez?', '¿Qué aprendí?', '¿Cuánto fuera?'], gap: 280,
  p: [[TC, 0], [TC + 0.8, 3, 'lin']], barrido: [wf(10, -1)], caja: [-410, -60, 820, 200] });
E.obj('confC', 'confeti', { t0: w(10, 5), t1: w(10, 5) + 1.9, capa: 'pantalla', x: 540, y: 900, dur: 1.8, n: 50, inspeccion: false });
E.destello(w(10, 5), 0.22); E.golpe(w(10, 5), 0.04);
E.figura('yoF', { t0: w(11, 0), t1: D + 1, x: -110, cara: true, poses: [[0, 'de_pie'], [w(11, 1), 'senalar']] });
E.obj('enviar', 'enviar', { t0: w(11, 1), t1: D + 1, x: 120, y: -360, r: 64, pop: true, barrido: [w(11, 12)], vuelo: [[wf(11, -1), 0], [wf(11, -1) + 0.5, 1, 'in']] });
