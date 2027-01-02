"""Botón SOS y teléfonos de asistencia, con datos inventados. Uso: python3 pruebas/prueba_asistencia.py carpeta_capturas"""
import sys,json,threading,http.server,functools,pathlib,datetime as D
from playwright.sync_api import sync_playwright
raiz=pathlib.Path(__file__).resolve().parent.parent;out=pathlib.Path(sys.argv[1]);out.mkdir(exist_ok=True)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=str(raiz)));threading.Thread(target=s.serve_forever,daemon=True).start()
H=D.date.today();dia=lambda n:(H-D.timedelta(n)).isoformat();U=f'http://127.0.0.1:{s.server_port}/'
def datos(cia,tel='',ini=60,fin=-305):
    return dict(vehiculos=[dict(id='coche',n='Peugeot 406',mat='0000 XXX'),dict(id='moto',n='Yamaha X-MAX 300')],seguros=[dict(id='s'+v,v=v,cia=cia,mod='Terceros',ini=dia(ini),fin=dia(fin),pol='INVENTADA-1',tit='Persona inventada',tel=tel) for v in('coche','moto')] if cia else [],revisiones=[dict(id='r1',v='coche',pz='aceite',q='Aceite',f=dia(20)),dict(id='r2',v='moto',pz='aceite',q='Aceite',f=dia(20))],avisos=[],compras=[],partes=[],multas=[])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);err=[]
    def pag(d,ve='coche',w=412,zona='Europe/Madrid',h=870):
        q=b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce',timezone_id=zona).new_page();q.on('pageerror',lambda e:err.append(str(e)))
        q.add_init_script('const D='+json.dumps(d)+';if(!localStorage.getItem("garaje-vehiculos"))for(const k in D)localStorage.setItem("garaje-"+k,JSON.stringify(Object.fromEntries(D[k].map(x=>[x.id,x]))))')
        q.goto(U+'?v='+ve);q.wait_for_function("window.ESCENA&&ESCENA.vista()&&document.querySelector('#carga').hidden",timeout=90000);return q
    tel=lambda q:q.evaluate("[...document.querySelectorAll('#dlg a[href^=\"tel:\"]')].map(a=>a.getAttribute('href').slice(4))")
    LD=datos('LINEA DIRECTA Aseguradora')
    for ve,w,zona,bien in(('coche',412,'Europe/Madrid',['919180180','+80012012380','+34919180180','112']),('coche',412,'Europe/Paris',['+80012012380','+34919180180','919180180','112']),('coche',320,'Europe/Paris',None),('moto',412,'Europe/Madrid',['919181181','+80012012380','+34919181181','112']),('coche',1440,'Europe/Paris',None)):
        q=pag(LD,ve,w,zona);q.screenshot(path=str(out/f'{ve}-{w}-portada.png'));q.click('#sos');t=tel(q);print(ve,w,zona,t);assert not bien or t==bien
        assert q.evaluate("$('#dlg').scrollWidth<=$('#dlg').clientWidth&&[...document.querySelectorAll('.num')].every(a=>a.scrollWidth<=a.clientWidth&&a.offsetHeight>=44)&&document.documentElement.scrollWidth<=innerWidth")
        assert q.evaluate("[...document.querySelectorAll('.num')].every(a=>{const x=a.children[0].getBoundingClientRect(),y=a.children[1].getBoundingClientRect();return x.right<=y.left+1||x.bottom<=y.top+3})"),'número y texto montados'
        assert ('0000 XXX' in q.inner_text('#dlg'))==(ve=='coche') and 'INVENTADA-1' in q.inner_text('#dlg')
        q.screenshot(path=str(out/f"{ve}-{w}-{zona[7:]}.png"));q.click('#dlg [data-cierra]');assert not q.is_visible('#dlg')
        q.click('#seguro [data-sos]');assert q.is_visible('.asis');q.context.close()
    # Otra compañía: con teléfono anotado, sin él, sin seguro y con el seguro vencido
    for n,d,bien,frase in(('otra',datos('Compañía','Tel. 900 000 000'),['900000000','112'],'Anotado en su seguro'),('sin-telefono',datos('Compañía'),['112'],'No hay teléfono'),('sin-seguro',datos(''),['112'],'ningún seguro anotado'),('vencido',datos('Línea Directa',ini=400,fin=35),['919180180','+80012012380','+34919180180','112'],'no está en vigor'),('repetido',datos('Línea Directa','0034 919180180'),['919180180','+80012012380','+34919180180','112'],'24 horas')):
        q=pag(d);q.click('#sos');t=tel(q);print(n,t);assert t==bien and frase in q.inner_text('#dlg');q.screenshot(path=str(out/f'{n}.png'));q.context.close()
    # Sin conexión: la copia guardada trae también este archivo
    q=pag(LD);q.evaluate("navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(()=>1)");q.wait_for_function("caches.keys().then(async l=>l.length&&!!(await (await caches.open(l[0])).match('asistencia.js?v=1'))&&!!(await (await caches.open(l[0])).match('./')))",timeout=60000)
    q.reload();q.wait_for_function("!!navigator.serviceWorker.controller");q.context.set_offline(True);s.shutdown();q.reload();q.wait_for_function("window.ESCENA&&ESCENA.vista()",timeout=90000);q.click('#sos');assert len(tel(q))==4;print('sin conexión: bien')
    print('errores',err);assert not err;b.close()
