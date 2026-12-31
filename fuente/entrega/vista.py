"""Crea vista.html: la aplicación entera en un solo archivo, para verla con doble clic. Uso: python3 fuente/vista.py"""
import base64,json,pathlib,re
raiz=pathlib.Path(__file__).resolve().parent.parent
TIPO={'.js':'text/javascript','.glb':'model/gltf-binary','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.woff2':'font/woff2'}
lee=lambda n:(raiz/n).read_text(encoding='utf-8')
def dato(n,b=None):return f'data:{TIPO[pathlib.Path(n).suffix]};base64,'+base64.b64encode(b if b is not None else (raiz/n).read_bytes()).decode()
def recursos(t):  # imágenes, letras y modelos citados en el código
    return re.sub(r'''(["'(])((?:[\w-]+/)*[\w-]+\.(?:glb|webp|png|jpg|svg|woff2))(?:\?[\w=]*)?(?=["')])''',lambda m:m[1]+dato(m[2]) if (raiz/m[2]).exists() else m[0],t)
mods={}
def modulo(n):  # cada módulo se incrusta y los que importa se buscan por su nombre
    if n in mods:return
    mods[n]='';t=lee(n)
    if not n.startswith('vendor/'):
        def f(m):
            r=str((pathlib.PurePosixPath(n).parent/m[2]).as_posix()).split('?')[0];modulo(r);return m[1]+"'app/"+r+"'"
        t=recursos(re.sub(r'''(\bfrom\s*|\bimport\s*\(?\s*)["'](\./[^"']+)["']''',f,t))
    mods[n]=dato(n,t.encode())
h=lee('index.html');h=re.sub(r'<link rel="(?:modulepreload|preload|manifest)"[^>]*>','',h)
def guion(m):
    a,n=m[1],m[2].split('?')[0]
    if 'type="module"' in a:modulo(n);return f'<script type="module">import "app/{n}"</script>'
    if not (raiz/n).exists():return m[0]
    return f'<script{" defer" if "defer" in a else ""} src="{dato(n,recursos(lee(n)).encode())}"></script>'
h=re.sub(r'<script([^>]*?)\s+src="([^":]+)"[^>]*></script>',guion,recursos(h))
h=h.replace('</title>','</title><script type="importmap">'+json.dumps({'imports':{'app/'+k:v for k,v in mods.items()}})+'</script>',1)
(raiz/'vista.html').write_text(h,encoding='utf-8');print('vista.html',round(len(h)/1e6,1),'MB')
