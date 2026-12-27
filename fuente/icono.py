"""Genera icono-192.png e icono-512.png con los modelos 3D de la aplicación. Uso: python3 fuente/icono.py [carpeta_de_salida]
Morro del coche y de la moto, en oblicuo. Solo en el icono, la moto lleva la pantalla deportiva: baja y tintada en negro."""
import base64,functools,http.server,pathlib,sys,threading
from playwright.sync_api import sync_playwright
raiz=pathlib.Path(__file__).resolve().parent.parent;sale=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else raiz
# Encuadres: azimut, elevación, distancia, punto al que se mira, giro de la cámara y exposición
COCHE=dict(m=['modelos/406.glb'],az=-34,el=9,d=3.25,t=[-.10,.60,2.0],r=-9,x=.98)
MOTO=dict(m=['modelos/moto.glb'],az=33,el=6,d=2.3,t=[.0,.86,.6],r=9,x=1.5)
JS='''
const car=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);suelo.visible=mancha.visible=false;let g;
window.saca=async c=>{if(g)E.remove(g);g=new T.Group();for(const u of c.m)g.add((await car.loadAsync(u)).scene);E.add(g);g.updateMatrixWorld(true);const w=new T.Vector3();
 g.traverse(o=>{if(!o.isMesh)return;const n=o.material.name,m=(MAT[n]||MAT.negro)(),P=o.geometry.attributes.position,I=o.geometry.index;if(!o.geometry.attributes.color)m.vertexColors=false;if(n=='matricula')m.color.set(0xdfe6ea);o.material=m;
  let de='';for(let p=o;p;p=p.parent)de+=' '+p.name;const pun=i=>w.fromBufferAttribute(P,i).applyMatrix4(o.matrixWorld);
  if(n=='vidriohumo'&&/pantalla/.test(de)){const inv=o.matrixWorld.clone().invert(),a=new Float32Array(P.count*3);for(let i=0;i<P.count;i++){pun(i);const k=(w.y-.998)/.424;w.set(w.x*(1+.12*k),.998+(w.y-.998)*.50,.659+(w.z-.659)*.74).applyMatrix4(inv);a.set([w.x,w.y,w.z],i*3)}const q=P.clone();q.array=a;q.normalized=false;o.geometry.setAttribute('position',q);o.geometry.computeVertexNormals();o.material=new T.MeshPhysicalMaterial({color:0x020304,roughness:.3,specularIntensity:.13,side:T.DoubleSide,envMapIntensity:.13})}
  if(n=='plastico'&&/pantalla/.test(de))m.color.set(0x14171a);if(n=='pintura')m.color.set(0x78c3e6);
  if(n=='cromo'&&/coche/.test(de)&&I){const b=[];for(let i=0;i<I.count;i+=3){let d=0;for(let j=0;j<3;j++){pun(I.getX(i+j));if(Math.abs(w.x)<.085&&w.z>2.05&&w.y>.56&&w.y<.82)d++}if(!d)b.push(I.getX(i),I.getX(i+1),I.getX(i+2))}o.geometry.setIndex(b)}
  o.castShadow=o.receiveShadow=!o.material.transparent;if(o.material.transparent)o.renderOrder=3});
 R.setPixelRatio(1);R.setSize(1400,1400,false);C.aspect=1;C.updateProjectionMatrix();const a=c.az*RA,e=c.el*RA;C.position.set(c.t[0]+c.d*Math.sin(a)*Math.cos(e),c.t[1]+c.d*Math.sin(e),c.t[2]+c.d*Math.cos(a)*Math.cos(e));C.up.set(Math.sin(c.r*RA)*Math.cos(a),Math.cos(c.r*RA),-Math.sin(c.r*RA)*Math.sin(a));C.lookAt(...c.t);R.toneMappingExposure=c.x;R.shadowMap.needsUpdate=true;R.render(E,C);return cv.toDataURL()};window.listo=1'''
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
    def do_GET(s):
        if s.path!='/estudio':return super().do_GET()
        # Las luces y los materiales son los de la aplicación: el principio de escena.js.
        t=(raiz/'escena.js').read_text().split('// ---------- Modelos ----------')[0].replace('alpha:true','alpha:true,preserveDrawingBuffer:true')
        s.send_response(200);s.send_header('Content-Type','text/html; charset=utf-8');s.end_headers();s.wfile.write(('<canvas id="escena"></canvas><script type="module">'+t+JS+'</script>').encode())
def cartel(c,m):
    luz=lambda x,y,r,o=1:f'<circle cx="{x}" cy="{y}" r="{r}" fill="url(#g)" opacity="{o}"/>'
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs><linearGradient id="p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1b5c6d"/><stop offset="1" stop-color="#04141a"/></linearGradient><linearGradient id="k" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f1fcff"/><stop offset="1" stop-color="#5fb6d5"/></linearGradient><radialGradient id="g"><stop offset="0" stop-color="#fff"/><stop offset=".22" stop-color="#f0fbff" stop-opacity=".8"/><stop offset="1" stop-color="#c8efff" stop-opacity="0"/></radialGradient><clipPath id="i"><path d="M0 0H336L206 512H0Z"/></clipPath><clipPath id="d"><path d="M336 0H512V512H206Z"/></clipPath></defs>
<g clip-path="url(#i)"><rect width="512" height="512" fill="url(#p)"/><image href="{c}" {POS[0]}/>{''.join(luz(*l) for l in LUZ[0])}</g><g clip-path="url(#d)"><rect width="512" height="512" fill="url(#k)"/><image href="{m}" {POS[1]}/>{''.join(luz(*l) for l in LUZ[1])}</g><path d="M336 0L206 512" stroke="#fff" stroke-width="10"/></svg>'''
POS=['x="-58" y="-26" width="560" height="560"','x="86" y="-26" width="580" height="580"']
LUZ=[[(108,252,62),(108,252,26)],[(364,292,34,.9),(306,292,24,.8)]]
if __name__=='__main__':
    s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=str(raiz)));threading.Thread(target=s.serve_forever,daemon=True).start()
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        q=b.new_page();q.set_default_timeout(120000);q.on('pageerror',lambda e:print(e));q.goto(f'http://127.0.0.1:{s.server_port}/estudio');q.wait_for_function('window.listo');v=[q.evaluate('c=>saca(c)',c) for c in(COCHE,MOTO)]
        for n in(192,512):
            q=b.new_page(viewport={'width':n,'height':n});q.set_content('<style>body{margin:0}svg{display:block;width:100vw;height:100vh}</style>'+cartel(*v));q.wait_for_timeout(800);q.screenshot(path=str(sale/f'icono-{n}.png'))
        b.close()
