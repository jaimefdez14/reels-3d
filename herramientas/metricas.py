#!/usr/bin/env python3
"""Métricas de los reels publicados en @fase.zer0 (token META_PAGE_TOKEN_3D; solo lectura).
Uso: python3 herramientas/metricas.py [salida.json]   → docs/metricas/AAAA-MM-DD.json por defecto.
Une publicados.jsonl con insights de Instagram, la duración de la voz y el gancho del guion."""
import os, sys, json, datetime, urllib.request, urllib.parse
T = os.environ['META_PAGE_TOKEN_3D']; G = "https://graph.facebook.com/v21.0"
M = 'views,reach,saved,shares,likes,comments,total_interactions,ig_reels_avg_watch_time,ig_reels_video_view_total_time,reels_skip_rate,follows,profile_visits'

def get(p, **q):
    q['access_token'] = T
    try: return json.load(urllib.request.urlopen(G + p + '?' + urllib.parse.urlencode(q), timeout=40))
    except urllib.error.HTTPError as e: return {'error': e.read().decode()[:300]}

def insights(mid):
    r = get(f'/{mid}/insights', metric=M)
    if 'error' in r:   # follows / profile_visits no siempre existen para reels
        r = get(f'/{mid}/insights', metric=M.replace(',follows,profile_visits', ''))
    return {d['name']: d['values'][0]['value'] for d in r.get('data', [])}

filas = []
for l in open('publicados.jsonl'):
    p = json.loads(l)
    if p.get('cuenta') != 'fase.zer0' or not p.get('media_id'): continue
    i = p['reel']; ins = insights(p['media_id'])
    dur = None
    try: dur = json.load(open(f'reels/{i}/timing.json'))['duration']
    except Exception: pass
    gancho = ''
    try: gancho = ' '.join(x.get('say') or x.get('show', '') for x in json.load(open(f'reels/{i}/reel.json'))['lines'][:2])
    except Exception: pass
    filas.append(dict(reel=i, fecha=p.get('fecha'), media_id=p['media_id'], permalink=p.get('permalink'), texto=p.get('texto', ''),
                      duracion=dur, gancho=gancho.replace('/', '').replace('*', ''), **ins))
cuenta = get('/me', fields='id')
out = sys.argv[1] if len(sys.argv) > 1 else f'docs/metricas/{datetime.date.today()}.json'
json.dump({'fecha': str(datetime.datetime.now()), 'reels': filas}, open(out, 'w'), ensure_ascii=False, indent=1)
print(out, len(filas), 'reels')
