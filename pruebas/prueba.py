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
    r=q.evaluate("[DATOS.revisiones.todas().length,DATOS.avisos.una('a-c-aceite').hecho,DATOS.avisos.todas().filter(a=>a.pz=='aceite'&&!a.hecho).length,DATOS.vehiculos.una('coche').km]");print('hecho:',n,r);assert r[0]==n+1 and r[1] and r[2]==1 and r[3]=='352000'
    q.evaluate("forma('revisiones',{id:'r-x',pz:'itv',q:'ITV',f:'2027-01-08'},true)");q.select_option('[name=res]','Favorable');q.click('dialog .pri')
    r=q.evaluate("DATOS.avisos.todas().filter(a=>a.v=='coche'&&a.pz=='itv'&&!a.hecho).map(a=>a.f)");print('itv:',r);assert r==['2028-01-08']
    # Fechas con calendario: día completo o solo el mes; una guardada solo con el mes se conserva.
    q.evaluate("forma('avisos',{id:'a-mes',pz:'aceite',q:'Con mes',f:'2027-08'},true)");assert q.get_attribute('dialog [name=f]','type')=='month' and q.input_value('dialog [name=f]')=='2027-08';foto(q,'m-fecha');q.click('dialog .pri');assert q.evaluate("DATOS.avisos.una('a-mes').f")=='2027-08'
    q.evaluate("forma('avisos',DATOS.avisos.una('a-mes'))");q.click('dialog [data-solomes]');assert q.get_attribute('dialog [name=f]','type')=='date' and q.input_value('dialog [name=f]')=='2027-08-01';q.fill('dialog [name=f]','2027-08-15');q.evaluate("document.querySelector('#dlg form').requestSubmit()");assert q.evaluate("DATOS.avisos.una('a-mes').f")=='2027-08-15';q.evaluate("DATOS.avisos.quita('a-mes');dibuja()")
    assert q.evaluate("Object.values(CAMPOS).every(C=>C.c.filter(x=>x[2]=='fecha').length)")
    # Precios estimados: van en las notas, se leen y se cambian; búsquedas con el vehículo; lo que está por comprar no suma.
    q.evaluate("cambia('coche',1)");q.wait_for_function("ESCENA.vista()=='coche'",timeout=90000);q.evaluate("forma('compras',{id:'c-pre',pz:'frenos',est:'Por comprar',f:'2026-12-28'},true)")
    q.fill('dialog [name=q]','Cambiar las pastillas de freno');u=q.get_attribute('dialog [data-bus=a]','href');assert u=='https://www.autodoc.es/search?keyword=pastillas%20de%20freno%20Peugeot%20406',u;assert 'pastillas%20de%20freno' in q.get_attribute('dialog [data-bus=t]','href')
    foto(q,'m-precios');q.fill('dialog [name=eu]','35,5');q.fill('dialog [name=pt]','90');q.fill('dialog [name=nota]','Eje delantero');q.select_option('dialog [name=est]','Por comprar');q.fill('dialog [name=f]','2026-12-20');q.click('dialog .pri')
    r=q.evaluate("DATOS.compras.una('c-pre')");assert r['nota']=='Estimado: taller 90 €\nEje delantero' and r['est']=='Por comprar' and 'pt' not in r,r
    t=q.evaluate("filaC(DATOS.compras.una('c-pre'))");assert 'taller, unos 90,00' in t and 'autodoc.es' in t and 'Estimado: taller 90 €' not in t,t
    q.evaluate("forma('compras',DATOS.compras.una('c-pre'))");assert q.input_value('dialog [name=pt]')=='90' and q.input_value('dialog [name=nota]')=='Eje delantero';q.fill('dialog [name=pt]','');q.click('dialog .pri');assert q.evaluate("DATOS.compras.una('c-pre').nota")=='Eje delantero'
    q.evaluate("forma('avisos',{id:'a-pre',pz:'frenos',q:'Frenos'},true)");q.fill('dialog [name=pp]','40');q.fill('dialog [name=pt]','110');q.click('dialog .pri');assert q.evaluate("DATOS.avisos.una('a-pre').nota")=='Estimado: pieza 40 €, taller 110 €';foto(q,'m-estimado',True)
    q.evaluate("DATOS.avisos.quita('a-pre');DATOS.compras.quita('c-pre');dibuja()")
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
    q.evaluate("formaLava('')");q.fill('dialog [name=f]',q.evaluate(dia+"(40)"));q.click('dialog .pri');assert q.evaluate("sinLavar()==40&&avisos().filter(a=>a.lav&&nivel(a)==2).length==1&&ESCENA.sucio('coche')>.5&&estado('carroceria').c=='ambar'");foto(q,'m-sucio');assert q.evaluate("aspecto().l");q.click('[data-va=luna]');q.wait_for_function('scrollY<2',timeout=60000);q.wait_for_timeout(600);foto(q,'m-luna');assert 'guarro' in q.inner_text('#tar');q.click('#tar');assert q.is_visible('dialog .tipos');q.click('[data-cierra]');q.evaluate('va(null,1)');q.locator('#lavado').screenshot(path=str(out/'m-lavado.png'))
    assert q.evaluate("[iso(unMes('2027-01-31')),iso(unMes('2028-01-31')),iso(unMes('2026-12-15'))].join()")=='2027-02-28,2028-02-29,2027-01-15'
    q.locator('[data-lava]:visible',has_text='Anotar lavado').first.click();q.click('dialog .tipos label:nth-of-type(2)');q.click('dialog .pri');assert q.evaluate("sinLavar()==0&&lavados('lavado-dentro').length==1&&!avisos().some(a=>a.lav)&&ESCENA.sucio('coche')==0")
    assert q.evaluate("revs().length")==n and q.evaluate("estado('otros').r.every(r=>!esLav(r))")
    q.evaluate("formaLava(lavados('lavado-fuera')[0].id)");q.click('dialog [data-borra]');q.click('dialog [data-borra]');assert q.evaluate("sinLavar()")==40
    # Animación: arranca, ensucia de espuma y termina limpia; en la moto no se pregunta el tipo.
    k=pag(412,870,'moto',mov='no-preference',**M);k.evaluate("DATOS.revisiones.pon({id:'l-p',v:'moto',pz:'lavado-fuera',q:'Lavado de la moto',f:"+dia+"(75)});dibuja()");k.evaluate("formaLava('')");assert k.locator('dialog [name=tipo]').count()==0;k.click('dialog .pri');assert k.evaluate("ESCENA.lavando()&&sinLavar()==0")
    k.wait_for_timeout(1500);foto(k,'m-moto-lavando');k.wait_for_function("!ESCENA.lavando()",timeout=90000);k.wait_for_timeout(600);foto(k,'m-moto-limpia');k.context.close()
    # Lluvia, con respuestas simuladas de Open-Meteo. caso: {días atrás: [mm de cada hora desde las 6]}.
    import time
    def cielo(q,caso,modo='bien'):
        def r(x):
            visto.append(x.request.url)
            if modo=='sinred':return x.abort()
            if modo=='mala':return x.fulfill(content_type='application/json',headers={'access-control-allow-origin':'*'},body='{"hourly":{"time":[1],"rain":["x"]}}')
            if modo=='400':return x.fulfill(status=400,content_type='application/json',headers={'access-control-allow-origin':'*'},body='{"error":true,"reason":"prueba"}')
            o=-time.timezone;h0=(int(time.time())+o)//86400*86400-o;t=[h0-91*86400+i*3600 for i in range(92*24)];a=[0]*len(t)
            for n,l in caso.items():
                for i,v in enumerate(l):a[(91-n)*24+1+i]=v
            x.fulfill(content_type='application/json',headers={'access-control-allow-origin':'*'},body=json.dumps({'utc_offset_seconds':o,'hourly':{'time':t,'rain':a,'showers':[0]*len(t)}}))
        q.route('https://api.open-meteo.com/**',r)
    F=[4,8,5,1];C=[.3,.2,.1];lug="DATOS.revisiones.pon({id:'g-p',v:'coche',pz:'lugar-lluvia',q:'Lugar para la lluvia',ta:'Villa Prueba',f:'2026-01-01',nota:'10.12;-20.34'});"
    def lluvia(n,caso,modo='bien',sitio=True,mov='reduce',ve='coche',w=412):
        visto.clear();k=pag(w,870,ve,mov=mov,**(M if w<900 else {}));cielo(k,caso,modo);k.evaluate(f"DATOS.revisiones.pon({{id:'l-q',v:ve,pz:'lavado-fuera',q:'x',f:{dia}({n})}});"+(lug if sitio else '')+"dibuja()");k.wait_for_timeout(900)
        if sitio and modo=='bien' and ve=='coche':k.wait_for_function('LLUVIA.guardado().t>0',timeout=30000);k.wait_for_timeout(200)
        return k
    visto=[];base=lambda k:k.evaluate("[ESCENA.sucio('coche'),ESCENA.marcas('coche'),$('#lavado').innerText,!$('#llueve').hidden,avisos().some(a=>a.lav),sinLavar()]")
    k=lluvia(45,{});seco=base(k);foto(k,'ll-seco');print('seco:',seco[:2],visto[:1]);assert 'Sin lluvia desde' in seco[2] and seco[1]==0 and not seco[3] and seco[4] and len(visto)==1 and 'latitude=10.12&longitude=-20.34' in visto[0]
    k.evaluate("dibuja();dibuja()");k.wait_for_timeout(300);assert len(visto)==1;k.context.close()
    k=lluvia(45,{3:F});x=base(k);foto(k,'ll-fuerte');k.locator('#lavado').screenshot(path=str(out/'ll-fuerte-panel.png'));print('fuerte:',x);assert .05<x[0]<seco[0]*.6 and 'llovió fuerte: 18 mm' in x[2] and x[4] and x[5]==45 and not x[3];k.context.close()
    k=lluvia(20,{2:C,5:C,9:C});x=base(k);foto(k,'ll-chispeo');k.locator('#lavado').screenshot(path=str(out/'ll-chispeo-panel.png'));print('chispeo:',x);assert x[0]>k.evaluate("LLUVIA.grado(20)") and x[1]==1 and 'chispeó: 0,6 mm' in x[2] and not x[4];k.context.close()
    k=lluvia(45,{12:F,6:[1,2,1],2:C,0:[.4]});x=base(k);foto(k,'ll-mezcla');print('mezcla:',x);assert x[3] and 'Hoy ha chispeado: 0,4 mm' in x[2] and 'llovió fuerte' in x[2] and x[1]>.5
    # Sin red después: vale lo guardado. Con otro lugar: no se aprovecha lo del anterior.
    k.unroute('https://api.open-meteo.com/**');cielo(k,{},'sinred');k.evaluate("(()=>{const s=LLUVIA.guardado();s.t-=2*864e5;dibuja()})()");k.wait_for_timeout(300);y=base(k);assert y[0]==x[0] and 'Consultados hace 2 días' in y[2];k.evaluate("DATOS.revisiones.pon({...DATOS.revisiones.una('g-p'),nota:'1.00;2.00'});dibuja()");assert 'Todavía no hay datos' in base(k)[2] and base(k)[1]==0;k.context.close()
    err0=len(err)
    for modo in('sinred','mala','400'):
        k=lluvia(45,{3:F},modo);x=base(k);assert x[0]==seco[0] and 'Todavía no hay datos de lluvia' in x[2],(modo,x);k.context.close()
    print('avisos de red esperados:',err[err0:]);assert all('Failed to load resource' in e for e in err);err.clear()
    k=lluvia(45,{3:F},sitio=False);x=base(k);foto(k,'ll-sinlugar');assert x[0]==seco[0] and not visto and '¿Que también cuente la lluvia?' in x[2]
    # Elegir lugar buscando y mudarse: cada día usa el suyo; las coordenadas salen con dos decimales.
    k.route('https://geocoding-api.open-meteo.com/**',lambda r:r.fulfill(content_type='application/json',headers={'access-control-allow-origin':'*'},body='{}' if 'nada' in r.request.url else '{"results":[{"name":"Villa <b>","admin1":"Uno","country":"Dos","latitude":11.98765,"longitude":-3.12345}]}'))
    k.click('[data-lugar]');k.fill('[name=q]','nada');k.click('#buscar .pri');k.wait_for_function("/No se ha encontrado/.test($('#lugmal').textContent)");k.fill('[name=q]','villa');k.click('#buscar .pri');k.wait_for_selector('#halla button');foto(k,'ll-lugar');k.click('#halla button');k.wait_for_timeout(500);assert 'latitude=11.99&longitude=-3.12' in visto[0] and k.evaluate("lugares()[0].n")=='Villa <b>' and 'llovió fuerte' in base(k)[2]
    visto.clear();k.evaluate("DATOS.revisiones.pon({id:'g-2',v:'coche',pz:'lugar-lluvia',ta:'Otra',f:"+dia+"(5),nota:'-33.50;7.00'});dibuja()");k.wait_for_timeout(2500);assert len(visto)==2,visto;assert k.evaluate("revs().every(r=>r.pz!='lugar-lluvia')")
    k.click('[data-lugar]');k.locator('[data-quitalugar]').first.click();assert k.evaluate('lugares().length')==1;k.click('[data-cierra]');k.context.close()
    k=lluvia(20,{2:F},ve='moto');assert not visto and abs(k.evaluate("ESCENA.sucio('moto')-LLUVIA.grado(20)"))<1e-9 and 'lluvia' not in k.inner_text('#lavado').lower();k.context.close()
    k=lluvia(30,{0:F},mov='no-preference',w=1440);assert base(k)[3];k.wait_for_timeout(9000);foto(k,'ll-hoy-1440');k.context.close()
    assert q.evaluate("[[.1,.1],[1,.5],[2,2],[14,3],[15,1],[8,7]].map(LLUVIA.tipo).join()")==',chispeo,moderada,moderada,fuerte,fuerte'
    # Enlace: plegado si hay conexión, con un código que dice exactamente el enlace; pedido solo si falta.
    q.route('https://script.google.com/**',lambda r:r.fulfill(content_type='application/json',body='{"ok":false,"error":"prueba"}'))
    assert q.evaluate("DATOS.conecta('x#enlace='+encodeURIComponent('https://script.google.com/macros/s/prueba/exec|clave_de_mentira_para_pruebas'))");q.evaluate("conexion()");assert q.locator('#enl').count()==0 and not q.locator('#qr').is_visible()
    q.click('#otro summary');q.wait_for_selector('#qr svg');q.locator('#qr').screenshot(path=str(out/'qr.png'));import cv2;assert cv2.QRCodeDetector().detectAndDecode(cv2.imread(str(out/'qr.png')))[0]==q.evaluate('DATOS.enlace()');q.click('[data-cierra]')
    # «LÁVAME GUARRO»: solo al mes, solo en el coche y solo si la lluvia no se ha llevado el polvo.
    l=pag(412,870,'coche',**M);l.evaluate("lavados().forEach(r=>DATOS.revisiones.quita(r.id));lugares().forEach(r=>DATOS.revisiones.quita(r.id));DATOS.revisiones.pon({id:'l-g',v:'coche',pz:'lavado-fuera',q:'Lavado',f:"+dia+"(20)});dibuja()");assert not l.evaluate('aspecto().l') and l.locator('[data-va=luna]').count()==0
    l.evaluate("DATOS.revisiones.pon({id:'l-g',v:'coche',pz:'lavado-fuera',q:'Lavado',f:"+dia+"(33)});dibuja()");assert l.evaluate('aspecto().l')
    assert l.evaluate("(()=>{const o=LLUVIA.datos;LLUVIA.datos=()=>({[LLUVIA.resta(1)]:[30,9]});const r=aspecto().l;LLUVIA.datos=o;return r})()")==False
    l.evaluate("cambia('moto',1)");assert not l.evaluate('aspecto().l');l.context.close()
    l=pag(412,870,'coche',mov='no-preference');l.evaluate("DATOS.revisiones.pon({id:'l-g',v:'coche',pz:'lavado-fuera',q:'Lavado',f:"+dia+"(33)});dibuja()");l.click('[data-va=luna]');l.wait_for_function("sel=='luna'",timeout=60000);l.context.close()
    # La escena no se mueve sola a ninguna pieza; al acercarse aparece la flecha y devuelve la vista entera.
    k=pag(412,870,'coche',mov='no-preference');k.wait_for_timeout(7000);assert k.evaluate('sel')is None and k.is_hidden('#atras');k.click('[data-ve=moto]');k.wait_for_function("ESCENA.vista()=='moto'",timeout=90000);assert k.evaluate('sel')is None;k.context.close()
    for w in(320,412,1440):
        for ve in('coche','moto'):
            q=pag(w,800,ve);o=q.evaluate('document.documentElement.scrollWidth-innerWidth');assert o<=0,(w,o)
            if w!=320:foto(q,f'{ve}-{w}')
    q=pag(412,870,'coche',False,**M);foto(q,'m-vacio');q.click('[data-conecta]');assert q.locator('#enl').is_visible() and q.locator('#otro').count()==0;foto(q,'m-conecta')
    c=b.new_context();x=c.new_page();x.add_init_script("HTMLCanvasElement.prototype.getContext=()=>null;"+ini);x.goto(f'http://127.0.0.1:{s.server_port}/');x.wait_for_function("document.querySelector('#pan h2')");print('sin WebGL:',x.evaluate("document.querySelector('#pan h2').textContent"))
    print('errores:',err);assert not err;b.close()
