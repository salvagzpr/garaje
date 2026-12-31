// Escena 3D: carga los modelos, mueve la cámara, abre el capó y deja ver la mecánica.
import * as T from './vendor/three.min.js';const {GLTFLoader,MeshoptDecoder}=T;
import {MECANICA} from './mecanica.js?v=4';import * as MUGRE from './mugre.js?v=7';import * as LUCES from './luces.js?v=1';
window.MECANICA=MECANICA;const cv=document.querySelector('#escena'),quieto=matchMedia('(prefers-reduced-motion: reduce)').matches;
const R=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true,powerPreference:'high-performance'});R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.shadowMap.autoUpdate=false;
const E=new T.Scene(),C=new T.PerspectiveCamera(30,1,.05,60),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),RA=Math.PI/180;
// ---------- Luz de estudio: paneles luminosos que se reflejan en la chapa ----------
{const s=new T.Scene();s.add(new T.Mesh(new T.SphereGeometry(20,24,16),new T.MeshBasicMaterial({color:0x27333a,side:T.BackSide})));
 const luz=(w,h,x,y,z,i,c=0xffffff)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
 luz(5,11,0,9,0,7);luz(2.2,9,-8,5.5,1,5,0xeaf6ff);luz(2.2,9,8,5.5,-1,4.5,0xfff4e6);luz(9,2,0,3.6,10,3.2);luz(9,1.6,0,4,-10,3);luz(26,26,0,-7,0,.16,0x8fa3ad);
 const p=new T.PMREMGenerator(R);E.environment=p.fromScene(s,.025).texture;p.dispose()}
const sol=new T.DirectionalLight(0xffffff,1.5);sol.position.set(2.4,5.5,2.2);sol.castShadow=true;sol.shadow.mapSize.set(1024,1024);Object.assign(sol.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:1,far:12});sol.shadow.bias=-.0006;sol.shadow.normalBias=.022;sol.shadow.radius=5;E.add(sol);
const suelo=new T.Mesh(new T.PlaneGeometry(14,14),new T.ShadowMaterial({opacity:.3}));suelo.rotation.x=-Math.PI/2;suelo.receiveShadow=true;E.add(suelo);
const mancha=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),r=g.createRadialGradient(64,64,4,64,64,62);r.addColorStop(0,'rgba(0,0,0,.85)');r.addColorStop(.45,'rgba(0,0,0,.55)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,128,128);const m=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.002;E.add(m);return m})();
// ---------- Materiales por nombre ----------
const std=(color,roughness,metalness=0,o={})=>new T.MeshStandardMaterial({color,roughness,metalness,vertexColors:true,...o}),chapa=(color,o={})=>new T.MeshPhysicalMaterial({color,metalness:.55,roughness:.36,clearcoat:1,clearcoatRoughness:.05,vertexColors:true,...o}),cris=(color,opacity,o={})=>new T.MeshPhysicalMaterial({color,roughness:.05,metalness:0,transparent:true,opacity,envMapIntensity:1.5,side:T.DoubleSide,depthWrite:false,...o});
const MAT={
 pintura:()=>chapa(0x9fd0e6,{metalness:.32,roughness:.34}),azul:()=>chapa(0x1d426b,{metalness:.4,roughness:.5,clearcoat:.42,clearcoatRoughness:.24}),
 plastico:()=>std(0x303438,.55),oscuro:()=>std(0x1a1d20,.5),negro:()=>std(0x14171a,.7),goma:()=>std(0x212427,.82),surco:()=>std(0x070809,1),grismate:()=>std(0x878d92,.45,.6),interior:()=>std(0x3a4045,.9),asientos:()=>std(0x4b5359,.95),techo:()=>std(0xb9bdbd,.95),salpicadero:()=>std(0x2a2f33,.8),madera:()=>std(0x33383c,.45),asiento:()=>std(0x2f3337,.72),costura:()=>std(0xb9bec2,.8),
 pinturanueva:()=>chapa(0xa81f2b),plastico2:()=>std(0x26292c,.62),carton:()=>std(0xa87f54,.92),maderaclara:()=>std(0xc9a06a,.85),maderaoscura:()=>std(0x7d5a38,.88),asiento2:()=>std(0x15181b,.95),raya:()=>std(0xb9bcbd,.9),moqueta:()=>std(0x2b2d2f,1),pino:()=>std(0xd9b67e,.82),testa:()=>std(0x9c7145,.95),veta:()=>std(0xa87c4a,.95),contrachapado:()=>std(0xb98d5a,.8),parkside:()=>std(0x477d14,.48),naranja:()=>std(0xdb6a1e,.7),saco:()=>std(0xb9ae98,.95),gris:()=>std(0x7d858a,.6),bici:()=>std(0x1f6f78,.35,.35),manta1:()=>std(0x8e2f2b,.98),manta2:()=>std(0xd0a24a,.98),manta3:()=>std(0x2f5f63,.98),
 cromo:()=>std(0xe4e9ec,.13,1),espejo:()=>std(0xcfd8dd,.04,1),reflector:()=>std(0xdfe5e8,.16,.95),fondopiloto:()=>std(0xb9a7a7,.3,.6),acero:()=>std(0xaeb4b8,.34,.95),aceroquemado:()=>std(0x9a8469,.4,.95),aluminio:()=>std(0x9ea4a7,.5,.8),fundicion:()=>std(0x4b4e50,.75,.5),llanta:()=>std(0x26292c,.34,.6),llantaplata:()=>std(0xc4cacd,.27,.9),disco:()=>std(0xb9bec1,.28,.95),pinza:()=>std(0x26292c,.5,.5),pastilla:()=>std(0x7d5b45,.9),muelle:()=>std(0x15181a,.4,.3),cobre:()=>std(0xb87345,.35,.9),laton:()=>std(0xc4a04c,.35,.9),
 escape:()=>std(0x2a2d30,.42,.4),radiador:()=>std(0x43494d,.6,.7),ceramica:()=>std(0xf3f0ea,.25),filtro:()=>std(0xe0a22e,.6),papel:()=>std(0xe9dcb8,.95),amarillo:()=>std(0xf2b705,.5),rojo:()=>std(0xc4261d,.5),verde:()=>std(0x2f9e5b,.5),azulclaro:()=>std(0x3f86c9,.5),blanco:()=>std(0xe3e6e6,.5),bateria:()=>std(0x202a33,.5),deposito:()=>std(0xe9ece6,.35,0,{transparent:true,opacity:.82}),liquido:()=>std(0xd94f8a,.3),
 vidrio:()=>cris(0xdfeaf0,.24),vidriohumo:()=>cris(0x8d9aa3,.34,{envMapIntensity:1}),vidriocoche:()=>cris(0xd5e4e2,.15,{envMapIntensity:1.15}),faro:()=>cris(0xf2f8fb,.22),rojovidrio:()=>chapa(0x8e0f12,{metalness:0,roughness:.18,emissive:0x5a0508,emissiveIntensity:.5}),ambar:()=>std(0xe87a12,.3,0,{emissive:0x6b2c00,emissiveIntensity:.4}),
 led:()=>std(0xffffff,.3,0,{emissive:0xe8f3ff,emissiveIntensity:1.6}),ledrojo:()=>std(0xff3b30,.3,0,{emissive:0xff2015,emissiveIntensity:1.1}),esfera:()=>std(0x0a0c0e,.25),pantallalcd:()=>std(0x9fb7c4,.3,0,{emissive:0x8fb0c4,emissiveIntensity:.5}),matricula:()=>new T.MeshStandardMaterial({color:0xffffff,roughness:.45,map:new T.CanvasTexture(document.createElement('canvas'))})};
const claro=c=>c.vertexColors;
// ---------- Modelos ----------
const VEH={coche:{m:['modelos/406.glb?v=4','modelos/motor.glb?v=2'],s:[2.7,5.6],ini:{az:-34,el:9,d:7.3,t:[0,.62,.02]},luz:{f:[.66,.635,2.06],t:[.66,.80,-2.30],c:0xffe6bd}},
 // Coches de los amigos (amigos.html): solo se ven en 3D. nl: placa holandesa, amarilla y sin número
 p208:{m:['modelos/p208.glb?v=4'],s:[2.6,4.9],ini:{az:-36,el:8,d:6.6,t:[0,.60,.05]},luz:{f:[.60,.735,1.95],t:[.66,.90,-1.72],c:0xfff3dc},col:{pintura:[0xf1f3f3,.05,.32],llantaplata:[0xcdd3d6,.45,.38]}},
 expert:{m:['modelos/expert.glb?v=4'],s:[2.9,5.6],ini:{az:-36,el:7,d:8.1,t:[0,.82,.05]},luz:{f:[.70,.842,2.16],t:[.82,.98,-2.17],c:0xffc22e,r:.10},nl:1,col:{pintura:[0x8e353c,.04,.62,.10],pinturanueva:[0x9c1c28,.12,.38,.7],faro:[0xfff0c4,0,.12],plastico:[0x5d6265,0,.72],asientos:[0x2b3a52,0,.95],cromo:[0xeef2f4,.4,.25],llantaplata:[0xcdd3d6,.45,.38]}},
 caddy:{m:['modelos/caddy.glb?v=2'],s:[2.8,5.4],ini:{az:-36,el:8,d:7.5,t:[0,.80,.05]},luz:{f:[.62,.78,2.14],t:[.76,.92,-1.95],c:0xfff0d4},col:{pintura:[0x5a6a75,.55,.30,.7],fondopiloto:[0xe2e4e3,.1,.3],rojovidrio:[0xb0151b,0,.2],plastico:[0x202428,0,.62],plastico2:[0x24292d,0,.55],cromo:[0xeef2f4,.4,.25],llantaplata:[0xc6cccf,.45,.36],asientos:[0xa3a5a6,0,.95],interior:[0x8d9092,0,.9],salpicadero:[0x3a3f45,0,.82]}},
 berlingo:{m:['modelos/berlingo.glb?v=4'],s:[2.7,5.1],ini:{az:-36,el:8,d:7.3,t:[0,.78,.03]},luz:{f:[.56,.712,1.98],t:[.74,.80,-1.93],c:0xffe6bd},col:{pintura:[0xb7b8ba,.5,.36],plastico:[0x34383c,0,.68],rojovidrio:[0x6b0c10,0,.18],interior:[0x26292c,0,.9],salpicadero:[0x33383c,0,.8],cromo:[0xeef2f4,.4,.25],llantaplata:[0xcdd3d6,.45,.38]}},moto:{m:['modelos/moto.glb?v=2'],s:[1.15,2.7],ini:{az:-62,el:7,d:4.35,t:[0,.68,-.02]}}};
if(window.PROPIO){const P=PROPIO;VEH.coche=VEH[P.id];MECANICA.coche={quita:{},pz:P.pz};MUGRE.mide([...P.ej,P.alto],P.z)}
const car=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder),hechos={};let act=null,id=null,sel=null,cada=()=>{},mueve=()=>{},mats='';
/** Matrícula. «1234 ABC», «M 1234 AB» o «12-AB-34»: si trae espacios o guiones se respeta como está escrita. */
/** Placas temporales españolas: rojas las de empresa (S y V), verdes las de particular (P), con letras blancas y sin franja azul. */
const temporal=t=>/^[SV] ?\d{4} ?[A-Z]{3}$/.test(t||'')?'#c4161f':/^P ?\d{4} ?[A-Z]{3}$/.test(t||'')?'#0d7a3e':'';
function placa(txt,ancho=.52,alto=.11,nl){const tm=temporal(txt);const c=document.createElement('canvas');c.width=520;c.height=Math.round(520*alto/ancho);const g=c.getContext('2d'),h=c.height,dos=alto/ancho>.5;g.fillStyle=tm||(nl?'#f3bd00':'#f4f5f3');g.fillRect(0,0,520,h);if(!tm){g.fillStyle='#1b4fae';g.fillRect(0,0,dos?62:44,h)}else{g.fillStyle='#eceeed';g.fillRect(478,0,42,h)}g.strokeStyle='#15181b';g.lineWidth=7;g.strokeRect(3,3,514,h-6);g.fillStyle='#15181b';g.textAlign='center';g.textBaseline='middle';if(tm)g.fillStyle='#fff';else{g.fillStyle='#f6c500';const x=dos?31:22,r=dos?15:11,y=h*.32;for(let i=0;i<12;i++){g.beginPath();g.arc(x+r*Math.sin(i*.5236),y-r*Math.cos(i*.5236),dos?2.4:1.8,0,7);g.fill()}g.fillStyle='#fff';g.font=`700 ${nl?19:dos?34:24}px Archivo,sans-serif`;g.fillText(nl?'NL':'E',x,h*.76);g.fillStyle='#15181b'}if(txt){const li=/[ -]/.test(txt),[a,b]=li?[txt,'']:[txt.slice(0,4),txt.slice(4)];if(dos){g.font='700 170px Archivo,sans-serif';g.fillText(a,285,h*.28);g.fillText(b,285,h*.74)}else{g.font='700 88px Archivo,sans-serif';const s=li?txt:a+' '+b,w=g.measureText(s).width,q=Math.min(1,(tm?420:440)/w);g.save();g.translate(tm?242:282,h*.54);g.scale(q,1);g.fillText(s,0,0);g.restore()}}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
/** Rótulos de la carrocería, dibujados con la letra de la página. */
const LET={PEUGEOT:['PEUGEOT','800 84px',.16,'#d9dddf'],CITROEN:['CITROËN','800 92px',.04,'#d9dddf'],Berlingo:['Berlingo','italic 600 104px',-.02,'#d9dddf'],PARKSIDE:['PARKSIDE','800 92px',.03,'#f2f4ef'],CADDY:['CADDY','800 96px',.05,'#e3e8ea'],LIFE:['LIFE','800 104px',.05,'#e3e8ea'],'19D':['1.9 D','800 100px',.02,'#d3d7d9'],208:['208','800 110px',.06,'#9aa1a5'],peu:['PEUGEOT','800 80px',.3,'#4a5054']};
function letrero(k){const[s,f,e,c]=LET[k]||[k,'700 90px',0,'#ddd'],o=document.createElement('canvas');o.width=512;o.height=112;const t=new T.CanvasTexture(o);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const di=()=>{const g=o.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,512,112);g.font=f.replace(/(\d+px)/,'$1 Archivo,sans-serif');g.letterSpacing=e+'em';g.textAlign='center';g.textBaseline='middle';const w=g.measureText(s).width,q=Math.min(1,500/w);g.translate(256,60);g.scale(q,1);g.fillStyle='#0008';g.fillText(s,2,3);g.fillStyle=c;g.fillText(s,0,0);t.needsUpdate=true};di();document.fonts?.load(f.replace(/(\d+px)/,'$1 Archivo')).then(di);return new T.MeshStandardMaterial({map:t,transparent:true,roughness:.35,metalness:.35,polygonOffset:true,polygonOffsetFactor:-2})}
async function carga(v){if(hechos[v])return hechos[v];return hechos[v]=(async()=>{try{const g=new T.Group(),nodos={};for(const u of VEH[v].m){const s=(await car.loadAsync(u)).scene;for(const o of[...s.children]){const n=new T.Group();n.name=o.name;n.add(o);(nodos[o.name]??=n);if(nodos[o.name]!=n)nodos[o.name].add(o);g.add(nodos[o.name])}}
  g.traverse(o=>{if(!o.isMesh)return;const n=o.material.name;let p=o;while(p.parent!=g)p=p.parent;const m=n.startsWith('txt_')?letrero(n.slice(4)):(MAT[n]||MAT.negro)();m.name=n;const cl=VEH[v].col?.[n];if(cl){m.color.setHex(cl[0]);m.metalness=cl[1];m.roughness=cl[2];if(cl[3]!=null)m.clearcoat=cl[3]}if(!o.geometry.attributes.color)m.vertexColors=false;o.material=m;o.userData={n:p.name,op:m.opacity,tr:m.transparent,em:m.emissive?.clone(),ei:m.emissiveIntensity,dw:m.depthWrite};o.castShadow=!m.transparent;o.receiveShadow=!m.transparent;if(m.transparent)o.renderOrder=3});
  g.updateMatrixWorld(true);g.traverse(o=>{if(!o.isMesh)return;let p=o;while(p.parent!=g)p=p.parent;if(v=='coche'||v=='moto')MUGRE.ensucia(v,o,p.name,o.matrixWorld.clone())});
  const lz=VEH[v].luz&&LUCES.monta(g,VEH[v].luz);
  if(nodos.capo){const pv=new T.Group();pv.position.set(0,.93,.86);nodos.capo.position.set(0,-.93,-.86);g.add(pv);pv.add(nodos.capo);nodos.capo.userData.pv=pv}
  if(nodos.asiento){const pv=new T.Group();pv.position.set(0,.60,.13);nodos.asiento.position.set(0,-.60,-.13);g.add(pv);pv.add(nodos.asiento);nodos.asiento.userData.pv=pv}
  g.visible=false;E.add(g);return{g,nodos,lz}}catch(e){delete hechos[v];throw e}})()}
function matricula(){if(!act)return;act.g.traverse(o=>{if(o.isMesh&&o.material.name=='matricula'){o.material.map?.dispose();o.material.map=id=='moto'?placa(mats,.21,.155):placa(mats,.52,.11,VEH[id].nl);o.material.needsUpdate=true}})}
// ---------- Estado mecánico: cada valor va de 0 (cerrado) a 1 (abierto) y se anima ----------
let sinBaca=window.PROPIO?.baca===0;const ab={},meta={},vivos=new Set();const FAN={coche:['coche','capo','luces','bajos','placas','vano','limpia','pilotos'],moto:['frontal','carenado','escudo','colin','guardabarros','nucleo','asiento','pantalla','pilotos']};
function aplica(){if(!act)return;R.shadowMap.needsUpdate=true;const N=act.nodos,M=MECANICA[id]||{},f=ab.fantasma||0;
  if(N.capo)N.capo.userData.pv.rotation.x=-(ab.capo||0)*56*RA;if(N.asiento&&N.asiento.userData.pv)N.asiento.userData.pv.rotation.x=(ab.asiento||0)*52*RA;
  for(const n in N){const q=M.quita?.[n],k=q?ab['q-'+n]||0:0;if(q)N[n].position.set(q[0]*k,q[1]*k,q[2]*k);let o=1;if(FAN[id]?.includes(n)&&!vivos.has(n))o*=1-f*(n=='nucleo'?1:.93);if(q&&q[3]!==1)o*=1-k*.88;if(n=='nucleo'&&f>.5)o=0;
    N[n].visible=o>.01&&!(n=='baca'&&sinBaca);N[n].traverse(m=>{if(!m.isMesh)return;const u=m.userData,t=o<.995;m.material.opacity=u.op*o;if(m.material.transparent!=(u.tr||t)){m.material.transparent=u.tr||t;m.material.needsUpdate=true}m.material.depthWrite=t?false:u.dw;m.castShadow=!u.tr&&!t;m.renderOrder=t?4:u.tr?3:0})}}
let brillo=[],late=0;const acento=new T.Color();
function resalta(l){for(const m of brillo){m.material.emissive?.copy(m.userData.em);m.material.emissiveIntensity=m.userData.ei}brillo=[];vivos.clear();if(!act)return;for(const x of l||[]){const[n,k]=x.split('|');if(n!='coche')vivos.add(n);act.nodos[n]?.traverse(m=>{if(m.isMesh&&m.material.emissive&&(!k||m.material.name==k))brillo.push(m)})}}
// ---------- Cámara ----------
const cam={az:0,el:8,d:9,t:new T.Vector3(),a:0},des={az:0,el:8,d:9,t:new T.Vector3()},mano={az:0,el:0,z:1},zona={w:1,h:1};let t0=0,pr=1,lento=0;
function mide(){const w=cv.clientWidth,h=cv.clientHeight,s=getComputedStyle(cv),p=k=>parseFloat(s.getPropertyValue(k))||0;pr=Math.min(devicePixelRatio||1,lento>2?1:innerWidth<900?1.75:1.6);R.setPixelRatio(pr);R.setSize(w,h,false);const der=p('--der'),arr=p('--arr'),aba=p('--aba'),W=w-der,H=h-arr-aba;Object.assign(zona,{w,h,W,H});C.aspect=w/h;C.setViewOffset(w,h,der/2,(aba-arr)/2,w,h);C.updateProjectionMatrix()}
new ResizeObserver(()=>{mide();pinta(0)}).observe(cv);
// La distancia se da para una zona de 1,5:1; en pantallas estrechas se aleja lo necesario.
const ajuste=()=>{const H=Math.max(zona.H,zona.h*.3),r=zona.W/H,v=H/zona.h;return Math.max(1/v*.86,(1.5/r)*.80/v)};
function coloca(c,g=0){const az=(c.az+g)*RA,el=clamp(c.el,-4,88)*RA,d=c.d*ajuste();C.position.set(c.t.x+d*Math.sin(az)*Math.cos(el),Math.max(.07,c.t.y+d*Math.sin(el)),c.t.z+d*Math.cos(az)*Math.cos(el));C.lookAt(c.t);C.updateMatrixWorld()}
function pinta(dt){if(!act)return;MUGRE.avanza(dt);const k=dt?1-Math.exp(-dt*2.6):1,ke=dt?1-Math.exp(-dt*3.4):1,s=performance.now()/1000,m=quieto?0:1;
  for(const q of['az','el','d'])cam[q]+=(des[q]-cam[q])*k;cam.t.lerp(des.t,k);cam.a+=(1-cam.a)*ke;let camb=false;for(const q in meta){const a=ab[q]||0,b=a+(meta[q]-a)*ke;ab[q]=Math.abs(meta[q]-b)<.002?meta[q]:b;if(ab[q]!=a)camb=true}if(camb||!dt)aplica();
  if(!ptr.size&&!quieto){const v=1-Math.exp(-dt*.5);if(sel){mano.az*=1-v;mano.el*=1-v}mano.z+=(1-mano.z)*v*.4}
  const c={az:cam.az+mano.az+m*Math.sin((s-t0)*.23)*(sel?7:15),el:clamp(cam.el+mano.el+m*Math.sin((s-t0)*.31)*1.6,-3,86),d:cam.d/mano.z*(1-m*.055*Math.sin((s-t0)*.37)),t:cam.t};coloca(c);alumbra(dt);
  if(brillo.length){late+=dt;const f=quieto?.17:.05+.22*(1+Math.sin(late*3.6))/2;for(const b of brillo){b.material.emissive.copy(acento);b.material.emissiveIntensity=f}}
  R.render(E,C);cada()}
// ---------- Luces: al encenderlas, el estudio se oscurece ----------
const lum={on:false,raf:false,a:0,b:0,fin:0};let base=1.5;
function alumbra(dt){const ah=performance.now(),b=lum.raf||ah<lum.fin?1:0,q=(v,o,s)=>dt?v+(o-v)*(1-Math.exp(-dt*s)):o;lum.a=q(lum.a,lum.on?1:0,lum.on?13:8);lum.b=q(lum.b,b,b?30:16);if(!act?.lz)return;const n=Math.min(1,lum.a+lum.b*.35);E.environmentIntensity=1-.60*n;sol.intensity=base*(1-.72*n);LUCES.pinta(act.lz,lum.a,lum.b,C)}
const luzViva=()=>Math.abs(lum.a-(lum.on?1:0))>.004||lum.b>.004||lum.raf||performance.now()<lum.fin;
let antes=0,med=16;function bucle(t){requestAnimationFrame(bucle);const dt=Math.min(.1,(t-antes)/1000);if(document.hidden||scrollY>innerHeight&&innerWidth<900){antes=t;return}if(quieto&&!ptr.size&&!luzViva()&&Math.abs(des.d-cam.d)<.001&&cam.t.distanceTo(des.t)<.001&&Object.keys(meta).every(k=>meta[k]==ab[k])){antes=t;return}
  if(t-antes<250)med+=((t-antes)-med)*.05;antes=t;if(med>38&&lento<3&&t>6000){lento++;med=20;mide()}pinta(dt)}
// ---------- Manos ----------
// Si se pierde el final de un toque, el siguiente parecería un pellizco y la cámara se alejaría sin poder volver: el primer dedo siempre empieza de cero.
const ptr=new Map();let sep=0;const suelta=()=>{ptr.clear();sep=0};for(const n of['blur','pagehide','resize'])addEventListener(n,suelta);document.addEventListener('visibilitychange',suelta);
cv.addEventListener('pointerdown',e=>{if(e.isPrimary)suelta();ptr.set(e.pointerId,[e.clientX,e.clientY]);cv.setPointerCapture(e.pointerId);sep=0});
cv.addEventListener('pointermove',e=>{const p=ptr.get(e.pointerId);if(!p)return;const q=[e.clientX,e.clientY];if(ptr.size==1){const dx=q[0]-p[0],dy=q[1]-p[1];mano.az-=dx*.38;if(e.pointerType=='mouse')mano.el=clamp(mano.el+dy*.25,-60,75);if(Math.abs(dx)+Math.abs(dy)>1)mueve()}ptr.set(e.pointerId,q);
  if(ptr.size==2){const[a,b]=[...ptr.values()],s=Math.hypot(a[0]-b[0],a[1]-b[1]);if(sep){mano.z=clamp(mano.z*s/sep,.8,3);mano.el=clamp(mano.el+(q[1]-p[1])*.2,-60,75);mueve()}sep=s}});
for(const n of['pointerup','pointercancel','lostpointercapture'])cv.addEventListener(n,e=>{ptr.delete(e.pointerId);sep=0});
cv.addEventListener('wheel',e=>{if(innerWidth<900)return;e.preventDefault();mano.z=clamp(mano.z*Math.exp(-e.deltaY*.0012),.8,3);mueve()},{passive:false});
const corto=a=>{while(a-cam.az>180)a-=360;while(a-cam.az<-180)a+=360;return a};
function hacia(c,abre={}){cam.az+=mano.az;mano.az=0;cam.el+=mano.el;mano.el=0;cam.d/=mano.z;mano.z=1;t0=performance.now()/1000;des.az=corto(c.az);des.el=c.el;des.d=c.d;des.t.set(...c.t);for(const k in abre)ab[k]??=0;for(const k in ab)meta[k]=abre[k]||0;if(quieto){Object.assign(cam,{az:des.az,el:des.el,d:des.d});cam.t.copy(des.t);Object.assign(ab,meta);pinta(0)}}
const tmp=new T.Vector3(),dir=new T.Vector3();
window.ESCENA={cam,ab,vista:()=>id,R,E,C,nodos:()=>act?.nodos,
 /** Deja listo el otro vehículo sin mostrarlo, para que el cambio sea inmediato. Si falla, se cargará al pedirlo. */
 async prepara(v){try{const m=await carga(v);if(act!=m)R.compile(m.g,C,E)}catch{}},
 async pon(v,mat=''){mats=mat;const m=await carga(v),ca=!act&&document.querySelector('#cartel');
  // Primera apertura: los materiales se preparan sin parar la página y el modelo aparece en la misma postura que el cartel
  if(!act&&R.compileAsync)await Promise.race([R.compileAsync(m.g,C,E).catch(()=>{}),new Promise(r=>setTimeout(r,5000))]);
  if(act&&act!=m)act.g.visible=false;MUGRE.acaba();Object.assign(lum,{on:false,raf:false,a:0,b:0,fin:0});E.environmentIntensity=1;sol.intensity=base;if(m.lz)LUCES.pinta(m.lz,0,0,C);act=m;id=v;m.g.visible=true;sel=null;for(const k in ab){ab[k]=0;meta[k]=0}resalta();matricula();const c=VEH[v].ini;mancha.scale.set(...VEH[v].s,1);mancha.material.opacity=v=='moto'?.55:.8;Object.assign(cam,ca?{az:c.az,el:c.el,d:c.d,a:0}:{az:c.az-50,el:c.el+8,d:c.d*1.35,a:0});cam.t.set(...c.t);aplica();hacia(c);document.fonts?.load('700 88px Archivo').then(matricula);mide();pinta(0);if(ca)requestAnimationFrame(()=>requestAnimationFrame(()=>{ca.style.opacity=0;setTimeout(()=>ca.remove(),600)}))},
 /** Suciedad de un vehículo: {m, b, g}, de LLUVIA.repasa. */
 mugre(v,s){if(MUGRE.pon(v,s,quieto)&&id==v&&quieto)pinta(0)},
 /** Animación de lavado. Con «reducir movimiento», o si no se ve en 3D, el cambio es inmediato. */
 sucio:v=>MUGRE.nivel(v),marcas:v=>MUGRE.marcas(v),lavando:()=>MUGRE.lavando(),
 lava(){if(act&&!quieto)MUGRE.lava(id,act.g)},
 suelta,
 /** Pone o quita la baca, en los coches que la tienen. */
 baca(s){if(s==null)return act?.nodos.baca?!sinBaca:null;sinBaca=!s;aplica();pinta(0)},
 /** Sin argumento, dice si están encendidas. */
 luces(s){if(s==null)return lum.on;lum.on=!!s&&!!act?.lz;return lum.on},
 /** Un toque corto da un destello que se ve; si se mantiene, dura lo que el dedo. */
 rafaga(s){if(s)lum.fin=performance.now()+190;lum.raf=!!s},
 mide,matricula(t){if(t!=mats){mats=t;matricula()}},
 mira(p,paso){suelta();const z=MECANICA[id]?.pz[p];if(!z)return;sel=p;const q=paso||z,c=q.c||z.c;resalta(q.n||z.n);hacia({az:c[0],el:c[1],d:c[2],t:q.t||z.t||z.a},q.abre||z.abre)},
 entera(){suelta();sel=null;resalta();const c=VEH[id].ini;hacia({...c,az:quieto?c.az:c.az+(Math.random()<.5?0:Math.random()*60-20)})},
 /** Posición en pantalla de un punto; vis indica si mira hacia la cámara. */
 proy(a,c){tmp.set(...a).project(C);const q={x:(tmp.x+1)/2*zona.w,y:(1-tmp.y)/2*zona.h,vis:true};if(c){const az=c[0]*RA,el=c[1]*RA;dir.set(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el));tmp.copy(C.position).sub(cam.t).normalize();q.vis=dir.dot(tmp)>-.05}return q},
 claro(m){base=sol.intensity=m?1.7:1.5;suelo.material.opacity=m?.22:.34;R.toneMappingExposure=m?1.12:1.05;acento.set(m?0xffa51f:0xffc759)},
 empieza(f,m){cada=f;mueve=m;mide();requestAnimationFrame(bucle)},
 foto(az,el,d){if(az!=null){des.az=az;des.el=el??des.el;des.d=d??des.d}Object.assign(ab,meta);aplica();pinta(0);return true}};
