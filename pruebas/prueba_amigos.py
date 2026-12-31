"""Aplicaciones de los amigos: matrícula del enlace, primeros pasos, datos separados, copia, baca, luces, sin conexión y anchos. Uso: python3 pruebas/prueba_amigos.py carpeta_capturas"""
import sys,json,threading,http.server,functools,pathlib
from playwright.sync_api import sync_playwright
raiz=pathlib.Path(__file__).resolve().parent.parent;out=pathlib.Path(sys.argv[1]);out.mkdir(exist_ok=True)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=str(raiz)));threading.Thread(target=s.serve_forever,daemon=True).start();U=f'http://127.0.0.1:{s.server_port}/'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);err=[]
    x=b.new_context(viewport={'width':360,'height':780},device_scale_factor=2,has_touch=True,is_mobile=True,reduced_motion='reduce')
    listo="window.ESCENA&&ESCENA.vista()&&document.querySelector('#carga').hidden"
    for k,mat,baca in(('208','1234 BBB',None),('expert','00-AB-CD',True),('berlingo','M 0000 ZZ',False),('caddy','S 0000 BBB',None)):
        q=x.new_page();q.on('pageerror',lambda e:err.append(k+': '+str(e)));q.on('response',lambda r:r.status>=400 and 'favicon' not in r.url and err.append(r.url));foto=lambda n:q.screenshot(path=str(out/f'amigo-{k}-{n}.png'))
        q.goto(U+k+'/#m='+mat.replace(' ','%20'));q.wait_for_function(listo,timeout=90000);q.wait_for_timeout(500);foto(1)
        assert q.evaluate('location.hash')=='' and q.inner_text('.mat b')==mat,(k,q.inner_text('.mat b'));assert q.is_hidden('.seg') and q.evaluate("document.documentElement.scrollWidth<=360")
        assert q.locator('#hola .pasos button').count()==5 and q.locator('#hola .hecho').count()==1
        q.tap('#luz');assert q.locator('#palanca button').count()==(3 if baca is None else 4);assert q.evaluate("$('#palanca').getBoundingClientRect().left>=0")
        if baca is not None:
            assert q.evaluate('ESCENA.baca()')==baca;q.locator('#palanca button').nth(3).tap();assert q.evaluate('ESCENA.baca()')!=baca;q.locator('#palanca button').nth(3).tap()
        q.tap('[data-m=luces]');q.wait_for_timeout(500);foto(2);q.tap('[data-m=luces]')
        q.tap('#hola [data-km]');q.fill('#dlg [name=km]','123456');q.tap('#dlg .pri');q.tap('#hola [data-lava]');q.evaluate("(()=>{const d=new Date();d.setDate(d.getDate()-40);$('#dlg [name=f]').value=iso(d)})()");q.tap('#dlg .pri');q.wait_for_timeout(600)
        assert '123.456 km' in q.inner_text('#tit') and 'Lavar el coche' in q.inner_text('#proximo') and q.evaluate("ESCENA.sucio('coche')")>.5;assert 'luna' not in q.inner_text('#lavado');foto(3)
        for z in q.evaluate("Object.keys(PROPIO.pz)"):q.evaluate(f"va('{z}')");assert q.evaluate("Number.isFinite(ESCENA.cam.d)&&ESCENA.cam.d>0")
        q.evaluate("pieza('neumaticos')");foto(4);q.evaluate("$('#dlg').close();va(null)")
        assert q.evaluate("Object.keys(localStorage).every(c=>c.startsWith('garaje-'))") and q.evaluate("DATOS.pendientes()")==0
        # Copia: se guarda, se estropea y se recupera
        c=q.evaluate("DATOS.copia()");q.evaluate("DATOS.vehiculos.pon({id:'coche',n:'X'})");assert q.evaluate(f"DATOS.repone({json.dumps(c)})")>=2 and q.evaluate("coche().mat")==mat
        try:q.evaluate("DATOS.repone('[1,2]')");raise SystemExit('aceptó una copia mala')
        except SystemExit:raise
        except Exception:pass
        q.evaluate("irA('datos')");q.wait_for_timeout(200);foto(5);q.evaluate("conexion()");foto(6);q.evaluate("$('#dlg').close()")
        # Sin conexión, con su propio servicio
        q.evaluate("navigator.serviceWorker.register(PROPIO.dir+'/sw.js',{scope:PROPIO.dir+'/'}).then(()=>navigator.serviceWorker.ready).then(()=>1)");q.wait_for_function("caches.keys().then(l=>l.some(k=>k.startsWith('amigo-'+PROPIO.dir)))",timeout=30000);q.wait_for_timeout(1500)
        x.set_offline(True);q.reload();q.wait_for_function(listo,timeout=90000);assert q.inner_text('.mat b')==mat and '123.456' in q.inner_text('#tit');x.set_offline(False);print(k,'bien');q.close()
    q=x.new_page();q.goto(U+'?v=coche');q.wait_for_function(listo,timeout=90000);assert 'Conecte sus datos' in q.inner_text('#pan') and q.locator('#palanca button').count()==3 and q.is_visible('.seg');print('Garaje no ve los datos de las otras')
    q.goto(U+'amigos.html?c=p208#m=1111%20CCC');q.wait_for_url('**/208/**');q.wait_for_function(listo,timeout=90000);assert q.inner_text('.mat b')=='1111 CCC'
    print('errores',err);assert not err;b.close()
