"""Uso: python3 pruebas/prueba.py copia.json carpeta_capturas. La copia se guarda desde la aplicación y no se sube."""
import sys,json,threading,http.server,functools,pathlib
from playwright.sync_api import sync_playwright
raiz=pathlib.Path(__file__).resolve().parent.parent;copia=json.load(open(sys.argv[1]));out=pathlib.Path(sys.argv[2]);out.mkdir(exist_ok=True)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=str(raiz)));threading.Thread(target=s.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);err=[]
    ini='const D='+json.dumps(copia)+';if(!localStorage.getItem("garaje-vehiculos"))for(const k in D)localStorage.setItem("garaje-"+k,JSON.stringify(Object.fromEntries(D[k].map(x=>[x.id,x]))))'
    def pag(w,h,ve,datos=True,mov='reduce',**k):
        q=b.new_context(viewport={'width':w,'height':h},reduced_motion=mov,**k).new_page();q.on('pageerror',lambda e:err.append(str(e)));q.on('console',lambda m:err.append(m.text) if m.type=='error' else None)
        if datos:q.add_init_script(ini)
        q.goto(f'http://127.0.0.1:{s.server_port}/?v='+ve,wait_until='domcontentloaded',timeout=90000);q.wait_for_function("window.ESCENA&&ESCENA.vista()&&document.querySelector('#carga').hidden",timeout=90000);return q
    foto=lambda q,n,t=False:q.screenshot(path=str(out/(n+'.jpg')),type='jpeg',quality=82,full_page=t)
    M=dict(device_scale_factor=1.5,is_mobile=True,has_touch=True)
    q=pag(412,870,'coche',**M);foto(q,'m-coche')
    # Todas las piezas y todos los pasos: la cámara debe acabar sin errores y los nodos citados deben existir.
    for ve in('coche','moto'):
        q.evaluate(f"cambia('{ve}',1)");q.wait_for_function(f"ESCENA.vista()=='{ve}'&&document.querySelector('#carga').hidden",timeout=90000)
        r=q.evaluate("""()=>{const m=MECANICA[ve],N=ESCENA.nodos(),mal=[];for(const p in VE[ve].pz){const z=m.pz[p];if(!z){mal.push(p);continue}va(p);for(const v of[z,...(z.pasos||[]).map(x=>x[1])]){for(const n of v.n||[]){const[a,k]=n.split('|');let ok=!!N[a];if(ok&&k){ok=false;N[a].traverse(o=>{if(o.isMesh&&o.material.name==k)ok=true})}if(!ok)mal.push(p+':'+n)}for(const k in v.abre||{})if(k.startsWith('q-')&&!(m.quita[k.slice(2)]&&N[k.slice(2)]))mal.push(p+':'+k)}if(z.pasos){empiezaGuia(p);z.pasos.forEach((_,i)=>paso(i));cierraGuia()}}va(null);return mal}""");print(ve,'referencias rotas:',r);assert not r
    q=pag(412,870,'coche',**M)
    n=q.evaluate("DATOS.revisiones.todas().length");q.evaluate("hecho(DATOS.avisos.una('a-c-aceite'))");q.fill('[name=km]','352000');q.click('dialog .pri')
    r=q.evaluate("[DATOS.revisiones.todas().length,DATOS.avisos.una('a-c-aceite').hecho,DATOS.avisos.todas().filter(a=>a.q=='Aceite y filtros'&&!a.hecho).length,DATOS.vehiculos.una('coche').km]");print('hecho:',n,r);assert r[0]==n+1 and r[1] and r[2]==1 and r[3]=='352000'
    q.evaluate("forma('revisiones',{id:'r-x',pz:'itv',q:'ITV',f:'2027-01-08'},true)");q.select_option('[name=res]','Favorable');q.click('dialog .pri')
    r=q.evaluate("DATOS.avisos.todas().filter(a=>a.v=='coche'&&a.pz=='itv'&&!a.hecho).map(a=>a.f)");print('itv:',r);assert r==['2028-01-08']
    # Compra nueva y «Ya está puesto»; parte y multa con aviso de plazo.
    q.click('[data-nueva="compras|"]');q.fill('[name=q]','Prueba');q.fill('[name=eu]','10,50');q.select_option('[name=pz]','luces');q.click('dialog .pri');r=q.evaluate("DATOS.compras.todas().find(x=>x.q=='Prueba')");print('compra:',r);assert r['eu']=='10.50' and r['est']=='En casa, sin poner' and r['pz']=='luces'
    q.click(f'[data-puesto="{r["id"]}"]');q.click('dialog .pri');assert q.evaluate(f"DATOS.compras.una('{r['id']}').est=='Puesto'&&DATOS.revisiones.todas().some(x=>x.q=='Prueba')")
    q.click('[data-nueva="multas|"]');q.fill('[name=q]','Aparcar mal');q.fill('[name=eu]','200');q.fill('[name=lim]','2027-01-15');q.click('dialog .pri');assert q.evaluate("avisos().some(a=>a.q=='Multa: Aparcar mal'&&nivel(a)==3)")
    q.click('[data-nueva="partes|"]');q.fill('[name=q]','Golpe');q.fill('[name=nov]','uno\ndos');q.click('dialog .pri');assert q.evaluate("document.querySelectorAll('.nov li').length")==2
    # Lavados: invitación sin datos, tipos independientes, aviso al mes exacto, dibujo y limpieza.
    dia="(n=>{const d=hoy();d.setDate(d.getDate()-n);return iso(d)})"
    q.evaluate("lavados().forEach(r=>DATOS.revisiones.quita(r.id));dibuja()");assert q.evaluate("sinLavar()===null&&!avisos().some(a=>a.lav)&&ESCENA.sucio('coche')==0") and 'primer lavado' in q.inner_text('#lavado')
    n=q.evaluate("revs().length");q.evaluate("formaLava('')");foto(q,'m-anota-lavado');assert q.input_value('dialog [name=f]')==q.evaluate("iso(new Date())")
    q.click('dialog .tipos label:nth-of-type(1)');q.click('dialog .pri');assert q.is_visible('#lavmal')
    q.click('dialog .tipos label:nth-of-type(3)');q.fill('dialog [name=f]',q.evaluate(dia+"(40)"));q.click('dialog .pri');assert q.evaluate("sinLavar()===null&&lavados('lavado-fondo').length==1&&!avisos().some(a=>a.lav)")
    q.evaluate("formaLava('')");q.fill('dialog [name=f]',q.evaluate(dia+"(40)"));q.click('dialog .pri');assert q.evaluate("sinLavar()==40&&avisos().filter(a=>a.lav&&nivel(a)==2).length==1&&ESCENA.sucio('coche')>.5&&estado('carroceria').c=='ambar'");foto(q,'m-sucio');q.locator('#lavado').screenshot(path=str(out/'m-lavado.png'))
    assert q.evaluate("[iso(unMes('2027-01-31')),iso(unMes('2028-01-31')),iso(unMes('2026-12-15'))].join()")=='2027-02-28,2028-02-29,2027-01-15'
    q.locator('[data-lava]:visible',has_text='Anotar lavado').first.click();q.click('dialog .tipos label:nth-of-type(2)');q.click('dialog .pri');assert q.evaluate("sinLavar()==0&&lavados('lavado-dentro').length==1&&!avisos().some(a=>a.lav)&&ESCENA.sucio('coche')==0")
    assert q.evaluate("revs().length")==n and q.evaluate("estado('otros').r.every(r=>!esLav(r))")
    q.evaluate("formaLava(lavados('lavado-fuera')[0].id)");q.click('dialog [data-borra]');q.click('dialog [data-borra]');assert q.evaluate("sinLavar()")==40
    # Animación: arranca, ensucia de espuma y termina limpia; en la moto no se pregunta el tipo.
    k=pag(412,870,'moto',mov='no-preference',**M);k.evaluate("DATOS.revisiones.pon({id:'l-p',v:'moto',pz:'lavado-fuera',q:'Lavado de la moto',f:"+dia+"(75)});dibuja()");k.evaluate("formaLava('')");assert k.locator('dialog [name=tipo]').count()==0;k.click('dialog .pri');assert k.evaluate("ESCENA.lavando()&&sinLavar()==0")
    k.wait_for_timeout(1500);foto(k,'m-moto-lavando');k.wait_for_function("!ESCENA.lavando()",timeout=90000);k.wait_for_timeout(600);foto(k,'m-moto-limpia');k.context.close()
    # Enlace: plegado si hay conexión, con un código que dice exactamente el enlace; pedido solo si falta.
    q.route('https://script.google.com/**',lambda r:r.fulfill(content_type='application/json',body='{"ok":false,"error":"prueba"}'))
    assert q.evaluate("DATOS.conecta('x#enlace='+encodeURIComponent('https://script.google.com/macros/s/prueba/exec|clave_de_mentira_para_pruebas'))");q.evaluate("conexion()");assert q.locator('#enl').count()==0 and not q.locator('#qr').is_visible()
    q.click('#otro summary');q.wait_for_selector('#qr svg');q.locator('#qr').screenshot(path=str(out/'qr.png'));import cv2;assert cv2.QRCodeDetector().detectAndDecode(cv2.imread(str(out/'qr.png')))[0]==q.evaluate('DATOS.enlace()');q.click('[data-cierra]')
    # Recorrido con movimiento
    k=pag(412,870,'coche',mov='no-preference');k.wait_for_function('sel',timeout=40000);k.click('[data-ve=moto]');k.wait_for_function("ESCENA.vista()=='moto'",timeout=90000);assert k.evaluate('reco');k.context.close()
    for w in(320,412,1440):
        for ve in('coche','moto'):
            q=pag(w,800,ve);o=q.evaluate('document.documentElement.scrollWidth-innerWidth');assert o<=0,(w,o)
            if w!=320:foto(q,f'{ve}-{w}')
    q=pag(412,870,'coche',False,**M);foto(q,'m-vacio');q.click('[data-conecta]');assert q.locator('#enl').is_visible() and q.locator('#otro').count()==0;foto(q,'m-conecta')
    c=b.new_context();x=c.new_page();x.add_init_script("HTMLCanvasElement.prototype.getContext=()=>null;"+ini);x.goto(f'http://127.0.0.1:{s.server_port}/');x.wait_for_function("document.querySelector('#pan h2')");print('sin WebGL:',x.evaluate("document.querySelector('#pan h2').textContent"))
    print('errores:',err);assert not err;b.close()
