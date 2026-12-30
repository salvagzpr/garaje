// Suciedad del coche y de la moto: se pinta en el sombreador, sobre los mismos modelos, según los días desde el último lavado.
// Todo va de 0 a 1: m, suciedad de arriba; b, de bajos y ruedas; g, marcas de gotas con arena. Los valores los calcula lluvia.js. Todo se dibuja aquí: ni fotos ni archivos aparte.
import * as T from './vendor/three.min.js';
/** Nodos exteriores que se ensucian y materiales que no (los de dentro del coche y las luces encendidas). */
const FUERA={coche:/^(coche|capo|luces|pilotos|placas|limpia|bajos|neumaticos|escape)$/,moto:/^(frontal|luces|escudo|pantalla|direccion|carenado|colin|pilotos|asiento|neumaticos|guardabarros|trasera|escape|suspension|amortiguador|basculante|estribos|cvt|tapaaire|frenos|frenotras|bloque|nucleo)$/},DENTRO=/^(techo|interior|asientos|salpicadero|madera|led|pantallalcd)$/;
/** Medidas de cada modelo: ejes (z), alto y extremos (z). */
const MED={coche:{e:[1.33,-1.51,1.4],z:[2.3,-2.5]},moto:{e:[.77,-.77,1.3],z:[1.1,-1.1]}};
/** Otro coche en el lugar del 406: sus medidas, y sin letras en la luna ni barrido de limpiaparabrisas, que están colocados para aquel. */
let otro=false;export function mide(e,z){MED.coche={e,z};otro=true}
const azar=(()=>{let s=7;return()=>(s=(s*16807)%2147483647)/2147483647})();
// Textura que se repite: rojo, manchas; verde, gotas de distinto tamaño.
function ruido(){const N=256,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d'),I=g.createImageData(N,N),D=I.data,A=new Float32Array(N*N),G=new Float32Array(N*N);
 const capa=(o,px,py,f)=>{const v=Array.from({length:px*py},azar),s=t=>t*t*(3-2*t);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const X=x*px/N,Y=y*py/N,i=X|0,j=Y|0,a=s(X-i),b=s(Y-j),w=(p,q)=>v[(q%py)*px+p%px];o[y*N+x]+=f*((w(i,j)*(1-a)+w(i+1,j)*a)*(1-b)+(w(i,j+1)*(1-a)+w(i+1,j+1)*a)*b)}};
 capa(A,4,4,.4);capa(A,9,9,.28);capa(A,21,21,.18);capa(A,64,64,.14);
 for(let k=0;k<520;k++){const x=azar()*N,y=azar()*N,r=1.2+Math.pow(azar(),5)*9,e=.6+azar()*.8,q=Math.ceil(r*1.5);for(let j=-q;j<=q;j++)for(let i=-q;i<=q;i++){const v=1-Math.hypot(i*e,j/e)/r;if(v>0){const n=((y+j+N)%N|0)*N+((x+i+N)%N|0);G[n]=Math.max(G[n],v*(.35+.65*Math.min(1,r/4)))}}}
 for(let n=0;n<N*N;n++){D[n*4]=A[n]*255;D[n*4+1]=G[n]*255;D[n*4+3]=255}g.putImageData(I,0,0);
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=1000;t.anisotropy=4;return t}
// Regueros: cada uno nace y muere a su altura, serpentea, se afina y acaba en gota. Rojo, lo que el agua ha limpiado; verde, eso y su orilla. Se repite sin costuras.
function regueros(){const N=512,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d');let z=97;const al=()=>(z=(z*16807)%2147483647)/2147483647;g.fillStyle='#000';g.fillRect(0,0,N,N);g.globalCompositeOperation='lighten';
 const punto=(x,y,r,v)=>{for(const[k,a,b]of[[2.6,.08,.4],[2,.22,.75],[1.4,.5,1],[.9,.8,1],[.45,1,1]]){g.fillStyle=`rgb(${a*v*255|0},${b*v*255|0},0)`;for(const i of[-N,0,N])for(const j of[-N,0,N]){const X=x+i,Y=y+j,R=r*k;if(X>-R&&X<N+R&&Y>-R&&Y<N+R){g.beginPath();g.arc(X,Y,R,0,7);g.fill()}}}};
 for(let k=0;k<40;k++){let x=al()*N,y=al()*N,d=0;const L=22+Math.pow(al(),2.2)*330,w=1.3+al()*al()*3.6,f=al()*6,v=.45+.55*al();for(let q=0;q<L;q+=1.5){const t=q/L;d=d*.965+(al()-.5)*.13;x+=d;y+=1.5;const gor=w*(.55+.45*Math.min(1,t*3))*(1+.28*Math.sin(q/17+f)+.16*Math.sin(q/6.3+f*2))*(t>.9?1+(t-.9)*6:1);punto(x,y,Math.max(.7,gor),v*Math.min(1,t*4+.15)*(.72+.28*Math.sin(q/29+f)))}}
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=1000;t.anisotropy=8;return t}
// «LÁVAME GUARRO» en la luna trasera, a dedo alzado: cada trazo tiembla, se tuerce y aprieta más o menos. Las letras son puntos de paso en una caja de 1 x 1.
const LETRA={L:[[[.2,.02],[.14,.5],[.16,.93],[.45,.9],[.8,.95]]],A:[[[.02,.98],[.2,.5],[.44,.03],[.62,.45],[.86,1]],[[.1,.68],[.45,.6],[.84,.64]]],V:[[[.02,.05],[.2,.5],[.42,.97],[.62,.45],[.9,0]]],M:[[[.04,1],[.1,.5],[.14,.04],[.32,.36],[.46,.66],[.62,.34],[.8,.02],[.86,.5],[.95,.97]]],E:[[[.82,.08],[.45,.04],[.16,.1],[.12,.5],[.16,.94],[.5,.97],[.86,.88]],[[.1,.52],[.4,.48],[.68,.5]]],G:[[[.84,.2],[.6,.02],[.28,.1],[.08,.45],[.18,.84],[.5,1],[.8,.84],[.82,.56],[.46,.58]]],U:[[[.08,.02],[.08,.5],[.2,.88],[.46,.98],[.74,.8],[.82,.4],[.8,0]]],R:[[[.16,1],[.13,.5],[.12,.06],[.45,0],[.74,.2],[.6,.44],[.16,.54]],[[.3,.52],[.55,.74],[.88,1.02]]],O:[[[.52,.02],[.2,.14],[.06,.5],[.2,.88],[.5,.98],[.8,.76],[.86,.4],[.7,.1],[.4,.0]]]};
function guarro(){const c=document.createElement('canvas');c.width=1024;c.height=512;const g=c.getContext('2d'),L=[];let z=41;const al=()=>(z=(z*16807)%2147483647)/2147483647,mas=k=>(al()*2-1)*k;g.fillStyle='#000';g.fillRect(0,0,1024,512);
 /** Curva por los puntos, con pulso irregular: bandazo lento, temblor corto y presión variable. */
 const traza=q=>{const f=[al()*6,al()*6,al()*6,al()*6],r=[],P=i=>q[Math.max(0,Math.min(q.length-1,i))];let s=0,u=null;for(let i=0;i<q.length-1;i++)for(let k=0;k<26;k++){const t=k/26,a=P(i-1),b=P(i),d=P(i+1),e=P(i+2),h=n=>.5*(2*b[n]+(d[n]-a[n])*t+(2*a[n]-5*b[n]+4*d[n]-e[n])*t*t+(3*b[n]-a[n]-3*d[n]+e[n])*t*t*t),x=h(0),y=h(1);if(u)s+=Math.hypot(x-u[0],y-u[1]);u=[x,y];
   r.push([x+Math.sin(s/23+f[0])*3.6+Math.sin(s/8.5+f[1])*1.7,y+Math.sin(s/27+f[2])*3.6+Math.sin(s/7.5+f[3])*1.7,1+.2*Math.sin(s/41+f[1])+.1*Math.sin(s/13+f[2])])}L.push(r)};
 const pon=(t,x,y,an,alt)=>[...t].forEach((k,i)=>{const a=mas(.17),e=1+mas(.15),w=an*(.8+al()*.16)*e,h0=alt*e*(1+mas(.07)),cx=x+(i+.5)*an+mas(7),cy=y+mas(17);for(const q of LETRA[k])traza(q.map(([u,v])=>{const X=(u-.46+mas(.035))*w,Y=(v-.5+mas(.035))*h0;return[cx+X*Math.cos(a)-Y*Math.sin(a),cy+X*Math.sin(a)+Y*Math.cos(a)]}));if(t=='LAVAME'&&i==1)traza([[cx+6,cy-h0*.60],[cx+24,cy-h0*.70],[cx+48,cy-h0*.86]])});
 pon('LAVAME',70,142,136,150);pon('GUARRO',48,366,122,160);
 // La cara: un redondel que no llega a cerrar bien, ojos desiguales, sonrisa torcida y lengua.
 const aro=(x,y,rx,ry,a,b,n=9)=>Array.from({length:n},(_,i)=>{const t=a+(b-a)*i/(n-1),e=1+mas(.075);return[x+rx*e*Math.cos(t),y+ry*e*Math.sin(t)]});
 traza(aro(902,372,84,78,-1.9,4.75,13));traza([[872,338],[876,350],[873,362]]);traza([[926,330],[933,341],[929,350]]);traza(aro(900,378,46,38,.1,2.9,6));traza(aro(918,416,17,24,-.5,3.5,6));
 // Borde de polvo amontonado y, dentro, el surco que deja el dedo.
 for(const[w,o]of[[17,'#050'],[10,'#f00']]){g.fillStyle=o;for(const l of L)for(const[x,y,p]of l){g.beginPath();g.arc(x,y,w*(o=='#050'?.75+.25*p:p),0,7);g.fill()}}
 const t=new T.CanvasTexture(c);t.anisotropy=8;return t}
let GU,RU,RG;const U={};
const uni=v=>U[v]??={uRu:{value:RU??=ruido()},uRg:{value:RG??=regueros()},uGu:{value:GU??=guarro()},uM:{value:new T.Vector3()},uMv:{value:new T.Vector3()},uFr:{value:2},uEs:{value:0},uEj:{value:new T.Vector3(...MED[v].e)},uZ0:{value:MED[v].z[0]},uZ1:{value:MED[v].z[1]},uCo:{value:v=='coche'?otro?.5:1:0},uGa:{value:0}};
const CAB=`varying vec3 vPm;varying vec3 vNm;
`,FUN=`uniform sampler2D uRu,uRg,uGu;uniform vec3 uM,uMv;uniform float uGa,uFr,uEs,uZ0,uZ1,uCo,uOp,uCr;uniform vec3 uEj;
vec4 mugre(out vec2 esp){vec3 p=vPm,n=normalize(vNm),w=pow(abs(n),vec3(4.));w/=w.x+w.y+w.z;
 vec3 a=texture2D(uRu,p.zy*.5).rgb*w.x+texture2D(uRu,p.xz*.5).rgb*w.y+texture2D(uRu,p.xy*.5).rgb*w.z,b=texture2D(uRu,p.zy*1.9+.3).rgb*w.x+texture2D(uRu,p.xz*1.9+.3).rgb*w.y+texture2D(uRu,p.xy*1.9+.3).rgb*w.z;
 float r=clamp((a.r*.62+b.r*.38-.28)*2.3,0.,1.),alt=p.y/uEj.z,s=(uZ0-p.z)/(uZ0-uZ1)+(r-.5)*.1-alt*.1,li=1.-smoothstep(uFr-.05,uFr,s),dx1=(p.z-uEj.x)/.40,dx2=(p.z-uEj.y)/.40;vec3 M=mix(uMv,uM,li);
 float m=mix(M.y,M.x,smoothstep(.16,.46,alt+(r-.5)*.16-.16*(exp(-dx1*dx1)+exp(-dx2*dx2))));
 esp=vec2(smoothstep(0.,.1,uEs*1.35-r-.1*alt)*(1.-li),b.g);if(max(m,M.z)<=.001)return vec4(0.);
 float d1=(p.z-uEj.x+.28)/.42,d2=(p.z-uEj.y+.28)/.42,ru=exp(-d1*d1)+exp(-d2*d2),ve=1.-abs(n.y);
 // Polvo: película mate y pareja, con grano muy fino; gruesa en lo horizontal, ligera en los costados. Nada de manchas grandes: parecerían un líquido derramado.
 float gr=texture2D(uRu,p.zy*8.3).r*w.x+texture2D(uRu,p.xz*8.3).r*w.y+texture2D(uRu,p.xy*8.3).r*w.z-.5,ho=smoothstep(.05,.8,n.y),
  po=(1.-exp(-mix(1.9,3.1,uCo)*pow(m,1.5)*(mix(.60,1.30,ho)+.40*(1.-alt)*(1.-ho))))*(.97+.10*(r-.5)+.30*gr);
 // En los costados el polvo no es parejo: vetas anchas y suaves, tumbadas por el aire.
 float la=w.x>.5?p.z:p.x,ve2=texture2D(uRu,vec2(la*.34+.1*p.y,p.y*.95+.2)).r;po*=1.+(1.-ho)*(.42*(ve2-.5)+.22*(r-.5));
 // Regueros: el agua que escurre se lleva polvo. Van a rachas, con zonas sin ninguno, y en los costados se inclinan hacia atrás.
 vec2 hr=vec2(la-(w.x>.5?.20*p.y:0.)+.09*(texture2D(uRu,vec2(la,p.y)*.7+.55).r-.5),p.y);
 float zo=smoothstep(.40,.62,texture2D(uRu,vec2(la*.41+.23,p.y*.3+.6)).r);
 vec2 e1=texture2D(uRg,hr*vec2(1.05,.95)).rg,e2=texture2D(uRg,hr*vec2(1.7,1.45)+vec2(.37,.61)).rg;
 po*=1.-(1.-ho)*max(e1.r*(.08+.36*zo),e2.r*.24*zo);
 // Bajos: la suciedad de la carretera sube difuminada, y tras las ruedas queda un salpicado menudo.
 float ba=clamp((.10+.40*m+.24*m*ru-alt)/.34,0.,1.);ba*=ba*(1.-ho)*smoothstep(.12,.5,m)*(.80+.5*gr+.25*(r-.5));
 float g=w.x>.5?max(texture2D(uRu,p.zy*3.1+.6).g,texture2D(uRu,p.zy*6.7).g):max(texture2D(uRu,(w.y>.5?p.xz:p.xy)*3.1+.6).g,texture2D(uRu,(w.y>.5?p.xz:p.xy)*6.7).g);
 float de=clamp(m*(.55*ru+.22)*(1.-smoothstep(.25,.62,alt))*(1.-ho),0.,.8),sa=.75*smoothstep(1.-de,1.-de+.12,g)*smoothstep(.06,.2,m);
 float fr=smoothstep(.12,.45,n.z)*step(0.,p.z),bi=fr*smoothstep(.95-.42*m,1.-.42*m,texture2D(uRu,p.xy*vec2(3.6,2.7)+.17).g)*smoothstep(.04,.15,m);
 float ca=1.,lu=0.,bo=0.,os=0.;
 if(uCr>.5&&uCo>.5&&p.z>.25&&n.y>.1){vec2 q=vec2(p.x,(p.y-.9)*1.75);float r1=length(q-vec2(-.5,-.06)),r2=length(q-vec2(.12,-.06));ca=1.-.9*max(smoothstep(.70,.68,r1)*smoothstep(.12,.14,r1),smoothstep(.62,.60,r2)*smoothstep(.12,.14,r2));}
 // Pasado un mes, la luna trasera se cubre de polvo y alguien escribe en ella. Vista desde atrás, la x va al revés.
 if(uCr>.5&&uCo>.5&&p.z<-1.1&&n.z<0.&&n.y>.1){lu=uGa*smoothstep(.50,.54,M.x);po=max(po,lu*(.66+.16*r));vec2 q2=vec2((.52-p.x)/1.04,(p.y-1.012)/.315);if(q2.x>0.&&q2.x<1.&&q2.y>0.&&q2.y<1.){vec3 e=texture2D(uGu,q2).rgb*lu;bo=e.g*(1.-e.r)*3.;os=e.r;sa*=1.-os;po=min(.92,mix(po,.78,os)+bo*.2);}}
 po=clamp(po,0.,.9)*ca;ba*=ca;sa*=ca;
 // Lluvia fina: gotas secas con cerco de arena en lo horizontal y regueros claros en los costados.
 float cer=0.,reg=0.;if(M.z>.01){vec2 h=w.y>.35?p.xz:w.x>.5?p.zy:p.xy;float g1=texture2D(uRu,h*1.15+.41).g,g2=texture2D(uRu,h*2.1+.13).g,t1=.55-.45*M.z,ho=smoothstep(.1,.5,n.y);
  cer=max(smoothstep(t1-.05,t1,g1)*(1.-.75*smoothstep(t1+.05,t1+.17,g1)),.8*smoothstep(t1-.05,t1,g2)*(1.-.75*smoothstep(t1+.05,t1+.2,g2)))*(.35+.65*ho)*M.z;
  vec2 e3=texture2D(uRg,hr*vec2(1.35,1.15)+vec2(.71,.23)).rg;reg=clamp(e3.g-.62*e3.r,0.,1.)*(.35+.65*zo)*(1.-ho)*smoothstep(.12,.3,alt)*(.55+.45*b.r)*M.z*.8;}
 cer*=ca;reg*=ca;
 vec3 c=mix(vec3(.205,.158,.112),vec3(.180,.137,.095),r)*(1.+.45*gr);c=mix(c,vec3(.105,.074,.046)*(.9+.5*gr),clamp(ba+sa,0.,1.));c=mix(c,vec3(.05,.045,.03),bi*ca);c=mix(c,vec3(.120,.086,.054),clamp(max(cer,reg)*1.3,0.,1.)*(1.-clamp(ba,0.,1.)));
 return vec4(mix(c,vec3(.035,.05,.058),os),max(max(po,ba*.96),max(max(sa*.92,bi*ca*.95),max(cer,reg)*.95)));}
`;
/** Prepara el material de una malla exterior. «base» lleva sus vértices a las medidas del modelo cerrado. */
export function ensucia(v,o,nodo,base){const m=o.material;if(!FUERA[v].test(nodo)||DENTRO.test(m.name))return;const u={...uni(v),uBa:{value:base},uOp:{value:m.opacity},uCr:{value:/^vidrio/.test(m.name)?1:0}};
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
  s.vertexShader='uniform mat4 uBa;'+CAB+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvPm=(uBa*vec4(position,1.)).xyz;vNm=mat3(uBa)*normal;');
  s.fragmentShader=CAB+FUN+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nvec2 esp;vec4 mu=mugre(esp);float lim=1.-max(mu.a,esp.x);diffuseColor.rgb=mix(mix(diffuseColor.rgb,mu.rgb,mu.a),vec3(.78,.88,.93)*(.72+.5*esp.y),esp.x);diffuseColor.a=mix(diffuseColor.a,opacity/uOp,(1.-lim)*(uCr>.5?.8:1.));')
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(.93,roughnessFactor,lim);').replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor*=lim;')
   .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance*=.35+.65*lim;')
   .replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\n#ifdef USE_CLEARCOAT\nmaterial.clearcoat*=lim;\n#endif')}}
// ---------- Lavado: espuma que cubre, agua que la arrastra de delante atrás y gotas ----------
let anim=null,gotas=null;
export const lavando=()=>!!anim,meta={},nivel=v=>meta[v]?.x||0,marcas=v=>meta[v]?.z||0;
/** Pone la suciedad {m, b, g} de un vehículo, poco a poco salvo «ya»; l: si ya han escrito en la luna. Si se está lavando, cambia solo cómo quedará. */
export function pon(v,s,ya){const u=uni(v);if(s.l)u.uGa.value=1;else if(s.m>=.5)u.uGa.value=0;const t=new T.Vector3(s.m,s.b,s.g);if(meta[v]&&meta[v].distanceTo(t)<1e-4)return false;meta[v]=t;if(ya){u.uM.value.copy(t);if(anim?.v!=v)u.uMv.value.copy(t)}return true}
export function lava(v,g){acaba();const u=uni(v);u.uMv.value.copy(u.uM.value);u.uFr.value=-.3;anim={v,t:0};
 if(!gotas){const e=new T.SphereGeometry(.013,6,5),m=new T.MeshStandardMaterial({color:0xe6f7ff,roughness:.05,metalness:.1,transparent:true,opacity:.8});gotas=new T.Group();for(let i=0;i<70;i++){const x=new T.Mesh(e,m);x.userData={r:Math.random(),l:Math.random()*2-1,f:Math.random()};gotas.add(x)}}g.add(gotas);gotas.visible=false}
export function acaba(){if(!anim)return;const u=uni(anim.v);u.uFr.value=2;u.uEs.value=0;u.uMv.value.copy(u.uM.value);gotas.visible=false;anim=null}
export function avanza(dt){for(const v in meta){const u=uni(v);u.uM.value.lerp(meta[v],1-Math.exp(-dt*2.4));if(anim?.v!=v)u.uMv.value.copy(u.uM.value)}if(!anim)return;const u=uni(anim.v),t=anim.t+=dt,M=MED[anim.v],an=anim.v=='coche'?.85:.3;u.uEs.value=Math.min(1,t/1.5);const k=Math.max(0,Math.min(1,(t-1.7)/1.9));u.uFr.value=-.3+1.55*k;
 gotas.visible=t>1.75&&t<4.1;if(gotas.visible)for(const x of gotas.children){const q=x.userData,c=((t*1.5+q.f)%1),z=M.z[0]-(u.uFr.value+(q.r-.5)*.16)*(M.z[0]-M.z[1]);x.position.set(q.l*an*(1+.25*c),Math.max(.02,M.e[2]*(.35+.65*q.r)*(1-c*c)+.12*c),z);x.scale.set(1,1+2*c,1);x.visible=z<M.z[0]+.2&&z>M.z[1]-.2}
 if(t>4.2)acaba()}
