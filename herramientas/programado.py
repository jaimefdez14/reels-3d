"""Publica en @fase.zer0 el reel que toca según calendario.json (OK de Jaime del 28-12-2026, regla 32).

Uso: python3 herramientas/programado.py            publica el primero vencido y sin publicar (como mucho uno)
     python3 herramientas/programado.py --estado   qué hay hecho y qué falta
     python3 herramientas/programado.py --probar [ID…]   Instagram procesa el vídeo, sin publicarlo
No repite: mira publicados.jsonl y también los textos de lo último que hay en la cuenta. Deja 3 h entre publicaciones.
Usa publicados/ID.mp4 ya codificado y subido a la rama (URL pública). Token: META_PAGE_TOKEN_3D.
"""
import json, os, re, subprocess, sys, time, urllib.error, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(R)
TZ = ZoneInfo('Europe/Madrid'); GRAPH = 'https://graph.facebook.com/v21.0'; TOKEN = os.environ['META_PAGE_TOKEN_3D']
RAMA = 'claude/serene-davinci-mmb2x3'; RAW = f'https://raw.githubusercontent.com/jaimefdez14/reels-3d/{RAMA}/publicados'
ahora = datetime.now(TZ)


def api(metodo, ruta, datos=None):
    q = urllib.parse.urlencode(dict(datos or {}, access_token=TOKEN))
    req = urllib.request.Request(f'{GRAPH}/{ruta}' + (f'?{q}' if metodo == 'GET' else ''), data=None if metodo == 'GET' else q.encode(), method=metodo)
    for n in range(4):
        try:
            return json.load(urllib.request.urlopen(req, timeout=120))
        except urllib.error.HTTPError as e:
            cuerpo = e.read().decode(errors='replace')[:400].replace(TOKEN, '***')
            # solo se reintentan lecturas: repetir un POST podría publicar dos veces
            if metodo != 'GET' or e.code < 500 or n == 3: raise RuntimeError(f'Meta {e.code}: {cuerpo}')
        except (urllib.error.URLError, TimeoutError) as e:
            if metodo != 'GET' or n == 3: raise RuntimeError(f'red: {e}')
        time.sleep(5 * 2 ** n)


def git(*a, ok=False):
    p = subprocess.run(['git', *a], capture_output=True, text=True)
    if p.returncode and not ok: raise RuntimeError(f'git {a[0]}: {p.stderr[-300:]}')
    return p


cal = lambda: json.load(open('calendario.json'))['reels']
hechos = lambda: {json.loads(l)['reel']: json.loads(l) for l in open('publicados.jsonl') if l.strip()}
texto = lambda i: json.load(open(f'reels/{i}/reel.json'))['texto_publicacion']
cuando = lambda c: datetime.strptime(c['fecha'], '%Y-%m-%d %H:%M').replace(tzinfo=TZ)
norma = lambda s: re.sub(r'\s+', ' ', s or '').strip()


def cuenta():
    ig = api('GET', 'me', {'fields': 'instagram_business_account{id,username}'})['instagram_business_account']
    assert ig['username'] == 'fase.zer0', f"cuenta inesperada: {ig['username']}"
    return ig


def contenedor(ig, i):
    local = os.path.getsize(f'publicados/{i}.mp4')
    r = urllib.request.urlopen(urllib.request.Request(f'{RAW}/{i}.mp4', method='HEAD'), timeout=60)
    assert int(r.headers['Content-Length']) == local, f'{i}: la URL pública no coincide con el archivo'
    c = api('POST', f"{ig['id']}/media", {'media_type': 'REELS', 'video_url': f'{RAW}/{i}.mp4', 'caption': texto(i), 'share_to_feed': 'true'})
    for _ in range(100):
        st = api('GET', c['id'], {'fields': 'status_code,status'})
        if st.get('status_code') == 'FINISHED': return c['id']
        if st.get('status_code') in ('ERROR', 'EXPIRED'): raise RuntimeError(f"{i}: Instagram rechazó el vídeo: {st.get('status')}")
        time.sleep(5)
    raise RuntimeError(f'{i}: Instagram no terminó de procesarlo a tiempo')


def en_cuenta(ig, i):
    ms = api('GET', f"{ig['id']}/media", {'fields': 'id,caption,permalink,timestamp', 'limit': 50})['data']
    return ms, next((m for m in ms if norma(m.get('caption')) == norma(texto(i))), None)


def anotar(i, m):
    if i not in hechos():
        with open('publicados.jsonl', 'a') as g:
            g.write(json.dumps({'reel': i, 'cuenta': 'fase.zer0', 'media_id': m['id'], 'permalink': m['permalink'], 'texto': texto(i),
                                'fecha': datetime.now(TZ).strftime('%Y-%m-%d %H:%M:%S')}, ensure_ascii=False) + '\n')
    s = open('CLAUDE.md').read()
    if m['permalink'] not in s:
        ini = s.index('22. **Publicar en @fase.zer0'); fin = s.index('\n\n23. ', ini)
        s = s[:fin] + f" · **{i} publicado el {datetime.now(TZ):%d-%m}:** {m['permalink']}" + s[fin:]; open('CLAUDE.md', 'w').write(s)
    git('add', 'publicados.jsonl', 'CLAUDE.md')
    if git('diff', '--cached', '--quiet', ok=True).returncode:
        git('commit', '-qm', f'{i} publicado en @fase.zer0 (programado)\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01ABqqxcBwGKGJxUoVMnwYr1')
    for n in range(4):
        if not git('push', '-q', '-u', 'origin', RAMA, ok=True).returncode: return
        time.sleep(4 * 2 ** n); git('pull', '-q', '--no-rebase', '--no-edit', 'origin', RAMA, ok=True)
    print('AVISO: publicado, pero no se ha podido subir el registro a git')


def main():
    if '--probar' in sys.argv:
        ig = cuenta(); ids = [a for a in sys.argv[1:] if a.startswith('L')] or [c['id'] for c in cal() if c['id'] not in hechos()]
        def uno(i):
            try: contenedor(ig, i); return i, 'ok'
            except Exception as e: return i, str(e)
        with ThreadPoolExecutor(6) as ex: res = list(ex.map(uno, ids))
        for i, r in res: print(i, r)
        sys.exit(any(r != 'ok' for _, r in res))
    if '--estado' not in sys.argv: git('pull', '-q', '--no-rebase', '--no-edit', 'origin', RAMA)
    h = hechos(); faltan = [c for c in cal() if c['id'] not in h]
    if '--estado' in sys.argv:
        for c in cal(): print(c['fecha'], c['id'], h[c['id']]['permalink'] if c['id'] in h else 'pendiente')
        return
    if not faltan: print('CALENDARIO TERMINADO: ya están publicados todos.'); return
    c = faltan[0]; i = c['id']
    if cuando(c) > ahora + timedelta(minutes=10): print(f"nada que publicar ahora; siguiente: {i} el {c['fecha']}. Faltan {len(faltan)}."); return
    ig = cuenta(); ms, ya = en_cuenta(ig, i)
    if ya: anotar(i, ya); print(f"{i} ya estaba en la cuenta: {ya['permalink']}"); return
    ult = max((datetime.strptime(m['timestamp'], '%Y-%m-%dT%H:%M:%S%z') for m in ms), default=None)
    if ult and ahora - ult < timedelta(hours=3): print(f'espero: la última publicación es de hace menos de 3 h ({ult.astimezone(TZ):%H:%M}). Pendiente {i}.'); return
    cid = contenedor(ig, i)
    try:
        mid = api('POST', f"{ig['id']}/media_publish", {'creation_id': cid})['id']
        m = api('GET', mid, {'fields': 'id,permalink'})
    except RuntimeError as e:
        time.sleep(30); m = en_cuenta(ig, i)[1]  # la respuesta pudo fallar con el reel ya publicado
        if not m: raise
        print(f'aviso de Meta ({e}), pero el reel está en la cuenta')
    anotar(i, m); print(f"PUBLICADO {i}: {m['permalink']} · faltan {len(faltan) - 1}")


try: main()
except (RuntimeError, AssertionError, OSError) as e: sys.exit(f'FALLO: {e}')
