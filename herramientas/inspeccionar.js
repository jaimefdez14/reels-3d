// Inspector de solapes: node herramientas/inspeccionar.js reels/ID [paso=0.25]
// Recorre el reel y avisa si un objeto pisa el titular, otro objeto, la cabeza de un personaje o se sale de la pantalla.
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const dir = path.resolve(process.argv[2]); const step = +(process.argv[3] || 0.25);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 540, height: 960 } });
  let pageErr = null; p.on('pageerror', e => { pageErr = e.message; console.log('pageerror:', e.message); });
  await p.goto('file://' + path.join(dir, 'composition', 'index.html')); await p.evaluate(() => window.ready); if (pageErr) { console.log('ERROR: la composición falla al cargar, nada que inspeccionar:', pageErr); process.exit(2); }
  const D = await p.evaluate(() => window.DURATION); const issues = []; const seen = new Set();
  // textos del resumen final: dos etiquetas vecinas no pueden tocarse (separación mínima de 16 px) ni salirse de la pantalla
  (await p.evaluate(() => { const c = document.createElement('canvas').getContext('2d'); c.font = '500 30px Inter'; const out = [];
    ITEMS.filter(it => it.tipo === 'resumen').forEach(it => { const g = it.gap || 190, L = it.items || [], ws = L.map(s => c.measureText(s).width);
      ws.forEach((wd, i) => { const cx = it.x + (i - (L.length - 1) / 2) * g;
        if (cx - wd / 2 < 16 || cx + wd / 2 > 1064) out.push(`${it.id}: la etiqueta «${L[i]}» se sale de la pantalla`);
        if (i && (ws[i - 1] + wd) / 2 > g - 16) out.push(`${it.id}: «${L[i - 1]}» y «${L[i]}» se pisan (${Math.round((ws[i - 1] + wd) / 2)} px para un hueco de ${g})`); }); });
    return out; })).forEach(m => issues.push(m));
  // rótulos: la caja declarada tiene que cubrir el texto de verdad; si no, el cruce de rectángulos no ve cuándo dos textos se tocan
  // (L64, 23-12: «YA LO HACES» y «NUEVO» se juntaban con las dos cajas en verde)
  (await p.evaluate(() => { const c = document.createElement('canvas').getContext('2d'); const out = [];
    ITEMS.filter(it => it.tipo === 'rotulo' && typeof it.texto === 'string' && it.caja).forEach(it => {
      c.font = `${it.peso || 600} ${it.size || 26}px ${typeof FONT !== 'undefined' ? FONT : 'Inter'}`; c.letterSpacing = (it.track ?? 4) + 'px';
      const wd = c.measureText(it.texto).width, cw = it.caja[2] * (it.s && typeof it.s === 'number' ? it.s : 1);
      if (wd > cw + 6) out.push(`${it.id}: la caja (${Math.round(cw)} px) es más estrecha que su texto «${it.texto}» (${Math.round(wd)} px); ensánchala`); });
    return out; })).forEach(m => issues.push(m));
  // rótulos sobre el cuerpo de un personaje (L109, 25-12: «NADIE LA CRITICA» cruzaba las piernas de dos compañeros con todo en verde)
  const rotulos = new Set(await p.evaluate(() => ITEMS.filter(it => it.tipo === 'rotulo' || it.tipo === 'contador').map(it => it.id)));
  const ov = (a, c, pad = 0) => !(a.x + a.w + pad < c.x || c.x + c.w + pad < a.x || a.y + a.h + pad < c.y || c.y + c.h + pad < a.y);
  for (let t = 0; t < D; t += step) {
    const f = await p.evaluate((t) => window.inspect(t), +t.toFixed(2));
    const add = (k, msg) => { if (!seen.has(k)) { seen.add(k); issues.push(`${t.toFixed(2)}s  ${msg}`); } };
    for (const q of f.props) {
      const r = q.rect;
      if (r.x < 0 || r.y < 0 || r.x + r.w > 1080 || r.y + r.h > 1920) add('off' + q.id, `${q.id}: se sale de la pantalla (${Math.round(r.x)},${Math.round(r.y)} ${Math.round(r.w)}x${Math.round(r.h)})`);
      if (f.caption && ov(r, f.caption)) add('cap' + q.id, `${q.id}: pisa el titular`);
      if (q.ring) continue; // el anillo rodea a propósito al personaje; solo se comprueba que quepa y no pise el titular
      for (const o of f.props) if (o !== q && !o.ring && o.id < q.id && ov(r, o.rect)) add('pp' + q.id + o.id, `${q.id} pisa a ${o.id}`);
      if (rotulos.has(q.id)) for (const b of (f.bodies || [])) { const k = b.rect || b, c = { x: k.x + k.w * 0.2, y: k.y + 6, w: k.w * 0.6, h: k.h - 12 }; if (ov(r, c)) add('rb' + q.id + b.id, `${q.id}: el texto pisa el cuerpo de ${b.id}`); }
      for (const h of f.heads) if (ov(r, h)) add('hd' + q.id + h.id, `${q.id}: pisa la cabeza de ${h.id}`);
    }
    for (const h of f.heads) if (f.caption && ov(h, f.caption)) add('hc' + h.id, `la cabeza de ${h.id} entra en el titular`);
    // regla 9 (Jaime, 04-11): ningún personaje principal se corta, en ningún plano ni durante un latigazo
    for (const b of (f.bodies || [])) { const r = b.rect || b; if (r.x < 0 || r.x + r.w > 1080 || r.y + r.h > 1800) add('cut' + b.id, `${b.id}: el cuerpo se sale del encuadre (${Math.round(r.x)},${Math.round(r.y)} ${Math.round(r.w)}x${Math.round(r.h)})`); if (r.y < 0) add('cutH' + b.id, `${b.id}: la cabeza se sale por arriba`); }
    const capMax = f.capMax || 520; // estilo B: el subtítulo va a media pantalla, encima del personaje (motor2d)
    if (f.caption && f.caption.y + f.caption.h > capMax) add('capH', `titular demasiado bajo: llega hasta ${Math.round(f.caption.y + f.caption.h)} px (máximo ${capMax})`);
  }
  await b.close();
  if (issues.length) { console.log('AVISOS:'); issues.forEach(i => console.log(' ', i)); process.exitCode = 1; } else console.log('ok: sin solapes en', D.toFixed(1), 's');
})();
