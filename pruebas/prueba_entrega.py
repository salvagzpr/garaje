"""Paquetes independientes (fuente/entregar.py): datos llevados desde la aplicación actual, sin conexión, versión nueva y vista.html con doble clic.
Uso: python3 pruebas/prueba_entrega.py carpeta_con_los_zip carpeta_capturas"""
import sys,json,threading,http.server,functools,pathlib,re,shutil,tempfile
from playwright.sync_api import sync_playwright
raiz=pathlib.Path(__file__).resolve().parent.parent;zips=pathlib.Path(sys.argv[1]);out=pathlib.Path(sys.argv[2]);out.mkdir(exist_ok=True)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
def sirve(d):
    s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=str(d)));threading.Thread(target=s.serve_forever,daemon=True).start();return f'http://127.0.0.1:{s.server_port}/'
listo="window.ESCENA&&ESCENA.vista()&&document.querySelector('#carga').hidden"
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);err=[];vieja=sirve(raiz)
    for k,mat in(('208','1234 BBB'),('expert','00-AB-CD'),('berlingo','M 0000 ZZ'),('caddy','S 0000 BBB')):
        tmp=pathlib.Path(tempfile.mkdtemp());shutil.unpack_archive(zips/f'mi-{k}.zip',tmp);d=tmp/f'mi-{k}';U=sirve(d);pide=[]
        assert not re.search(r'salvagzpr\.github|salvagzpr/garaje|script\.google\.com/macros/s/[\w-]{20}',''.join(f.read_text() for f in d.glob('*.*') if f.suffix in('.js','.html','.md','.txt','.json') and f.name not in('vista.html',))),k
        x=b.new_context(viewport={'width':360,'height':780},device_scale_factor=2,has_touch=True,is_mobile=True,reduced_motion='reduce');q=x.new_page()
        q.on('pageerror',lambda e:err.append(k+': '+str(e)));q.on('request',lambda r:pide.append(r.url));q.on('response',lambda r:r.status>=400 and 'favicon' not in r.url and err.append(r.url))
        q.goto(vieja+k+'/#m='+mat.replace(' ','%20'));q.wait_for_function(listo,timeout=90000);q.evaluate("DATOS.vehiculos.pon({...coche(),km:123456});DATOS.revisiones.pon({id:'r1',v:'coche',f:'2026-01-10',pz:'aceite',t:'Prueba',km:120000})");copia=q.evaluate('DATOS.copia()')
        pide.clear();q.goto(U);q.wait_for_function(listo,timeout=90000);assert all(u.startswith((U,'data:','blob:')) for u in pide),[u for u in pide if not u.startswith(U)][:3]
        (tmp/'c.json').write_text(copia);q.evaluate('conexion()');q.set_input_files('#cop',str(tmp/'c.json'));q.wait_for_function("document.querySelector('#dlg').innerText.includes('Copia recuperada')");q.tap('#dlg [data-cierra]')
        assert q.inner_text('.mat b')==mat and q.evaluate("DATOS.copia()")==copia;q.reload();q.wait_for_function(listo,timeout=90000);assert '123.456' in q.inner_text('#tit') and q.evaluate("document.documentElement.scrollWidth<=360");q.wait_for_timeout(400);q.screenshot(path=str(out/f'entrega-{k}.png'))
        q.evaluate("navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(()=>1)");q.wait_for_function("navigator.serviceWorker.controller");n=q.evaluate("caches.keys().then(async l=>[l,(await(await caches.open(l[0])).keys()).length])");assert n[0]==[f'mi-{k}-1'] and n[1]>=17,n
        x.set_offline(True);q.reload();q.wait_for_function(listo,timeout=90000);assert q.inner_text('.mat b')==mat;x.set_offline(False)
        # Versión nueva hecha por una IA: otro nombre, otro color y C más alto. Los datos siguen.
        c=(d/'coche.js').read_text();c2=re.sub(r"(\bn:')[^']+",r"\1Coche nuevo",c,count=1).replace('pintura:[0x','pintura:[0x11aa33&0x',1);assert c2!=c;(d/'coche.js').write_text(c2);s=(d/'sw.js').read_text();(d/'sw.js').write_text(s.replace(f"mi-{k}-1'",f"mi-{k}-2'",1))
        q.reload();q.wait_for_timeout(7000);q.wait_for_function(f"caches.keys().then(l=>l.length==1&&l[0]=='mi-{k}-2')",timeout=30000);q.reload();q.wait_for_function(listo,timeout=90000);assert q.evaluate('PROPIO.n')=='Coche nuevo' and '123.456' in q.inner_text('#tit') and q.evaluate("DATOS.revisiones.una('r1').t")=='Prueba'
        # vista.html abierta con doble clic
        y=b.new_context(viewport={'width':900,'height':700},reduced_motion='reduce').new_page();y.on('pageerror',lambda e:err.append('vista '+k+': '+str(e)));y.goto('file://'+str(d/'vista.html'));y.wait_for_function(listo,timeout=90000);y.wait_for_timeout(500);y.screenshot(path=str(out/f'vista-{k}.png'))
        print(k,'bien');x.close();shutil.rmtree(tmp)
    print('errores',err);assert not err;b.close()
