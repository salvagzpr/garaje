"""Crea el paquete independiente de cada coche, para que su dueño lo siga por su cuenta con cualquier IA. Sin matrículas ni datos.
Uso: python3 fuente/entregar.py carpeta_destino [--compartido] [coche…]   ->   mi-208.zip, mi-expert.zip… Explicación: docs/entregar.md
Con --compartido crea solo las carpetas 208/, expert/… para el repositorio de todos (docs/compartido.md)."""
import json,pathlib,re,shutil,subprocess,sys
raiz=pathlib.Path(__file__).resolve().parent.parent;comp='--compartido' in sys.argv;l=[x for x in sys.argv[1:] if x!='--compartido'];dest,cuales=pathlib.Path(l[0]).resolve(),l[1:]
lee=lambda n:(raiz/n).read_text(encoding='utf-8');E=raiz/'fuente/entrega'
CO={'208':('Mi 208','Peugeot 208','p208',['p208.mjs']),'expert':('Mi Expert','Peugeot Expert','expert',['expert.mjs','carga.mjs']),'berlingo':('Mi Berlingo','Citroën Berlingo','berlingo',['berlingo.mjs','carga.mjs']),'caddy':('Mi Caddy','Volkswagen Caddy','caddy',['caddy.mjs'])}
def una(t,a,b):
    assert t.count(a)==1,(t.count(a),a[:80]);return t.replace(a,b)
def bloque(t,ini):
    """Objeto {…} que empieza tras «ini», contando llaves fuera de las comillas."""
    i=t.index(ini)+len(ini)-1;n=0;q='';j=i
    while 1:
        c=t[j]
        if q:
            if c=='\\':j+=1
            elif c==q:q=''
        elif c in'\'"`':q=c
        elif c=='{':n+=1
        elif c=='}':
            n-=1
            if not n:return t[i:j+1]
        j+=1
sinv=lambda t:re.sub(r'(\.(?:js|glb|webp|png|woff2))\?v=\d+',r'\1',t)
for k in cuales or CO:
    N,T,M,fu=CO[k];d=dest/(k if comp else f'mi-{k}');shutil.rmtree(d,ignore_errors=True)
    for c in('modelos','vendor','fuente'):(d/c).mkdir(parents=True)
    def pon(n,t):(d/n).write_text(t,encoding='utf-8')
    h=una(una(sinv(lee(f'{k}/index.html')),'<base href="../">',''),'<!-- Generado por fuente/amigos.py a partir de index.html: no editar a mano. -->\n','')
    pon('index.html',una(h.replace(f'{k}/',''),'src="amigos.js"','src="coche.js"'))
    a=lee('amigos.js');es=lee('escena.js');ini='VEH=';veh=bloque(es,'VEH={');v3=sinv(bloque(veh,M+':{'))
    o=bloque(a,('\n%s:{'%k));i=a.index('const COCHES=');j=a.index('if(!P)return;P.dir=k;')
    pon('coche.js',f'// Todo lo propio de este coche. Lo que se cambie aquí cambia en toda la aplicación. Sin datos personales: la matrícula y los apuntes solo están en el dispositivo.\n(()=>{{\n// ve3d: modelo, sombra, cámara inicial, faros y colores {{material:[color, metalizado, rugosidad, barniz]}}\nconst P=window.PROPIO={o[:-1].rstrip()},\nve3d:{v3}}};\nP.dir=\'{k}\';// prefijo de los datos guardados: no cambiar'+a[j+len('if(!P)return;P.dir=k;'):])
    es=es.replace(ini+veh,'VEH={coche:PROPIO.ve3d}');es=una(es,'VEH.coche=VEH[P.id];','')
    pon('escena.js',re.sub(r'\n ?// Coches de los amigos[^\n]*','',sinv(es)))
    ap=una(sinv(lee('app.js')),"PROPIO.dir+'/sw.js',{scope:PROPIO.dir+'/'}","'sw.js'");pon('app.js',una(ap,'<a href="https://github.com/salvagzpr/garaje/blob/main/LICENCIAS.md">Créditos</a>.',"Aplicación de Salvador González, compartida para uso no comercial. "+("<a href=\"../\">Ver las de los demás</a> · " if comp else '')+'<a href="LICENCIAS.txt">Créditos y licencia</a>.'))
    for n in('cuentas.js','datos.js','mecanica.js','mugre.js','luces.js','mando.js','lluvia.js'):pon(n,sinv(lee(n)))
    s=lee('sw.js');i=s.index('const C=');j=s.index('// ---- Apertura')
    fij=['./','index.html','coche.js','app.js','cuentas.js','datos.js','escena.js','mecanica.js','mugre.js','luces.js','mando.js','lluvia.js','vendor/three.min.js','archivo.woff2',f'modelos/{M}.glb','cartel.webp','icono-192.png','manifest.json']
    s="// Permite instalar la aplicación, abrirla al instante y usarla sin cobertura.\n// En cada versión nueva, subir el número de C. FIJOS: todos los archivos que necesita.\n"+f"const C='mi-{k}-1',PREF='mi-{k}-',FIJOS={json.dumps(fij)};\n"+re.sub(r' Fuente y explicación: ops\S*','',s[j:]).replace('bloque común a todas las aplicaciones.','')
    pon('sw.js',s.replace("BASE=self.AMIGO?new URL('../',AQUI).href:AQUI",'BASE=AQUI'));assert 'AMIGO' not in (d/'sw.js').read_text()
    m=json.loads(lee(f'{k}/manifest.json'));m['id']='./'
    for x in m['icons']:x['src']=x['src'].split('?')[0]
    pon('manifest.json',json.dumps(m,ensure_ascii=False,indent=1))
    for n in('cartel.webp','icono-192.png','icono-512.png'):shutil.copy(raiz/k/n,d)
    shutil.copy(raiz/'archivo.woff2',d);shutil.copy(raiz/f'modelos/{M}.glb',d/'modelos')
    for n in('three.min.js','LICENSE-three.txt'):shutil.copy(raiz/'vendor'/n,d/'vendor')
    shutil.copy(raiz/'docs/OFL-Archivo.txt',d/'vendor/LICENSE-Archivo.txt');shutil.copy(E/'vista.py',d/'fuente')
    for n in[*fu,'kit.mjs','util.mjs','aligera.mjs']:shutil.copy(raiz/'fuente'/n,d/'fuente')
    propio=k in('expert','caddy')
    npm='`npm i three@0.188 three-mesh-bvh@0.10 delaunator@5 meshoptimizer@1 @gltf-transform/core@4 @gltf-transform/extensions@4 @gltf-transform/functions@4`'
    G=(f'El modelo se genera entero con código: en una carpeta aparte, copie `fuente/*.mjs`, instale {npm}, ejecute `node {fu[0]} grande.glb`, después `node aligera.mjs grande.glb {M}.glb`, y sustituya el de `modelos/`.' if propio else f'`fuente/{fu[0]}` parte de un modelo de Sketchfab que no va incluido (enlace en `LICENCIAS.txt`; se descarga con cuenta gratuita). Para cambios pequeños, es más fácil retocar `modelos/{M}.glb` con glTF Transform o Blender, o mover y ocultar piezas desde `escena.js`.')
    for n in(()if comp else('AGENTS.md','LEEME.txt')):
        t=(E/n).read_text(encoding='utf-8')
        for x,y in(('{N}',N),('{T}',T),('{K}',k),('{M}',M),('{G}',G),('{MAY}',f'{N.upper()} ({T})')):t=t.replace(x,y)
        pon(n,t)
    if not comp:pon('CLAUDE.md','Lea primero `AGENTS.md` y siga sus normas.\n\n@AGENTS.md\n')
    li=lee('LICENCIAS.md');orig=next((x for x in li.split('\n') if x.startswith(f'- `modelos/{M}.glb`')),'')
    pon('LICENCIAS.txt','Licencias\n\nRequired Notice: Copyright 2026 Salvador González (https://github.com/salvagzpr)\n\nAplicación creada por Salvador González y compartida con sus amigos para que la disfruten. Licencia PolyForm Noncommercial 1.0.0 <https://polyformproject.org/licenses/noncommercial/1.0.0>: puede usarla, cambiarla y compartirla, pero no con fines comerciales, y hay que conservar este aviso. El texto que vale es el de la licencia, '+('en ../LICENSE.md' if comp else 'en LICENSE.md')+'. Se entrega tal cual, sin garantía.\n\nModelo 3D: '+((re.sub(r'\[([^\]]+)\]\(([^)]+)\)',r'\1 <\2>',orig[2:].replace('`',''))+' Modificado: piezas, colores y simplificación. Hay que conservar esta autoría. La licencia es la que declara quien lo publicó; no se ha podido comprobar que toda la obra sea suya. Revíselo antes de un uso comercial.') if orig else 'propio, de Salvador González, con la misma licencia que la aplicación.')+f'\n\nvendor/three.min.js: three.js <https://threejs.org> y meshoptimizer <https://github.com/zeux/meshoptimizer>, licencia MIT (vendor/LICENSE-three.txt).\narchivo.woff2: tipografía Archivo, The Archivo Project Authors, SIL Open Font License 1.1 (vendor/LICENSE-Archivo.txt).\nLluvia: datos de Open-Meteo <https://open-meteo.com>.\n\nLas marcas {T.split()[0]} y las demás que aparezcan son de sus titulares; esta aplicación no tiene relación con ellas.\n')
    if comp:print(k);continue
    shutil.copy(E/'LICENSE.md',d)
    subprocess.run([sys.executable,'fuente/vista.py'],cwd=d,check=True)
    z=dest/f'mi-{k}.zip';z.unlink(missing_ok=True);shutil.make_archive(str(dest/f'mi-{k}'),'zip',dest,f'mi-{k}');print(z.name,round(z.stat().st_size/1e6,1),'MB')
