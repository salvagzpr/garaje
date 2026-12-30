"""Flecha de volver y menú de secciones, con datos inventados. Uso: python3 pruebas/prueba_menu.py carpeta_capturas"""
import sys,json,threading,http.server,functools,pathlib,datetime as D
from playwright.sync_api import sync_playwright
raiz=pathlib.Path(__file__).resolve().parent.parent;out=pathlib.Path(sys.argv[1]);out.mkdir(exist_ok=True)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=str(raiz)));threading.Thread(target=s.serve_forever,daemon=True).start()
H=D.date.today();dia=lambda n:(H-D.timedelta(n)).isoformat()
datos=dict(vehiculos=[dict(id='coche',n='Peugeot 406',km='110000',kmf=dia(30),mot='2.0'),dict(id='moto',n='Yamaha X-MAX 300')],
 revisiones=[dict(id=f'r{i}',v='coche',pz=['aceite','frenos','motor','luces'][i%4],q=f'Arreglo {i}',f=dia(40*i+20)) for i in range(14)]+[dict(id='l1',v='coche',pz='lavado-fuera',q='Lavado',f=dia(9)),dict(id='m1',v='moto',pz='aceite',q='Aceite',f=dia(90))],
 avisos=[dict(id='a1',v='coche',pz='pilotos',q='Pilotos',f=dia(-9)),dict(id='a2',v='coche',pz='itv',q='ITV',f=dia(-50))],
 seguros=[dict(id='s1',v='coche',cia='Compañía',mod='Terceros',ini=dia(60),fin=dia(-305))],
 compras=[dict(id=f'c{i}',v='coche',pz='otros',q=f'Compra {i}',f=dia(9),eu='5',est='Puesto' if i else 'En casa, sin poner') for i in range(4)],partes=[],multas=[])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);err=[]
    ini='const D='+json.dumps(datos)+';if(!localStorage.getItem("garaje-vehiculos"))for(const k in D)localStorage.setItem("garaje-"+k,JSON.stringify(Object.fromEntries(D[k].map(x=>[x.id,x]))))'
    def pag(ve,w,h=800):
        q=b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce').new_page();q.on('pageerror',lambda e:err.append(str(e)));q.add_init_script(ini);q.goto(f'http://127.0.0.1:{s.server_port}/?v='+ve);q.wait_for_function("window.ESCENA&&ESCENA.vista()&&document.querySelector('#carga').hidden",timeout=90000);return q
    for ve,w in(('coche',412),('coche',320),('coche',1440),('moto',412)):
        q=pag(ve,w);foto=lambda n:q.screenshot(path=str(out/f'{ve}-{w}-{n}.png'));foto('inicio')
        assert q.locator('#recorre,#vuelta').count()==0 and q.is_hidden('#atras') and q.is_visible('#lavar') and q.is_visible('#abremenu')
        c=q.evaluate("[ESCENA.cam.d,ESCENA.cam.t.y]");q.evaluate("va('aceite')");assert q.is_visible('#atras');foto('zoom');z=q.evaluate("ESCENA.cam.d");q.click('#atras');assert z<c[0] and q.evaluate("sel===null&&!document.body.classList.contains('hay-sel')") and q.is_hidden('#atras') and abs(q.evaluate("ESCENA.cam.d")-c[0])<.01
        q.evaluate("empiezaGuia('aceite')");assert not q.is_visible('#atras');q.click('[data-guia=x]');q.click('#atras')
        q.click('#abremenu');foto('menu');r=q.evaluate("(()=>{const c=$('#cajones').getBoundingClientRect();return[c.top,c.bottom,innerHeight,$('#cajones').scrollHeight-$('#cajones').clientHeight,document.documentElement.scrollWidth-innerWidth]})()");print(ve,w,r);assert r[0]>=0 and r[1]<=r[2]+1 and r[4]<=0
        for i in q.evaluate('SECC.map(x=>x[0])'):
            if q.is_hidden('#cajones'):q.click('#abremenu')
            q.click(f'[data-ir={i}]');q.wait_for_timeout(60);t=q.evaluate(f"[$('#{i}').getBoundingClientRect().top,innerHeight,$('#abremenu b').textContent,SECC.find(x=>x[0]=='{i}')[1],$('#menu').getBoundingClientRect().top,innerHeight+scrollY>=document.documentElement.scrollHeight-4]")
            assert t[2]==t[3] and q.is_hidden('#cajones') and 50<t[0]<t[1]-60 and (t[0]<90 or t[5]) and abs(t[4])<1,(ve,w,i,t)
        foto('ficha');q.click('#abremenu');foto('menu-abajo');q.keyboard.press('Escape');assert q.is_hidden('#cajones')
        q.click('#abremenu');q.click('#ajustes');assert q.is_visible('#dlg');q.click('[data-cierra]')
        q.evaluate("fijo=false;scrollTo(0,0)");q.wait_for_timeout(100);assert q.inner_text('#abremenu b')=='Lo próximo';q.context.close()
    print('errores',err);assert not err;b.close()
