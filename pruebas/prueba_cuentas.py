"""Aceite, filtros y costes, con datos inventados. Uso: python3 pruebas/prueba_cuentas.py carpeta_capturas"""
import sys,json,threading,http.server,functools,pathlib,datetime as D
from playwright.sync_api import sync_playwright
raiz=pathlib.Path(__file__).resolve().parent.parent;out=pathlib.Path(sys.argv[1]);out.mkdir(exist_ok=True)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=str(raiz)));threading.Thread(target=s.serve_forever,daemon=True).start()
H=D.date.today();dia=lambda n:(H-D.timedelta(n)).isoformat();R=lambda i,v,pz,q,f,km='',eu='':dict(id=i,v=v,pz=pz,q=q,f=f,**({'km':km} if km else {}),**({'eu':eu} if eu else {}))
datos=dict(vehiculos=[dict(id='coche',n='Peugeot 406',km='110000',kmf=dia(130)),dict(id='moto',n='Yamaha X-MAX 300',km='20800',kmf=dia(660),fc=dia(660),kmc='20800')],
 revisiones=[R('r1','coche','motor','Puesta a punto',dia(980),'94000'),R('r2','coche','aceite','Aceite, filtro de aceite y filtro de aire',dia(130),'110000'),R('r3','coche','aceite','Filtro de gasóleo nuevo y aceite revisado',dia(20)[:7]),R('r4','coche','frenos','Frenos revisados',dia(20),'','40'),R('r5','coche','itv','ITV',dia(6)),
  R('m1','moto','aceite','Aceite y filtro',dia(790),'20015'),R('m2','moto','transmision','Aceite de transmisión',dia(790),'20015'),R('m3','moto','filtroaire','Filtro de aire y filtro del variador',dia(790),'20015'),R('m4','moto','papeles','Impuesto',dia(250),'','25.76')],
 avisos=[dict(id='a1',v='coche',pz='aceite',q='Aceite y filtros',f=(H+D.timedelta(235)).isoformat(),rep='12'),dict(id='a2',v='coche',pz='interior',q='Recolocar el filtro del habitáculo'),dict(id='a3',v='moto',pz='aceite',q='Aceite',km='25015',repkm='5000')],
 seguros=[dict(id='s1',v='coche',cia='Compañía',mod='Terceros',ini=dia(60),fin=(H+D.timedelta(305)).isoformat(),eu='300')],compras=[dict(id='c1',v='coche',pz='luces',q='Bombillas',f=dia(20),eu='37.40',est='Puesto'),dict(id='c2',v='coche',pz='frenos',q='Pastillas',f=dia(5),est='Por comprar'),dict(id='c3',v='coche',pz='otros',q='<b>Cadenas</b>',f=dia(9),est='Puesto')],partes=[],multas=[dict(id='x',v='coche',q='Multa',f=dia(9),eu='100',est='Pagada')])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);err=[]
    ini='const D='+json.dumps(datos)+';if(!localStorage.getItem("garaje-vehiculos"))for(const k in D)localStorage.setItem("garaje-"+k,JSON.stringify(Object.fromEntries(D[k].map(x=>[x.id,x]))))'
    def pag(ve,w=412):
        q=b.new_context(viewport={'width':w,'height':870},reduced_motion='reduce',device_scale_factor=1.5).new_page();q.on('pageerror',lambda e:err.append(str(e)));q.add_init_script(ini);q.goto(f'http://127.0.0.1:{s.server_port}/?v='+ve);q.wait_for_function("window.ESCENA&&ESCENA.vista()&&document.querySelector('#carga').hidden",timeout=90000);return q
    cap=lambda q,sel,n:q.locator(sel).screenshot(path=str(out/(n+'.png')))
    E=lambda q,x:q.evaluate(x)
    q=pag('coche');cap(q,'#cambios','coche-cambios');cap(q,'#costes','coche-costes')
    r=E(q,"CAMBIOS.coche.map(t=>[t.k,ultimo(t)?.id,proximo(t)?.id])");print(r);assert r==[['aceite','r2','a1'],['aire','r2','a1'],['gasoleo','r3',None],['habitaculo',None,None]],r
    r=E(q,"rodaje()");print(r);assert abs(r['r']-16000/850)<.01 and 112300<r['hoy']<112600
    t=E(q,"$('#tique').innerText");print(t);assert '377,40' in t and 'Faltan 5 precios' in t and '403,16' in t and 'Multa' not in t
    # Precio en la lista: se guarda, se ve la lectura y el total cambia; la lista no se mueve.
    i=q.locator('[data-cuesta="revisiones|r5"]');i.fill('1.250,50');i.press('Enter');assert E(q,"DATOS.revisiones.una('r5').eu")=='1250.5' and '1.627,90' in E(q,"$('#tique').innerText") and 'Anotado: 1.250,50 €' in E(q,"$('#costes').innerText")
    i.fill('abc');i.press('Enter');assert E(q,"DATOS.revisiones.una('r5').eu")=='1250.5' and 'Escriba solo la cifra' in E(q,"$('#costes').innerText");i.fill('');i.press('Enter');assert E(q,"'eu' in DATOS.revisiones.una('r5')")==False
    i.fill('0');i.press('Enter');assert E(q,"sinPrecio().length")==4
    assert E(q,"['85,50','85.50','1.250','1.250,50','12 €','x','','1,234'].map(cifra).join()")=='85.5,85.5,1250,1250.5,12,,,'
    assert '<b>Cadenas</b>' in E(q,"$('#costes').textContent")
    # Solo el aceite: el filtro de aire conserva su aviso.
    q.click('#cambios .cap [data-cambio=""]');cap(q,'#dlg','forma');q.fill('#fcam [name=km]','113.000');q.fill('#fcam [name=eu]','85,50');q.click('#fcam .pri')
    r=E(q,"[CAMBIOS.coche.slice(0,2).map(t=>[proximo(t).q,proximo(t).f,ultimo(t).f]),DATOS.avisos.una('a1').hecho,coche().km,revs().filter(r=>r.eu=='85.5').length]");print(r);assert r[0][0][0]=='Aceite y filtro de aceite' and r[0][1][0]=='Filtro de aire' and r[0][1][1]==datos['avisos'][0]['f'] and r[0][0][2]==H.isoformat() and r[0][1][2]==dia(130) and r[2]=='113000' and r[3]==1
    # Solo el plazo: no crea ningún cambio y cuenta desde el último.
    n=E(q,"revs().length");q.click('[data-cambio=gasoleo]');cap(q,'#dlg','forma-plazo');q.click('#soloplazo');assert 'cada cuántos' in E(q,"$('#cammal').textContent");q.fill('#fcam [name=m-gasoleo]','24');q.click('#soloplazo');r=E(q,"[revs().length,proximo(CAMBIOS.coche[2]).f,proximo(CAMBIOS.coche[1]).q]");print(r);assert r[0]==n and r[1][:4]==str(int(dia(20)[:4])+2) and r[2]=='Filtro de aire'
    # Un cambio antiguo solo completa el historial.
    n=E(q,"mio('avisos').filter(a=>!a.hecho).length");q.evaluate("formaCambio(['aceite'])");q.fill('#fcam [name=f]',dia(500));q.click('#fcam .pri');assert E(q,"mio('avisos').filter(a=>!a.hecho).length")==n and E(q,"ultimo(CAMBIOS.coche[0]).f")==H.isoformat()
    # Dos piezas distintas: dos apuntes, el coste una sola vez.
    q.evaluate("formaCambio(['aceite','habitaculo'])");q.fill('#fcam [name=eu]','50');q.click('#fcam .pri');assert E(q,"revs().filter(r=>r.eu=='50'||r.eu=='0').length")==3 and E(q,"proximo(CAMBIOS.coche[3]).est")=='Sí'
    q.evaluate("pieza('aceite')");assert q.locator('#dlg .pri[data-cambio]').count()==1;q.evaluate("$('#dlg').close()")
    # Moto: lo anterior a la compra no cuenta; por kilómetros hace falta la cifra del cuadro.
    q=pag('moto');cap(q,'#cambios','moto-cambios');cap(q,'#costes','moto-costes');t=E(q,"$('#cambios').innerText");print(t);assert 'faltan 4.215 km' in t and 'Actualícela' in t and E(q,"sinPrecio().length")==0 and E(q,"rodaje().r")==0
    q.evaluate("formaCambio(['aceite'])");q.click('#fcam .pri');assert 'Escriba los kilómetros' in E(q,"$('#cammal').textContent");q.fill('#fcam [name=km]','25100');q.click('#fcam .pri');assert E(q,"proximo(CAMBIOS.moto[0]).km")=='30100'
    q.click('[data-km]');q.fill('#dlg [name=km]','100');q.click('#dlg .pri');assert 'menos que los anotados' in E(q,"$('#kmmal').textContent");q.fill('#dlg [name=km]','25.900');q.click('#dlg .pri');assert E(q,"coche().km")=='25900'
    # Por comprar: enlace en las notas, búsqueda por tienda y Autodoc; «Ya lo he comprado».
    q.evaluate("DATOS.compras.pon({id:'z1',v:'moto',pz:'otros',q:'Tapones',ti:'AliExpress',est:'Por comprar',nota:'Estimado: pieza 7.39 €\\nAzules\\nhttps://es.aliexpress.com/item/1.html'});DATOS.compras.pon({id:'z2',v:'moto',pz:'otros',q:'Tapones azules',ti:'AliExpress',est:'Por comprar'});DATOS.compras.pon({id:'z3',v:'moto',pz:'otros',q:'Correa',est:'Por comprar',nota:'javascript:alert(1)'});dibuja()")
    r=E(q,"['z1','z2','z3'].map(i=>tienda(saca(DATOS.compras.una(i))))");print(r);assert r[0]==['https://es.aliexpress.com/item/1.html','Ver en AliExpress'] and r[1][0].endswith('wholesale-Tapones-azules.html') and 'autodoc' in r[2][0];cap(q,'section:has([data-comprado])','compras');assert 'https' not in E(q,"$('section:has([data-comprado])').innerText")
    q.click('[data-comprado=z1]');q.fill('#dlg [name=eu]','7,10');q.click('#dlg .pri');assert E(q,"DATOS.compras.una('z1').est+DATOS.compras.una('z1').eu")=='En casa, sin poner7.10'
    for w in(320,1440):
        for v in('coche','moto'):
            q=pag(v,w);assert E(q,'document.documentElement.scrollWidth-innerWidth')<=0,(w,v);E(q,"formaCambio(CAMBIOS[ve].map(t=>t.k))");assert E(q,"$('#dlg').scrollWidth-$('#dlg').clientWidth")<=0,(w,v);cap(q,'#dlg',f'forma-{v}-{w}')
    print('errores:',err);assert not err;b.close()
