// Volkswagen Caddy Life (tipo 2K, frontal de 2004 a 2010), gris azulado. Modelo propio.
// Las cotas salen de cuatro fotos exteriores: se resolvió la posición de las cámaras y la de unos 45 puntos del coche, con la batalla (2,682 m) y las matrículas como referencia. Véase docs/modelos.md.
// Uso: node fuente/caddy.mjs destino.glb
import {T,V,Taller,caja,cil,tubo,redondea,circulo} from './util.mjs';import * as K from './kit.mjs';
const t=new Taller(),{parte,signo,Sup,pieza,cinta,rejilla,tabla,infla,espejo,vacia,serie}=K;const ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
// ---------- Forma: un volumen descrito por funciones, que se recorre con rayos ----------
const Hc=tabla([[-2.1,1.785],[-1.8,1.818],[-1.3,1.833],[-.7,1.830],[-.3,1.808],[0,1.773],[.3,1.718],[.55,1.655],[.9,1.465],[1.2,1.272],[1.43,1.112],[1.7,1.045],[1.95,.955],[2.1,.888],[2.25,.815],[2.4,.73]]);
const cr=tabla([[-2,.035],[-.3,.045],[.2,.08],[.53,.135],[.9,.16],[1.2,.17],[1.45,.09],[1.8,.085],[2.05,.095],[2.3,.09]]);
const kx=tabla([[.20,.965],[.34,.975],[.6,.994],[.80,1],[.92,.996],[1.03,.978],[1.12,.955],[1.30,.898],[1.5,.840],[1.66,.795],[1.85,.735]]),W=tabla([[-1.7,.872],[-1.0,.882],[0,.886],[.9,.880],[1.4,.876],[1.75,.872],[2.3,.872]]);
const zf=tabla([[.22,2.275],[.30,2.305],[.42,2.318],[.60,2.312],[.70,2.278],[.76,2.246],[.82,2.205],[.90,2.14],[1.1,1.98]]);
const EZ=[1.42,-1.262],aleta=(y,z)=>{let s=0;for(const e of EZ){const d=Math.hypot(z-e,y-.317);if(y>.25)s+=.012*Math.exp(-(((d-.440)/.030)**2))}return s};
const cara=(x,y)=>-2.028+.23*x*x+.247*Math.max(0,y-1.02)**1.15;
const smax=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.max(a,b)+h*h*k/4};
const kh=tabla([[-1.55,.05],[-1.2,.07],[.1,.07],[.6,.05],[2,.05]]);
const F=(x,y,z)=>{x=Math.abs(x);const w=W(z)*kx(y)+aleta(y,z);let f;if(z>1.7)f=(Math.hypot(x/w,(z-1.7)/(zf(y)-1.7))-1)*.6;else if(z<-1.55){const k=(z+1.55)/(cara(x,y)+1.55);f=((x/w)**5+Math.max(0,k)**5)**.2-1;f*=.5}else f=x-w;return smax(f,y-(Hc(z)-cr(z)*(x/.8)**2),kh(z))};
const fondo=tabla([[-2.1,.345],[-1.6,.335],[-.9,.330],[.97,.322],[1.15,.295],[1.8,.285],[2.4,.285]]);
const rayo=(o,d)=>{let a=0,b=1.9;for(let i=0;i<34;i++){const m=(a+b)/2;F(o[0]+d[0]*m,o[1]+d[1]*m,o[2]+d[2]*m)<0?a=m:b=m}return[o[0]+d[0]*a,o[1]+d[1]*a,o[2]+d[2]*a]};
const YC=.66,obj=[...serie(0,.86,9).slice(0,8).map(x=>[x,.2-YC]),...serie(.2,1.62,46).map(y=>[.88,y-YC]),...serie(0,1,14).slice(1).map(a=>[.88-.22*a,.96+.22*Math.sqrt(1-(1-a)**2)]),...serie(.66,0,30).slice(1).map(x=>[x,1.18])];
const baja=p=>[p[0],Math.max(p[1],fondo(p[2])),p[2]],anillo=z=>obj.map(([x,y])=>{const h=Math.min(1,(Hc(z)-.62)/1.2),l=Math.hypot(x,y>0?y*h:y);return baja(rayo([0,YC,z],[x/l,(y>0?y*h:y)/l,0]))});
const Z=[];for(let z=-1.55;z<1.70;z+=.022)Z.push(z);Z.push(1.70);
const capa=(z0,s,n)=>serie(0,Math.PI/2,n+1).slice(1).map(a=>{const h=s>0?Math.min(1,(Hc(1.70)-.62)/1.2):1;return obj.map(([x,y])=>{const Y=y>0?y*h:y,l=Math.hypot(x,Y),c=Math.cos(a),k=Math.sin(a);return baja(rayo([0,YC,z0],[x/l*c,Y/l*c,s*k]))})});
const delante=capa(1.70,1,90),detras=capa(-1.55,-1,120),TUBO=Z.map(anillo);
let casco=K.une([rejilla([...detras].reverse().concat(TUBO,delante))]);
{const P=casco.attributes.position,a=V(),b=V(),c=V(),e=1e-3;for(let i=0;i<P.count;i+=3){a.fromBufferAttribute(P,i);b.fromBufferAttribute(P,i+1);c.fromBufferAttribute(P,i+2);const n=b.clone().sub(a).cross(c.clone().sub(a)),q=a.clone().add(b).add(c).divideScalar(3),g=V(F(q.x+e,q.y,q.z)-F(q.x-e,q.y,q.z),F(q.x,q.y+e,q.z)-F(q.x,q.y-e,q.z),F(q.x,q.y,q.z+e)-F(q.x,q.y,q.z-e));if(q.y<fondo(q.z)+.002)g.set(0,-1,0);if(n.dot(g)<0){P.setXYZ(i+1,c.x,c.y,c.z);P.setXYZ(i+2,b.x,b.y,b.z)}}}
const S=new Sup(K.une([casco,espejo(casco)])),EJ=[[1.42,.768],[-1.262,.768]],RA=.412;const quita=f=>{const[a,b]=parte(casco,f);casco=b;return a};
for(const z of EZ)quita((x,y,q)=>x<.5?1:Math.hypot(q-z,(y-.317)*1.0)-RA);
// Parte baja del paragolpes delantero, sin pintar; los bajos de las puertas y el paragolpes trasero van pintados
t.espejo('coche','plastico',infla(quita((x,y,z)=>Math.max(1.75-z,y-(Math.abs(x)<.74?.458:.395))),.002),40);
// Paragolpes trasero: pieza aparte que sale unos 7 cm de la chapa y se va perdiendo hacia el paso de rueda
quita((x,y,z)=>Math.max(z+1.575,y-.560));
{const pl=[];for(let i=0;i<=70;i++){const a=i/70*Math.PI/2,p=rayo([0,.50,-1.55],[Math.sin(a),0,-Math.cos(a)]);pl.push([p[0],p[2]])}for(let z=pl.at(-1)[1]+.02;0;);
 const per=[[.572,-.012],[.565,.012],[.553,.040],[.535,.060],[.505,.072],[.45,.078],[.40,.076],[.36,.066],[.340,.045],[.336,0]],fi=[];pl.forEach(([x,z],i)=>{if(z>-1.572)return;const a=pl[Math.max(0,i-1)],b=pl[Math.min(70,i+1)],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz),nx=-(-dz)/l*1,nz=-dx/l,k=.10+.90*ss(-1.62,-1.93,z);fi.push(per.map(([y,o])=>[Math.max(0,x+nx*o*k),y,z+nz*o*k]))});
 const g=rejilla(fi),P=g.attributes.position;/* orientar hacia fuera */for(let i=0;i<P.count;i+=3){const v=[0,1,2].map(j=>V(P.getX(i+j),P.getY(i+j),P.getZ(i+j))),n=v[1].clone().sub(v[0]).cross(v[2].clone().sub(v[0])),q=v[0].clone().add(v[1]).add(v[2]).divideScalar(3).sub(V(0,.47,-1.55));if(n.dot(q)<0){P.setXYZ(i+1,v[2].x,v[2].y,v[2].z);P.setXYZ(i+2,v[1].x,v[1].y,v[1].z)}}
 t.espejo('coche','pintura',g,50);globalThis.PGT=new Sup(K.une([g,espejo(g)]))}
const SB=new K.SupF(cara);
// ---------- Lunas ----------
const goma=(Q,eje,w=.022)=>t.espejo('coche','negro',cinta(eje=='-z'?SB:S,eje,Q,w,{off:.003,cierra:true}),0),R=(p,r=.1)=>redondea(p,r,5);
const lun=(Q,eje,w,m=.004)=>{const g=quita((x,y,z)=>eje=='x'?Math.max(signo(z,y,Q),.4-x):Math.max(signo(x,y,Q),z+1.6));if(vacia(g))return;t.espejo('coche','vidriocoche',infla(g,-m),0);goma(Q,eje,w)};
lun(R([[1.285,1.052],[.905,1.060],[.905,1.300],[1.02,1.232]],.10),'x',.026);
lun(R([[.855,1.066],[-.015,1.094],[-.075,1.585],[.10,1.582],[.34,1.535],[.58,1.440],[.855,1.300]],.07),'x',.030);
lun(R([[-.262,1.112],[-.975,1.132],[-.972,1.668],[-.262,1.640]],.055),'x',.010,.001);lun(R([[-.985,1.132],[-1.618,1.148],[-1.560,1.676],[-.982,1.668]],.085),'x',.010,.001);
// Ventanilla de abrir: solo en la puerta corredera derecha, a ras del cristal
t.pon('coche','negro',espejo(cinta(S,'x',R([[-.535,1.200],[-.770,1.206],[-.770,1.588],[-.535,1.584]],.12),.007,{off:.002,cierra:true})),0);
lun(R([[0,1.169],[.590,1.172],[.627,1.235],[.590,1.500],[.530,1.718],[.44,1.742],[0,1.758]].flatMap(p=>[p]).concat([[-.44,1.742],[-.53,1.718],[-.59,1.5],[-.627,1.235],[-.59,1.172]]),.16),'-z',.014,.001);
{const zb=x=>1.425-.46*x*x,za=x=>.605-.19*x*x,xe=tabla([[.45,.622],[.8,.668],[1.187,.712],[1.4,.73]]);const g=quita((x,y,z)=>Math.max(z-zb(x),za(x)-z,x-xe(z),1.0-y));t.espejo('coche','vidriocoche',infla(g,-.003),0);
 t.espejo('coche','negro',cinta(S,'y',[...serie(0,.70,10).map(x=>[x,zb(x)]),...serie(1.17,.56,7).map(z=>[xe(z),z]),...serie(.61,0,9).map(x=>[x,za(x)])],.024,{off:.002}),0);t.espejo('coche','negro',cinta(S,'y',serie(0,.70,10).map(x=>[x,zb(x)+.028]),.050,{off:.002}),0);
 for(const[a,b]of[[[.66,1.215],[.02,1.355]],[[-.04,1.385],[-.62,1.205]]]){const q=[0,.33,.66,1].map(k=>{const p=S.punto('y',a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k+.035*Math.sin(k*3.14),.016);return[p.p.x,p.p.y,p.p.z]});t.pon('limpia','oscuro',tubo(q,.007,20,8))}}
// ---------- Faros y pilotos ----------
const FA=redondea([[.430,.704],[.458,.785],[.488,.836],[.560,.849],[.690,.850],[.752,.834],[.778,.790],[.772,.735],[.745,.700],[.60,.695]],.16,4);quita((x,y,z)=>Math.max(signo(x,y,FA)+.004,1.80-z));
for(const[a,b,m]of[[.769,.863,'rojovidrio'],[.863,.968,'fondopiloto'],[.968,1.074,'rojovidrio']])t.espejo('pilotos',m,infla(quita((x,y,z)=>Math.max(z+1.795,.668-x,a-y,y-b)),.006),40);
t.espejo('pilotos','ambar',pieza(S,'-z',redondea([[.70,.872],[.70,.900],[.80,.900],[.80,.872]],.2,3),{off:.0075,canto:.002,paso:.02,bisel:.001}),30);t.espejo('coche','negro',cinta(S,'-z',redondea([[.668,.769],[.668,1.074],[.812,1.074],[.822,.769]],.07,3),.010,{off:.005,cierra:false}),0);
t.espejo('coche','pintura',casco,30);
// ---------- Juntas y molduras ----------
const junta=(eje,p,c=false,w=.007)=>t.espejo('coche','surco',cinta(S,eje,p,w,{off:.0012,cierra:c}),0);
junta('x',[[-.055,.345],[-.045,.52],[-.050,.70],[-.075,1.016],[-.095,1.25],[-.118,1.619],[-.075,1.775]]);junta('x',[[1.002,.345],[1.022,.62],[1.050,.90],[1.045,1.035]]);
junta('x',[[-.948,.655],[-.965,.80],[-.985,1.02],[-.986,1.128]]);junta('x',[[-.976,1.672],[-.945,1.80]]);
junta('x',[[1.69,.672],[1.80,.676],[1.90,.692],[1.99,.712]]);junta('x',[[-1.575,.545],[-1.80,.556]]);
junta('-z',[[.690,.585],[.695,.76],[.703,1.085],[.640,1.508],[.585,1.76]]);junta('y',[[.716,1.21],[.725,1.45],[.728,1.70],[.712,1.86],[.704,1.935]]);junta('z',[[.682,.858],[.52,.852],[.462,.830],[.386,.828],[0,.838]]);
t.espejo('coche','surco',cinta(S,'x',[[-.990,.994],[-1.785,1.010]],.018,{off:.001}),0);junta('x',[[-.990,1.030],[-1.80,1.052]]);
for(const q of[[[.938,.630],[.938,.668],[-.040,.700],[-.040,.660]],[[-.060,.661],[-.060,.701],[-.766,.726],[-.766,.687]]])t.espejo('coche','plastico2',pieza(S,'x',redondea(q,.12,3),{off:.012,canto:.016,paso:.04,bisel:.006}),40);
for(const q of[[[.870,.372],[.870,.402],[-.036,.420],[-.036,.388]],[[-.058,.389],[-.058,.421],[-.745,.442],[-.745,.410]]])t.espejo('coche','cromo',pieza(S,'x',redondea(q,.2,3),{off:.004,canto:.006,paso:.05,bisel:.002}),40);
for(const s of[1])t.pon('coche','surco',cinta(S,'x',redondea([[-1.605,.822],[-1.605,.955],[-1.768,.955],[-1.768,.822]],.22,5),.006,{off:.0012,cierra:true}),0);
for(const[z,y]of[[.105,.898],[-.225,.918]]){t.espejo('coche','oscuro',pieza(S,'x',circulo([z,y+.004],.043,28).map(([a,b])=>[z+(a-z)*.80,b]),{off:.0015,canto:.002,paso:.02,bisel:0}),45);t.espejo('coche','pintura',pieza(S,'x',redondea([[z-.088,y-.014],[z-.088,y+.016],[z+.088,y+.016],[z+.088,y-.014]],.45,5),{off:.030,canto:.020,paso:.016,bomba:.008,bisel:.008}),45)}
t.espejo('coche','cromo',pieza(S,'x',redondea([[1.050,.838],[1.050,.866],[1.104,.866],[1.104,.838]],.4,5),{off:.006,canto:.008,paso:.012}),40);t.espejo('coche','ambar',pieza(S,'x',redondea([[1.066,.844],[1.066,.860],[1.088,.860],[1.088,.844]],.3,3),{off:.0085,canto:.004,paso:.01,bisel:.001}),40);
for(const s of[1,-1]){const e=-s*.10;t.pon('coche','pintura',caja(0,0,0,.205,.215,.125,.055,6).rotateY(e).translate(s*1.005,1.205,.855),50);t.pon('coche','oscuro',caja(s*.915,1.110,.870,.16,.060,.080,.022,4),50);t.pon('coche','espejo',caja(0,0,0,.170,.178,.006,.03,4).rotateY(e).translate(s*1.0,1.205,.791));t.pon('coche','oscuro',caja(0,0,0,.186,.194,.010,.03,4).rotateY(e).translate(s*1.0,1.205,.7945))}
for(const x of[.17,.42])t.espejo('coche','surco',cinta(S,'y',[[x,-1.55],[x,.28]],.012,{off:.0008}),0);junta('y',[[.60,.42],[.66,-.05],[.665,-1.55]]);
// ---------- Frontal ----------
K.faroHondo(t,S,FA,[[.700,.783,.054],[.553,.785,.047],[.622,.733,.026,'ambar']],{h:.050,hf:.054,iy:1});
const SC=new K.SupF((x,y)=>1.7+(zf(y)-1.7)*Math.sqrt(Math.max(0,1-(x/W(1.9))**2)));
const PA=redondea([[-.386,.819],[-.369,.766],[-.330,.706],[-.268,.676],[0,.670],[.268,.676],[.330,.706],[.369,.766],[.386,.819],[0,.830]],.10,3);t.pon('coche','negro',pieza(SC,'z',PA,{off:.004,canto:.01,paso:.03}),30);
for(const[y,a]of[[.795,.365],[.757,.345],[.718,.318]])for(const s of[1,-1])t.pon('coche','oscuro',pieza(SC,'z',redondea([[s*.07,y-.007],[s*.07,y+.008],[s*a,y+.008],[s*(a-.008),y-.007]],.2,3),{off:.016,canto:.014,paso:.03,bisel:.004}),40);
t.pon('coche','cromo',pieza(SC,'z',circulo([0,.757],.068,40),{off:.028,canto:.03,paso:.02,bomba:.004,hueco:[circulo([0,.757],.057,36)]}),45);t.pon('coche','grismate',pieza(SC,'z',circulo([0,.757],.058,36),{off:.022,canto:.004,paso:.02,bomba:.006}),45);
// Banda del paragolpes, con su contorno, y tomas de aire
t.espejo('coche','surco',cinta(SC,'z',[[.262,.612],[.40,.616],[.62,.621],[.715,.621],[.742,.608],[.736,.578],[.70,.547],[.62,.533],[.52,.529],[.262,.528]],.006,{off:.002}),0);
t.pon('coche','negro',pieza(SC,'z',redondea([[-.362,.450],[-.345,.322],[0,.312],[.345,.322],[.362,.450],[0,.446]],.05,3),{off:.004,canto:.01,paso:.03}),30);for(const y of[.345,.378,.411])t.pon('coche','oscuro',pieza(SC,'z',[[-.335,y-.004],[-.335,y+.004],[.335,y+.004],[.335,y-.004]],{off:.012,canto:.010,paso:.03,bisel:.002}),30);for(const x of serie(-.28,.28,8))t.pon('coche','oscuro',cinta(SC,'z',[[x,.322],[x,.445]],.004,{off:.008}),0);
t.espejo('coche','negro',pieza(SC,'z',redondea([[.436,.448],[.722,.452],[.715,.395],[.655,.350],[.52,.343],[.42,.347]],.12,4),{off:.004,canto:.01,paso:.03}),30);for(const y of[.372,.397,.422])t.espejo('coche','oscuro',pieza(SC,'z',[[.445,y-.0035],[.445,y+.0035],[.592,y+.0035],[.592,y-.0035]],{off:.010,canto:.008,paso:.03,bisel:.002}),30);
t.espejo('coche','oscuro',pieza(SC,'z',circulo([.641,.409],.043,30),{off:.012,canto:.012,paso:.015}),30);t.espejo('luces','cromo',pieza(SC,'z',circulo([.641,.409],.035,30),{off:.015,canto:.006,paso:.012,bomba:.008}),45);
K.placaM(t,S,0,.556,'z');t.pon('coche','negro',pieza(SC,'z',redondea([[-.27,.480],[-.27,.620],[.27,.620],[.27,.480]],.05,2),{off:.006,canto:.012,paso:.04}),30);
// ---------- Trasera ----------
t.pon('coche','negro',pieza(SB,'-z',redondea([[-.330,.768],[-.332,.985],[-.29,1.004],[0,1.012],[.29,1.004],[.332,.985],[.330,.768]],.05,3),{off:.004,canto:.01,paso:.03}),30);t.pon('coche','plastico',pieza(SB,'-z',redondea([[-.325,.950],[-.327,.986],[-.29,1.002],[0,1.010],[.29,1.002],[.327,.986],[.325,.950]],.05,3),{off:.024,canto:.024,paso:.03,bisel:.006}),40);K.placaM(t,SB,0,.872,'-z');
t.pon('coche','cromo',pieza(SB,'-z',circulo([0,1.087],.057,36),{off:.014,canto:.016,paso:.02,bomba:.004,hueco:[circulo([0,1.087],.047,32)]}),45);t.pon('coche','grismate',pieza(SB,'-z',circulo([0,1.087],.048,32),{off:.010,canto:.004,paso:.02,bomba:.005}),45);
t.pon('coche','oscuro',pieza(SB,'-z',redondea([[-.088,.672],[-.088,.736],[.090,.736],[.090,.672]],.2,4),{off:.006,canto:.01,paso:.02}),40);t.pon('coche','negro',pieza(SB,'-z',redondea([[-.030,.684],[-.030,.724],[.078,.724],[.078,.684]],.2,4),{off:.0085,canto:.004,paso:.02}),40);
K.rotulo(t,SB,'-z','CADDY',.535,1.088,.165,.034,.010);K.rotulo(t,SB,'-z','LIFE',-.545,1.086,.105,.034,.010);
t.pon('pilotos','rojovidrio',pieza(SB,'-z',redondea([[-.090,1.777],[-.090,1.803],[.090,1.803],[.090,1.777]],.2,3),{off:.008,canto:.012,paso:.02}),40);
{const q=[[.045,1.215],[-.10,1.207],[-.30,1.196],[-.53,1.188]].map(([x,y],i)=>{const p=SB.punto('-z',x,y,i<2?.026:.014).p;return[p.x,p.y,p.z]});t.pon('limpia','oscuro',tubo(q,.008,20,8));t.pon('limpia','oscuro',new T.SphereGeometry(.022,16,10).translate(q[0][0],q[0][1],q[0][2]+.006))}
for(const x of[.25,.64])t.espejo('coche','oscuro',pieza(PGT,'-z',circulo([x,.430],.014,20),{off:.002,canto:.004,paso:.01,bisel:.001}),40);t.pon('coche','surco',cinta(PGT,'-z',circulo([-.50,.450],.026,26),.003,{off:.0012,cierra:true}),0);
// ---------- Bajos, ruedas e interior ----------
t.pon('bajos','negro',caja(0,.335,-.1,1.30,.09,3.4,.02));for(const s of[1,-1])t.pon('bajos','negro',caja(s*.775,.305,.05,.14,.07,1.85,.02));
K.ruedas(t,EJ,{R:.317,ancho:.200,rl:.203,tapa:7,radio:.70,hueco:[.031,.050],tuercas:0,paso:.428,xi:.862});
const gr=(m,g,a=50)=>t.pon('coche',m,g,a);
gr('interior',caja(0,.46,.08,1.52,.05,1.75,.01));gr('moqueta',caja(0,.585,-1.29,1.16,.03,1.16,.005));gr('interior',caja(0,.52,-.80,1.40,.16,.02,.005));gr('moqueta',caja(0,.60,-1.45,1.16,.02,1.0,.005));
// Guardabarros interiores: medio cilindro y tapa, para que no se vea el habitáculo por el paso de rueda
for(const z of EZ){const a=serie(-.02,Math.PI+.02,33).map(k=>[z+Math.cos(k)*.418,.317+Math.sin(k)*.418]),f=a.map(([w,y])=>[[W(w)*kx(y)-.004,y,w],[.58,y,w]]),g=a.map(([w,y])=>[[.58,y,w],[.58,.317,z]]);for(const q of[f,g])for(const r of[q,q.map(l=>[l[1],l[0]])])t.espejo('bajos','negro',rejilla(r),40)}
// Salpicadero con visera, aireadores redondos y consola
gr('salpicadero',caja(0,.93,1.13,1.50,.26,.50,.10,6));gr('salpicadero',caja(0,1.03,1.24,1.36,.10,.34,.05,5));gr('salpicadero',caja(.38,1.075,1.03,.40,.11,.22,.05,5));for(const x of[.68,.09,-.09,-.68]){const p=[x,1.02,.880];gr('cromo',cil(p,[x,1.028,.862],.046,.046,28));gr('negro',cil([p[0],p[1]+.004,.866],[p[0],p[1]+.008,.860],.037,.037,24))}
gr('oscuro',caja(0,.90,.868,.21,.13,.012,.008,2));gr('blanco',caja(0,.905,.861,.115,.075,.004,.003,1));gr('salpicadero',caja(0,.62,.62,.20,.20,.62,.04,4));gr('negro',cil([0,.70,.66],[0,.84,.62],.022,.014,16));gr('negro',new T.SphereGeometry(.026,18,12).translate(0,.855,.617));K.volante(t,.38,1.02,.76,.185);
// Butacas grises con centro negro y banda a rayas claras
const butaca=(x,y,z,w,alto,zr=-.29)=>{const D=-.24;gr('asientos',caja(x,y,z,w,.17,.50,.065,5));gr('asientos',caja(0,0,0,w,alto,.14,.065,5).rotateX(D).translate(x,y+.05+alto/2,z+zr));const c=w*.56;gr('asiento2',caja(x,y+.082,z+.01,c,.012,.44,.005,2));const rs=(m,a,h,yy,e)=>gr(m,caja(0,yy,e,a,h,.012,.003,1).rotateX(D).translate(x,y+.05+alto/2,z+zr));rs('asiento2',c,alto*.62,-alto*.12,.071);
 for(let i=0;i<15;i++)rs('raya',c*.30,.007,-alto*.40+i*alto*.60/15,.076);for(let i=0;i<12;i++)gr('raya',caja(x,y+.089,z-.19+i*.035,c*.30,.004,.010,.001,1));for(const s of[1,-1])gr('cromo',cil([x+s*.05,y+alto+.01,z+zr-.075],[x+s*.05,y+alto+.12,z+zr-.10],.006,.006,8));gr('asientos',caja(0,0,0,w*.56,.165,.10,.045,5).rotateX(D*.6).translate(x,y+alto+.175,z+zr-.105))};
for(const x of[.37,-.37])butaca(x,.66,.36,.50,.62);for(const x of[.44,0,-.44])butaca(x,.64,-.52,.43,.60);gr('gris',caja(0,.70,.22,.13,.10,.30,.03,3));
// Bandeja del maletero, forrada, y costados
gr('asientos',caja(0,1.005,-1.42,1.10,.030,.74,.012,3));gr('gris',caja(0,1.022,-1.36,.92,.006,.36,.003,1));for(const s of[1,-1])gr('interior',caja(s*.68,.93,-1.45,.16,.20,.80,.04,3));
t.espejo('coche','interior',infla(parte(parte(K.une([rejilla(TUBO)]),(x,y,z)=>Math.max(y-1.03,z-1.1))[0],(x,y,z)=>Math.max(.55-x,...EZ.map(e=>.44-Math.hypot(z-e,y-.317))))[0],.05),0);
// Retrovisor con la hoja amarilla y pegatina verde del parabrisas
gr('oscuro',caja(0,1.565,.62,.25,.065,.03,.02,3));{const h=[[0,.075],[.022,.052],[.045,.050],[.036,.022],[.040,-.005],[.018,-.028],[.004,-.040],[.006,-.066],[-.006,-.066],[-.004,-.040],[-.018,-.028],[-.040,-.005],[-.036,.022],[-.045,.050],[-.022,.052]],s=new T.Shape(h.map(p=>new T.Vector2(p[0]*.85,p[1]*.85)));gr('amarillo',new T.ExtrudeGeometry(s,{depth:.004,bevelEnabled:false}).rotateY(.25).translate(.0,1.43,.62),20);gr('negro',cil([0,1.49,.622],[0,1.54,.622],.0015,.0015,6))}
{const p=S.punto('y',-.60,1.155,-.010);gr('verde',new T.CylinderGeometry(.038,.038,.002,28).applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),p.n)).translate(p.p.x,p.p.y,p.p.z));}
t.sombrea({alcance:.45,rayos:26,sin:K.SIN});K.aclara(t);await t.escribe(process.argv[2]||new URL('../modelos/caddy.glb',import.meta.url).pathname);
