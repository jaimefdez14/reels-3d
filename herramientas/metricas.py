"""Estadísticas de @fase.zer0 para el panel (docs/metricas.json). Solo librería estándar.

python3 herramientas/metricas.py            # lee la API de Meta (META_PAGE_TOKEN_3D) y actualiza docs/metricas.json
python3 herramientas/metricas.py --semilla  # sin API: crea docs/metricas.json con la tabla de docs/METRICAS-2026-11-24.md
python3 herramientas/metricas.py --eleven   # créditos de ElevenLabs (ELEVENLABS_API_KEY) → docs/eleven.json

Por reel publicado (publicados.jsonl → media_id): vistas, alcance, me gusta, comentarios, guardados, compartidos,
interacciones, tiempo medio visto y tiempo total. Por cuenta: seguidores y, si la API los da, seguidores nuevos por día.
Cada ejecución añade un punto a la serie de cada reel (para ver la curva: cuánto lleva a las 24 h, a los 3 días…).
Token: el de esta marca (regla 28: nunca el de crecimiento.ai). Lo lanza .github/workflows/metricas.yml cada día.
"""
import datetime as dt, json, os, re, subprocess, sys, urllib.error, urllib.parse, urllib.request
from zoneinfo import ZoneInfo

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'docs', 'metricas.json')
GRAPH = 'https://graph.facebook.com/v21.0'
TZ = ZoneInfo('Europe/Madrid')
METRICAS = ['views', 'reach', 'likes', 'comments', 'saved', 'shares', 'total_interactions',
            'ig_reels_avg_watch_time', 'ig_reels_video_view_total_time']
NOMBRE = {'views': 'vistas', 'reach': 'alcance', 'likes': 'me_gusta', 'comments': 'comentarios', 'saved': 'guardados',
          'shares': 'compartidos', 'total_interactions': 'interacciones', 'ig_reels_avg_watch_time': 'visto_medio_s',
          'ig_reels_video_view_total_time': 'visto_total_h', 'plays': 'vistas'}


def ahora(): return dt.datetime.now(TZ).isoformat(timespec='minutes')


def ramas():
    """Ramas remotas: otra sesión puede publicar y anotarlo en su rama antes de fusionarla con main."""
    try: out = subprocess.run(['git', '-C', ROOT, 'for-each-ref', '--format=%(refname)', 'refs/remotes/origin'], capture_output=True, text=True).stdout
    except Exception: return []
    return [r for r in out.split() if not r.endswith('/HEAD')]


def leer_git(ruta):
    """El archivo de esta copia y, si no está, el de la primera rama remota que lo tenga."""
    p = os.path.join(ROOT, ruta)
    if os.path.exists(p): return open(p).read()
    for ref in ramas():
        r = subprocess.run(['git', '-C', ROOT, 'show', f'{ref}:{ruta}'], capture_output=True, text=True)
        if r.returncode == 0: return r.stdout
    return None


def publicados():
    """publicados.jsonl de esta copia y de todas las ramas remotas, por reel."""
    textos = [open(os.path.join(ROOT, 'publicados.jsonl')).read()] if os.path.exists(os.path.join(ROOT, 'publicados.jsonl')) else []
    for ref in ramas():
        r = subprocess.run(['git', '-C', ROOT, 'show', f'{ref}:publicados.jsonl'], capture_output=True, text=True)
        if r.returncode == 0: textos.append(r.stdout)
    out = {}
    for t in textos:
        for l in t.splitlines():
            if l.strip():
                p = json.loads(l)
                if p.get('cuenta') == 'fase.zer0' and p['reel'] not in out: out[p['reel']] = p
    return out


def _json(ruta):
    try: return json.loads(leer_git(ruta) or 'null') or {}
    except Exception: return {}


def duracion(r): return _json(f'reels/{r}/timing.json').get('duration')


def titulo(r): return _json(f'reels/{r}/reel.json').get('titulo', '')


def todos_los_medios(ig, token):
    """Todos los reels de la cuenta, publicados por la cadena, por otra sesión o a mano."""
    url = f"{GRAPH}/{ig}/media?" + urllib.parse.urlencode({'fields': 'id,timestamp,permalink,caption,media_product_type', 'limit': 100, 'access_token': token})
    out = []
    while url:
        d = json.load(urllib.request.urlopen(url, timeout=60)); out += d.get('data', []); url = d.get('paging', {}).get('next')
    return out


def base():
    if os.path.exists(OUT): return json.load(open(OUT))
    return {'cuenta': {'username': 'fase.zer0', 'seguidores': None, 'serie_seguidores': []}, 'reels': {}}


def ficha(d, r, p):
    x = d['reels'].setdefault(r, {})
    x.update({'id': r, 'titulo': titulo(r) or x.get('titulo', ''), 'permalink': p.get('permalink'), 'media_id': p.get('media_id'),
              'fecha': p.get('fecha'), 'texto': p.get('texto', ''), 'duracion': duracion(r) or x.get('duracion')})
    x.setdefault('serie', [])
    return x


def guardar(d, fuente):
    d['generado'] = ahora(); d['fuente'] = fuente
    json.dump(d, open(OUT, 'w'), ensure_ascii=False, indent=1)
    print(f"docs/metricas.json: {len(d['reels'])} reels ({fuente})")


def semilla():
    """Tabla de docs/METRICAS-2026-11-24.md → datos de partida (la API los sustituye en cuanto corre el workflow)."""
    d = base(); pub = publicados()
    for l in open(os.path.join(ROOT, 'docs', 'METRICAS-2026-11-24.md')):
        m = re.match(r'\|\s*\**(L\d+)\**\s*\|\s*[\d:]+\s*\|\s*(\d+)\s*\|\s*\**(\d+)\**\s*\|\s*(\d+) %\s*\|\s*\**(\d+)\**\s*\|\s*(\d+)\s*\|', l)
        if not m or m[1] not in pub: continue
        r, dur, vis, ret, gua, com = m[1], int(m[2]), int(m[3]), int(m[4]), int(m[5]), int(m[6])
        x = ficha(d, r, pub[r]); x['duracion'] = x.get('duracion') or dur
        x['m'] = {'vistas': vis, 'alcance': None, 'guardados': gua, 'compartidos': com, 'visto_medio_s': round(ret / 100 * dur, 1)}
        x['medido'] = '2026-11-24T12:00+01:00'
        if not x['serie']: x['serie'].append({'t': x['medido'], **x['m']})
    guardar(d, 'semilla: docs/METRICAS-2026-11-24.md')


def api(ruta, datos, token):
    q = urllib.parse.urlencode(dict(datos, access_token=token))
    try:
        return json.load(urllib.request.urlopen(f'{GRAPH}/{ruta}?{q}', timeout=60))
    except urllib.error.HTTPError as e:
        raise RuntimeError(f'Meta {e.code}: {e.read().decode(errors="replace")[:300]}')


def insights(mid, token):
    """Pide todas las métricas juntas; si Meta rechaza alguna, las pide de una en una y se queda con las que haya."""
    def leer(ms):
        out = {}
        for it in api(f'{mid}/insights', {'metric': ','.join(ms)}, token).get('data', []):
            v = (it.get('values') or [{}])[0].get('value', it.get('total_value', {}).get('value'))
            out[it['name']] = v
        return out
    try: crudo = leer(METRICAS)
    except RuntimeError:
        crudo = {}
        for m in METRICAS + ['plays']:
            try: crudo.update(leer([m]))
            except RuntimeError: pass
    m = {}
    for k, v in crudo.items():
        if v is None: continue
        if k == 'ig_reels_avg_watch_time': v = round(v / 1000, 1)
        if k == 'ig_reels_video_view_total_time': v = round(v / 3.6e6, 1)
        if NOMBRE[k] not in m: m[NOMBRE[k]] = v
    return m


def medir():
    token = os.environ.get('META_PAGE_TOKEN_3D')
    if not token: sys.exit('falta META_PAGE_TOKEN_3D (secreto de esta marca)')
    d = base(); pub = publicados(); t = ahora()
    yo = api('me', {'fields': 'name,instagram_business_account{id,username,followers_count,media_count}'}, token)
    ig = yo['instagram_business_account']
    if ig.get('username') != 'fase.zer0': sys.exit(f"el token es de {ig.get('username')}, no de fase.zer0 (regla 28)")
    c = d['cuenta']; c.update({'username': ig['username'], 'seguidores': ig.get('followers_count'), 'publicaciones': ig.get('media_count')})
    hoy = t[:10]
    c['serie_seguidores'] = [s for s in c.get('serie_seguidores', []) if s['d'] != hoy] + [{'d': hoy, 'n': ig.get('followers_count')}]
    try:  # seguidores nuevos por día (últimos 30 días; Meta no da más atrás)
        fc = api(f"{ig['id']}/insights", {'metric': 'follower_count', 'period': 'day'}, token).get('data', [])
        c['nuevos_dia'] = [{'d': v['end_time'][:10], 'n': v['value']} for v in (fc[0]['values'] if fc else [])]
    except RuntimeError as e: print('seguidores por día:', e)
    try:
        ac = api(f"{ig['id']}/insights", {'metric': 'reach,profile_views,accounts_engaged', 'period': 'day', 'metric_type': 'total_value'}, token)
        c['ultimo_dia'] = {i['name']: i.get('total_value', {}).get('value') for i in ac.get('data', [])}
    except RuntimeError as e: print('cuenta, último día:', e)
    fallos = []
    por_media = {p['media_id']: r for r, p in pub.items() if p.get('media_id')}
    try: medios = todos_los_medios(ig['id'], token)
    except Exception as e: medios = []; fallos.append(f'lista de medios: {e}')
    for md in medios:  # lo publicado que no está en ningún publicados.jsonl entra con su código de Instagram
        if md['id'] in por_media: continue
        r = 'IG-' + md['permalink'].rstrip('/').split('/')[-1]
        pub[r] = {'reel': r, 'media_id': md['id'], 'permalink': md['permalink'], 'texto': md.get('caption', ''),
                  'fecha': dt.datetime.strptime(md['timestamp'], '%Y-%m-%dT%H:%M:%S%z').astimezone(TZ).isoformat(timespec='seconds'), 'externo': True}
    for r, p in pub.items():
        if not p.get('media_id'): continue
        x = ficha(d, r, p)
        if p.get('externo') and not x.get('titulo'): x['titulo'] = re.split(r'(?<=[.:?!])\s', (p.get('texto') or '').strip())[0][:90]
        try: m = insights(p['media_id'], token)
        except RuntimeError as e: fallos.append(f'{r}: {e}'); continue
        if not m: d['reels'].pop(r, None); continue  # borrado de la cuenta: Instagram ya no da datos
        try:
            f = api(p['media_id'], {'fields': 'like_count,comments_count,timestamp'}, token)
            m.setdefault('me_gusta', f.get('like_count')); m.setdefault('comentarios', f.get('comments_count'))
        except RuntimeError: pass
        x['m'] = m; x['medido'] = t
        x['serie'] = [s for s in x['serie'] if s['t'][:10] != hoy] + [{'t': t, **{k: m.get(k) for k in ('vistas', 'alcance', 'guardados', 'compartidos', 'visto_medio_s')}}]
        x['serie'] = x['serie'][-60:]
    d['fallos'] = fallos
    for f in fallos: print('fallo', f)
    guardar(d, 'API de Meta')


def eleven():
    """Caracteres usados y restantes del plan de ElevenLabs. La clave no sale de Actions: el panel solo lee el resultado."""
    out = os.path.join(ROOT, 'docs', 'eleven.json'); key = os.environ.get('ELEVENLABS_API_KEY')
    d = {'consultado': ahora()}
    if not key: d['error'] = 'falta el secreto ELEVENLABS_API_KEY'
    else:
        req = urllib.request.Request('https://api.elevenlabs.io/v1/user/subscription', headers={'xi-api-key': key})
        try:
            s = json.load(urllib.request.urlopen(req, timeout=30))
            usados, limite = s.get('character_count'), s.get('character_limit')
            reset = s.get('next_character_count_reset_unix')
            d.update(plan=s.get('tier'), estado=s.get('status'), usados=usados, limite=limite,
                     restantes=None if usados is None or limite is None else max(0, limite - usados),
                     renueva=dt.datetime.fromtimestamp(reset, TZ).isoformat(timespec='minutes') if reset else None,
                     extra=s.get('can_extend_character_limit'))
        except urllib.error.HTTPError as e:
            d['error'] = f'ElevenLabs {e.code}: ' + ('la clave no tiene el permiso «User: read» (elevenlabs.io → Developers → API Keys → editar la clave)' if e.code in (401, 403) else e.read().decode(errors='replace')[:200])
        except Exception as e: d['error'] = str(e)[:200]
    previo = json.load(open(out)) if os.path.exists(out) else {}
    serie = [x for x in previo.get('serie', []) if x['t'][:10] != d['consultado'][:10]]
    if d.get('restantes') is not None: serie.append({'t': d['consultado'], 'usados': d['usados'], 'restantes': d['restantes']})
    d['serie'] = serie[-90:]
    if 'error' in d and previo.get('restantes') is not None:  # se conserva el último dato bueno
        d = {**{k: v for k, v in previo.items() if k != 'error'}, 'error': d['error'], 'consultado_error': d['consultado'], 'serie': d['serie']}
    json.dump(d, open(out, 'w'), ensure_ascii=False, indent=1)
    print('docs/eleven.json:', d.get('restantes'), 'restantes de', d.get('limite'), d.get('error', ''))


if __name__ == '__main__':
    eleven() if '--eleven' in sys.argv else semilla() if '--semilla' in sys.argv else medir()
