"""Hace el cartel de cada aplicación: el coche en su postura inicial, con fondo transparente y vista desde la distancia de un móvil. Uso: python3 fuente/cartel.py [coche…]
Después, subir CAR en fuente/amigos.py y ejecutarlo. Necesita Playwright, Chrome y Pillow."""
import base64,functools,sys,http.server,io,pathlib,threading
from PIL import Image
from playwright.sync_api import sync_playwright
raiz=pathlib.Path(__file__).resolve().parent.parent;LADO=5.4
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=str(raiz)));threading.Thread(target=s.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    for k in sys.argv[1:]or('208','expert','berlingo','caddy'):
        q=b.new_context(viewport=dict(width=1000,height=1000),reduced_motion='reduce',service_workers='block').new_page();q.goto(f'http://127.0.0.1:{s.server_port}/{k}/');q.wait_for_function("window.ESCENA&&ESCENA.vista()&&document.querySelector('#carga').hidden",timeout=90000);q.wait_for_timeout(1500)
        u=q.evaluate("""L=>{const{C,R,E,cam}=ESCENA,a=cam.az*Math.PI/180,e=cam.el*Math.PI/180,d=cam.d*1.7;R.setPixelRatio(1);R.setSize(1600,1600,false);C.clearViewOffset();C.aspect=1;C.fov=2*Math.atan(L/2/d)*180/Math.PI;C.updateProjectionMatrix();C.position.set(cam.t.x+d*Math.sin(a)*Math.cos(e),cam.t.y+d*Math.sin(e),cam.t.z+d*Math.cos(a)*Math.cos(e));C.lookAt(cam.t);C.updateMatrixWorld();R.shadowMap.needsUpdate=true;R.render(E,C);return document.querySelector('#escena').toDataURL()}""",LADO)
        im=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).resize((900,900),Image.LANCZOS);im.save(raiz/k/'cartel.webp',quality=78,method=6,alpha_quality=95);print(k,(raiz/k/'cartel.webp').stat().st_size);q.context.close()
    b.close()
