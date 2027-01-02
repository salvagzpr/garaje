"""Genera las páginas de los amigos a partir de index.html. Uso: python3 fuente/amigos.py   (tras cualquier cambio en index.html o en los modelos)"""
import re,json,pathlib
raiz=pathlib.Path(__file__).resolve().parent.parent;base=(raiz/'index.html').read_text()
COCHES={'208':dict(n='Mi 208',t='Peugeot 208',m='p208',c='#2c4a58',v=dict(suelo='#152932',fondo='#2c4a58',luz='#86a9b8',mut='#b3c9d1',pan='#12232b',sup='#1d3640',lin='#33525f',ac='#e8f1f4',sob='#12232b')),
 'expert':dict(n='Mi Expert',t='Peugeot Expert',m='expert',c='#6f5a3e',v=dict(suelo='#43351f',fondo='#6f5a3e',luz='#dcc8a6',mut='#dccdb8',pan='#24130f',sup='#3a211b',lin='#5d3a31',ac='#ffc22e',sob='#24130f')),
 'berlingo':dict(n='Mi Berlingo',t='Citroën Berlingo',m='berlingo',c='#2f5742',v=dict(suelo='#1a3226',fondo='#2f5742',luz='#94bfa3',mut='#b9d2c2',pan='#12221a',sup='#1d3529',lin='#355645',ac='#ffa36b',sob='#1a0f07')),
 'caddy':dict(n='Mi Caddy',t='Volkswagen Caddy',m='caddy',c='#6a3527',v=dict(suelo='#381a13',fondo='#6a3527',luz='#d9a08c',mut='#e6c8bd',pan='#23120d',sup='#381e17',lin='#5a3228',ac='#ffd166',sob='#23120d'))}
CAR=2  # versión de cartel.webp: subirla tras fuente/cartel.py
ES=(raiz/'escena.js').read_text();dist=lambda m:re.search(m+r':\{m:.*?ini:\{[^}]*?d:([\d.]+)',ES).group(1)
LADO=5.4  # metros que abarca el cartel, igual que en fuente/cartel.py
for k,c in COCHES.items():
    ver=re.search('modelos/'+c['m']+r'\.glb\?v=(\d+)',ES).group(1)
    d=raiz/k;d.mkdir(exist_ok=True);t=base
    def cam(a,b,n=1):
        global t
        assert t.count(a)>=1,(k,a);t=t.replace(a,b)
    cam('<html lang="es"><head><meta charset="utf-8">',f'<!-- Generado por fuente/amigos.py a partir de index.html: no editar a mano. -->\n<html lang="es" data-coche="{k}"><head><meta charset="utf-8"><base href="../">')
    # El botón SOS es solo del Garaje de Salvador: véase docs/asistencia.md
    t=re.sub(r'/\* SOS:.*?/\* Fin SOS \*/\n','',t,flags=re.S);t=re.sub(r'<button id="sos".*?</button>','',t);t=re.sub(r'<script defer src="asistencia\.js[^>]*></script>','',t)
    cam('<title>Garaje</title>',f"<title>{c['n']}</title>")
    t=re.sub(r'<meta name="description"[^>]*>',f'<meta name="description" content="Mantenimiento, lavados, ITV y seguro de su {c["t"]}, en 3D y guardado en su dispositivo."><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="{c["n"]}">',t)
    t=t.replace('#12323d"',c['c']+'"',1)
    cam('<link rel="manifest" href="manifest-logo.json"><script src="logo.js?v=1"></script>',f'<link rel="manifest" href="{k}/manifest.json">')
    t=t.replace('href="icono-192.png?v=4"',f'href="{k}/icono-192.png?v=1"')
    cam('/* Escenario */',':root[data-coche]{'+';'.join(f'--{a}:{b}' for a,b in c['v'].items())+'}\n/* Escenario */')
    cam('<script src="datos.js','<script src="amigos.js?v=5"></script><script src="datos.js')
    # Cartel: imagen del coche en su postura inicial, que se ve mientras baja el modelo
    cam('/* Escenario */','#cartel{position:absolute;pointer-events:none;max-width:none;transition:opacity .45s}#cartel~#carga{opacity:0}\n/* Escenario */')
    cam('aria-label="Vehículo en tres dimensiones"></canvas>',f'''aria-label="Vehículo en tres dimensiones"></canvas><img id="cartel" src="{k}/cartel.webp?v={CAR}" alt="" fetchpriority="high"><script>(()=>{{const e=document.querySelector('#escena'),i=document.querySelector('#cartel'),f=()=>{{const w=e.clientWidth,h=e.clientHeight,s=getComputedStyle(e),p=k=>parseFloat(s.getPropertyValue(k))||0,W=w-p('--der'),R=h-p('--arr')-p('--aba'),H=Math.max(R,h*.3),l={LADO}*H/(.5358984*{dist(c['m'])}*Math.max(.86,1.2*H/W));i.style.cssText+=`;width:${{l}}px;height:${{l}}px;left:${{(W-l)/2}}px;top:${{p('--arr')+R/2-l/2}}px`}};f();addEventListener('resize',f)}})()</script>''')
    cam('<link rel="modulepreload" href="vendor/three.min.js">',f'<link rel="preload" href="modelos/{c["m"]}.glb?v={ver}" as="fetch" crossorigin><link rel="modulepreload" href="vendor/three.min.js">')
    (d/'index.html').write_text(t)
    ic=lambda s,p:dict(src=f'icono-{s}.png?v=1',sizes=f'{s}x{s}',type='image/png',purpose=p)
    (d/'manifest.json').write_text(json.dumps(dict(name=c['n'],short_name=c['n'],id=f'/garaje/{k}/',start_url='./',scope='./',lang='es',display='standalone',background_color=c['c'],theme_color=c['c'],icons=[ic(192,'any'),ic(512,'any'),ic(512,'maskable')]),ensure_ascii=False,indent=1))
    (d/'sw.js').write_text(f"// Aplicación «{c['n']}»: usa el mismo servicio que Garaje, con su propia copia.\nself.AMIGO={{dir:'{k}',modelo:'modelos/{c['m']}.glb?v={ver}',cartel:'{k}/cartel.webp?v={CAR}'}};importScripts('../sw.js?v=1');\n")
    print(k,len(t))
