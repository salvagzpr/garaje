"""Paso de los apuntes al garaje compartido, entre dos direcciones distintas. Uso: python3 pruebas/prueba_mudanza.py copia_del_repositorio_compartido carpeta_capturas"""
import sys,threading,http.server,functools,pathlib,json
from playwright.sync_api import sync_playwright
raiz=pathlib.Path(__file__).resolve().parent.parent;comp=pathlib.Path(sys.argv[1]);out=pathlib.Path(sys.argv[2]);out.mkdir(exist_ok=True)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
def sirve(d):
    s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=str(d)));threading.Thread(target=s.serve_forever,daemon=True).start();return f'http://127.0.0.1:{s.server_port}/'
listo="window.ESCENA&&ESCENA.vista()&&document.querySelector('#carga').hidden"
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);V,N=sirve(raiz),sirve(comp);err=[]
    for k,mat in(('expert','00-AB-CD'),('208','1234 BBB'),('berlingo','M 0000 ZZ'),('caddy','S 0000 BBB')):
        x=b.new_context(viewport=dict(width=390,height=844),is_mobile=True,has_touch=True,reduced_motion='reduce');q=x.new_page();q.on('pageerror',lambda e:err.append(k+': '+str(e)));srv=[]
        q.goto(V+'compartido/');assert q.is_visible('#no') and q.locator('[data-k]').count()==0
        q.goto(V+k+'/#m='+mat.replace(' ','%20'));q.wait_for_function(listo,timeout=90000)
        q.evaluate("for(let i=0;i<60;i++)DATOS.revisiones.pon({id:'r'+i,v:'coche',f:'2026-01-10',pz:'aceite',q:'Revisión ñ €',km:String(1000*i),nota:'x'.repeat(200)})");antes=json.loads(q.evaluate('DATOS.copia()'))
        q.on('request',lambda r:srv.append(r.url));q.goto(V+'compartido/?prueba='+N);assert q.locator('[data-k]').count()==1 and '60 apuntes' in q.inner_text('.coche');q.screenshot(path=str(out/f'mudanza-{k}.png'))
        q.tap('[data-k]');q.wait_for_url(N+k+'/**');q.wait_for_selector('#traelos',timeout=60000);assert q.evaluate('location.hash')=='' and '60 apuntes' in q.inner_text('#dlg');q.screenshot(path=str(out/f'traer-{k}.png'))
        q.tap('#traelos');q.wait_for_function("document.querySelector('#dlg').innerText.includes('Ya están aquí')");assert json.loads(q.evaluate('DATOS.copia()'))==antes and q.inner_text('.mat b')==mat
        q.reload();q.wait_for_function(listo,timeout=90000);assert q.evaluate('DATOS.revisiones.todas().length')==60
        # Un enlace roto no cambia nada, y repetir avisa antes de sustituir
        q.evaluate("location.hash='#traer=gAAAA'");q.wait_for_function("document.querySelector('#dlg').innerText.includes('incompleto')");assert q.evaluate('DATOS.revisiones.todas().length')==60
        print(k,'bien');x.close()
    # Coche 406: motor, guías y sin conexión
    x=b.new_context(viewport=dict(width=390,height=844),is_mobile=True,has_touch=True,reduced_motion='reduce');q=x.new_page();q.on('pageerror',lambda e:err.append('406: '+str(e)));q.on('response',lambda r:r.status>=400 and 'favicon' not in r.url and err.append(r.url))
    q.goto(N+'406/');q.wait_for_function(listo,timeout=90000);q.wait_for_timeout(600);q.screenshot(path=str(out/'406-1.png'));assert q.inner_text('#tit h1')=='Peugeot 406' and q.is_hidden('.seg')
    for z in q.evaluate("Object.keys(MECANICA.coche.pz)"):q.evaluate(f"va('{z}')")
    q.evaluate("va('motor')");q.wait_for_timeout(2500);q.screenshot(path=str(out/'406-2.png'));q.evaluate("va(null)")
    q.evaluate("navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(()=>1)");q.wait_for_function("navigator.serviceWorker.controller");x.set_offline(True);q.reload();q.wait_for_function(listo,timeout=90000);print('406 bien')
    print('errores',err);assert not err;b.close()
