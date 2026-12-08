from playwright.sync_api import sync_playwright
from pathlib import Path
from time import monotonic
from PIL import Image
import base64
import os
import sys
import io
base = 'http://localhost:8765'
url = base + '/demos/conecta/'

def wait(f, expression, timeout=100):
    end = monotonic() + timeout
    while monotonic() < end:
        try:
            if f.evaluate(expression):
                return
        except Exception:
            pass
        f.page.wait_for_timeout(300)
    raise AssertionError(expression)

def webp(body, name, maxsize):
    img = Image.open(io.BytesIO(body)).convert('RGB')
    for quality in range(90, 49, -5):
        f = io.BytesIO()
        img.save(f, 'WEBP', quality=quality, method=6)
        if len(f.getvalue()) <= maxsize:
            Path('demos/conecta', name).write_bytes(f.getvalue())
            return
    raise Exception('capa grande')
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    for w, h in [(390, 844)] if '--mobile' in sys.argv else [(1280, 800), (390, 844)]:
        a = b.new_page(viewport={'width': w, 'height': h}, reduced_motion='reduce')
        a.on('pageerror', lambda e: print('JS ERROR', e))
        a.on('console', lambda m: print('CONSOLE', m.type, m.text[:280]) if m.type == 'error' else None)
        missing = []
        external = []
        a.on('request', lambda r: external.append(r.url) if r.url.startswith('http') and (not r.url.startswith(base + '/')) else None)
        a.on('response', lambda r: missing.append((r.status, r.url)) if r.status >= 400 else None)
        if w == 390:
            a.route(base + '/demos/conecta/_qa', lambda r: r.fulfill(content_type='text/html', body='<body style="margin:0"><iframe src="./" style="border:0;width:390px;height:844px;display:block"></iframe><script>window.msg=[];addEventListener("message",e=>msg.push(e.data))</script>'))
            a.goto(url + '_qa')
            a.wait_for_selector('iframe')
            f = a.frames[1]
        else:
            a.goto(url)
            f = a.main_frame
        try:
            wait(f, "window.__livViewer?.ready && __livViewer.units?.commercialStatus==='fornecido'")
            ext = next((x for x in a.frames if 'prova-rgbm.html' in x.url))
            ext.evaluate('__livProva.fullAtlas.then(()=>true)')
            webp(a.screenshot(), 'capa.webp' if w == 1280 else 'capa-m.webp', 150000 if w == 1280 else 100000)
            print(w, 'maquete e capa OK')
            c = ext.locator('canvas').first.bounding_box()
            x = c['x'] + c['width'] * 0.55
            y = c['y'] + c['height'] * 0.53
            a.mouse.move(x, y)
            a.mouse.down()
            a.mouse.move(x + 65, y + 20, steps=8)
            a.mouse.up()
            print(w, 'giro OK')
            u = f.evaluate("Object.fromEntries(['meio','canto','meio-espelhado','canto-espelhado'].map(k=>[k,__livViewer.units.units.find(u=>u.relation?.typology===k).id]))")
            for k, id in u.items() if w == 1280 else [('meio', u['meio'])]:
                assert f.evaluate('(id)=>__livViewer.selectUnit(id)', id)
                assert f.evaluate("()=>__livViewer.setMode('planta2d')")
                wait(f, "Boolean(document.querySelector('.plan2d-layer:not([hidden])'))")
                if k != 'meio':
                    assert f.evaluate("()=>__livViewer.setMode('visita')") is False
                    f.get_by_text('Tour 3D desta tipologia disponível', exact=False).wait_for()
                assert f.evaluate("()=>__livViewer.setMode('maquete')")
                print(w, 'planta', k, 'OK')
            assert f.evaluate('(id)=>__livViewer.selectUnit(id)', u['meio'])
            assert f.evaluate("()=>__livViewer.setMode('visita')")
            inside = next((x for x in a.frames if 'interior.html' in x.url))
            state = inside.evaluate('({status:__livInterior.ready,errors:__livInterior.improvements?.errors,lighting:__livInterior.timeLightError})')
            print('INTERIOR', state)
            assert state['status'] and (not state.get('errors')) and (not state.get('lighting'))
            if w == 390:
                data = a.context.new_cdp_session(a).send('Page.captureScreenshot', {'format': 'png'})['data']
                (Path(os.environ['TEMP']) / 'laranjeiras-tour-390.png').write_bytes(base64.b64decode(data))
            f.evaluate('()=>__livViewer.setTimeOfDay(16)')
            f.get_by_text('Outros horários de iluminação', exact=False).wait_for()
            f.locator('#buyerContactLink').click(force=True)
            f.locator('#demo-contact-send').click(force=True)
            f.get_by_text('enviado (demonstração)').wait_for()
            if w == 390:
                wait(a, "msg.some(x=>x.tipo==='acao' && x.nome==='contato-enviado')")
                msgs = a.evaluate("msg.filter(x=>x.tipo==='acao').map(x=>x.nome)")
                print('PONTE', msgs)
                assert set(msgs) >= {'predio-girado', 'apartamento-selecionado', 'planta-aberta', 'contato-enviado'}
            assert not external, external
            assert not missing, missing
        finally:
            print(w, 'HTTP', missing, 'EXTERNAS', external)
        a.close()
