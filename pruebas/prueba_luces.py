"""Luces, ráfaga, claxon, avisos de lavado y página que no se aleja. Datos inventados. Uso: python3 pruebas/prueba_luces.py carpeta_capturas"""
import sys,json,threading,http.server,functools,pathlib,datetime as D
from playwright.sync_api import sync_playwright
raiz=pathlib.Path(__file__).resolve().parent.parent;out=pathlib.Path(sys.argv[1]);out.mkdir(exist_ok=True)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=str(raiz)));threading.Thread(target=s.serve_forever,daemon=True).start()
f=(D.date.today()-D.timedelta(40)).isoformat();datos=dict(vehiculos=[dict(id='coche',n='Peugeot 406'),dict(id='moto',n='Yamaha X-MAX 300')],revisiones=[dict(id=v,v=v,pz='lavado-fuera',q='Lavado',f=f) for v in('coche','moto')],avisos=[],seguros=[],compras=[],partes=[],multas=[])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);err=[]
    for ve in('coche','moto'):
        q=b.new_context(viewport={'width':360,'height':780},has_touch=True,is_mobile=True,device_scale_factor=2,reduced_motion='reduce').new_page();q.on('pageerror',lambda e:err.append(str(e)))
        q.add_init_script('const D='+json.dumps(datos)+';if(!localStorage.getItem("garaje-vehiculos"))for(const k in D)localStorage.setItem("garaje-"+k,JSON.stringify(Object.fromEntries(D[k].map(x=>[x.id,x]))))')
        q.goto(f'http://127.0.0.1:{s.server_port}/?v='+ve);q.wait_for_function("window.ESCENA&&ESCENA.vista()&&document.querySelector('#carga').hidden",timeout=90000);foto=lambda n:q.screenshot(path=str(out/f'luces-{ve}-{n}.png'))
        # El aviso de lavado y la tarjeta llevan a anotarlo; en la moto ya no se abre el asiento
        q.tap('#proximo .fila button');assert q.inner_text('#dlg h2')=='Anotar lavado';q.evaluate("$('#dlg').close()");q.tap('#tar');assert q.inner_text('#dlg h2')=='Anotar lavado';q.evaluate("$('#dlg').close()")
        q.evaluate("va('carroceria')");q.wait_for_timeout(300);assert ve!='moto' or not q.evaluate("ESCENA.ab.asiento");foto('carroceria');q.tap('#tar');assert q.inner_text('#dlg h2')=='Anotar lavado';q.evaluate("$('#dlg').close();va(null)")
        assert q.evaluate("['#lavar','#luz','#atras'].every(s=>$(s).hidden||$(s).getBoundingClientRect().bottom<=$('#tar').getBoundingClientRect().top)")
        if ve=='coche':
            q.tap('#luz');q.tap('[data-m=luces]');q.wait_for_timeout(500);assert q.evaluate("ESCENA.luces()");foto('luces')
            c=q.context.new_cdp_session(q);z=q.evaluate("['rafaga','claxon'].map(m=>{const r=$(`[data-m=${m}]`).getBoundingClientRect();return[r.left+30,r.top+30]})")
            for m,(x,y) in zip(('rafaga','claxon'),z):
                c.send('Input.dispatchTouchEvent',dict(type='touchStart',touchPoints=[dict(x=x,y=y)]));q.wait_for_timeout(250);assert q.evaluate(f"$('[data-m={m}]').className")=='dale';foto(m);c.send('Input.dispatchTouchEvent',dict(type='touchEnd',touchPoints=[]));q.wait_for_timeout(80);assert not q.evaluate(f"$('[data-m={m}]').className")
            q.evaluate("cambia('moto')");q.wait_for_function("ESCENA.vista()=='moto'",timeout=90000);assert not q.evaluate("ESCENA.luces()||document.body.classList.contains('noche')") and q.is_hidden('#luz')
        else:assert q.is_hidden('#luz')
        # Aunque algo se salga de la pantalla, la página no pasa a verse como en un ordenador
        q.evaluate("document.body.insertAdjacentHTML('beforeend','<i style=\"display:block;width:1400px;height:9px\"></i>')");q.wait_for_timeout(300);r=q.evaluate("[innerWidth,document.documentElement.clientWidth]");print(ve,'ancho con desborde',r);assert r[0]==360,r
        q.context.close()
    print('errores',err);assert not err;b.close()
