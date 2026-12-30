"""Coches de los amigos: carga, luces, ráfaga, claxon, ficha y anchos. Uso: python3 pruebas/prueba_amigos.py carpeta_capturas"""
import sys,threading,http.server,functools,pathlib
from playwright.sync_api import sync_playwright
raiz=pathlib.Path(__file__).resolve().parent.parent;out=pathlib.Path(sys.argv[1]);out.mkdir(exist_ok=True)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=str(raiz)));threading.Thread(target=s.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);err=[]
    for c,w,h in(('p208',360,780),('expert',360,780),('berlingo',360,780),('',1280,800)):
        q=b.new_context(viewport={'width':w,'height':h},device_scale_factor=2 if w<900 else 1,has_touch=w<900,is_mobile=w<900,reduced_motion='reduce').new_page();q.on('pageerror',lambda e:err.append(str(e)));q.on('console',lambda m:m.type=='error' and 'ERR_' not in m.text and err.append(m.text[:300]))
        q.goto(f'http://127.0.0.1:{s.server_port}/amigos.html'+('?c='+c if c else ''));q.wait_for_function("window.ESCENA&&ESCENA.vista()&&document.querySelector('#carga').hidden",timeout=90000);q.wait_for_timeout(600);foto=lambda n:q.screenshot(path=str(out/f'amigos-{c or "todos"}-{n}.png'))
        foto('1');q.click('[data-m=luces]');q.wait_for_timeout(900);assert q.evaluate("ESCENA.luces()");foto('2')
        q.evaluate("ESCENA.foto(150,10,ESCENA.cam.d)");q.evaluate("ESCENA.cam.az=150");q.wait_for_timeout(500);foto('3');q.click('[data-m=luces]');q.wait_for_timeout(600);foto('4');assert not q.evaluate("ESCENA.luces()")
        assert q.evaluate("document.documentElement.scrollWidth<=innerWidth"),c;assert q.is_hidden('#cual')==bool(c)
        q.evaluate("document.querySelector('#ficha').scrollIntoView()");q.wait_for_timeout(200);foto('5')
        if not c:
            for k in('expert','berlingo'):q.evaluate("scrollTo(0,0)");q.click(f'[data-c={k}]');q.wait_for_function(f"ESCENA.vista()=='{k}'",timeout=90000);foto(k)
        q.context.close()
    print('errores',err);assert not err;b.close()
