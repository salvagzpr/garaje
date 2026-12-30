// Peugeot Expert Combi de 2005 (primera serie, frontal de 2004). Modelo propio: proporciones de su ficha y de fotos.
// Uso: node fuente/expert.mjs  ->  modelos/expert.glb
import {T,V,Taller,caja,cil,tubo,redondea,circulo,torno} from './util.mjs';import * as K from './kit.mjs';import {carga} from './carga.mjs';
const t=new Taller(),{parte,signo,Sup,pieza,cinta,rejilla,tabla,infla,espejo,vacia}=K;
const ZC=1.24,ZH=.40;                      // base y borde alto del parabrisas
const hood=tabla([[1.24,1.225],[1.5,1.165],[1.8,1.075],[2.02,.985],[2.2,.90]]),para=tabla([[.40,1.800],[.62,1.685],[.9,1.500],[1.24,1.232]]),roof=tabla([[-2.2,1.845],[-1.9,1.885],[-1.2,1.915],[-.5,1.910],[0,1.882],[.25,1.842],[.40,1.800]]);
const top=z=>z>ZC?hood(z):z>ZH?para(z):roof(z);
const kx=tabla([[.20,.940],[.34,.972],[.6,.995],[.85,1],[1.1,.985],[1.35,.940],[1.6,.886],[1.8,.835],[1.95,.80]]),W=tabla([[-2.2,.895],[-1.6,.915],[-.6,.920],[.6,.920],[1.2,.912],[1.6,.895],[1.9,.862],[2.1,.82]]);
const cor=tabla([[-2.2,.045],[0,.05],[.4,.05],[1.0,.075],[1.24,.075],[1.6,.055],[2.1,.045]]),rad=tabla([[-2.2,.10],[0,.10],[.4,.075],[.9,.05],[1.24,.05],[1.6,.07],[2.1,.07]]);
const Y0=.235,NB=10,NS=34,NC=8,NT=18;
/** Sección en z: del bajo, por el costado, hasta el centro de arriba. */
function secc(z){const H=top(z),c=cor(z),r=rad(z),ye=H-c-r*.9,p=[];for(let i=0;i<NB;i++)p.push([W(z)*kx(Y0)*i/NB,Y0]);for(let i=0;i<=NS;i++){const y=Y0+(ye-Y0)*i/NS;p.push([W(z)*kx(y),y])}const[xe]=p[NB+NS],xb=xe-r,yb=H-c;for(let i=1;i<=NC;i++){const a=i/NC*Math.PI/2;p.push([xb+r*Math.cos(a)-(1-Math.cos(a))*0,ye+(yb-ye)*Math.sin(a)])}for(let i=1;i<=NT;i++){const x=xb*(1-i/NT);p.push([x,yb+c*(1-(x/xb)**2)])}return p}
const Z=[];for(let z=-2.06;z<2.0;z+=.022)Z.push(z);for(const q of[ZC,ZH]){const i=Z.reduce((b,z,j)=>Math.abs(z-q)<Math.abs(Z[b]-q)?j:b,0);Z[i]=q}Z.push(2.02);
const F=Z.map(z=>secc(z).map(([x,y])=>[x,y,z]));
/** Remate de los extremos: anillos que se cierran hacia el centro sobre una cara abombada. */
function remate(z0,cara,n,pend,cy){const s=secc(z0),o=[];for(let i=1;i<=26;i++){const q=1-Math.pow(i/26,1.55),k=Math.pow(1-Math.pow(q,n),1/n);o.push(s.map(([x,y],j)=>{const arriba=Math.max(0,Math.min(1,(j-NB-NS)/NC)),xx=x*q;let yy=cy+(y-cy)*q;const z=z0+(cara(xx,yy)-z0)*k;yy-=pend*Math.abs(z-z0)*arriba*q;return[xx,yy,z]}))}return o}
const frente=remate(2.02,(x,y)=>2.300-.20*Math.pow(Math.abs(x)/.86,2.6)-.35*Math.max(0,y-.70)**1.15-1.6*Math.max(0,.42-y)**2,4.2,.42,.62),atras=remate(-2.06,(x,y)=>-2.215+.035*Math.pow(Math.abs(x)/.86,4)+.085*Math.max(0,y-1.0),7,.05,1.05);
let casco=K.une([rejilla([...atras].reverse().concat(F,frente))]);
{const n=new T.Vector3(),P=casco.attributes.position;} // la orientación se corrige abajo
// Orienta las caras hacia fuera
{const P=casco.attributes.position,a=V(),b=V(),c=V(),q=V();for(let i=0;i<P.count;i+=3){a.fromBufferAttribute(P,i);b.fromBufferAttribute(P,i+1);c.fromBufferAttribute(P,i+2);const n=b.clone().sub(a).cross(c.clone().sub(a));q.copy(a).add(b).add(c).divideScalar(3).sub(V(0,.95,Math.max(-1.5,Math.min(1.5,a.z))));if(n.dot(q)<0){P.setXYZ(i+1,c.x,c.y,c.z);P.setXYZ(i+2,b.x,b.y,b.z)}}}
const S=new Sup(K.une([casco,espejo(casco)])),EJ=[[1.40,.79],[-1.42,.79]],RA=.372;const quita=(f)=>{const[a,b]=parte(casco,f);casco=b;return a};
for(const[z]of EJ)quita((x,y,zz)=>x<.5?1:Math.hypot(zz-z,y-.335)-RA);
// ---- Paragolpes grises, en la propia chapa
const zp=(x,y,z)=>Math.max(1.78-z,y-(.715+.02*Math.min(1,Math.max(0,2.1-z)*3)));let pd=quita(zp);const zt=(x,y,z)=>Math.max(z+1.80,y-.60);let pt=quita(zt);
t.espejo('coche','plastico',infla(pd,.012),45);t.espejo('coche','negro',pd,45);t.espejo('coche','negro',pt,45);
// Detrás: banda negra al pie de las puertas y, debajo, un paragolpes con escalón
{const[bajo,alto]=parte(pt,(x,y)=>y-.47);t.espejo('coche','plastico2',infla(alto,.006),45);const B=infla(bajo,.034);t.espejo('coche','plastico2',B,45);const ST=[];for(const x of K.serie(0,.875,24)){const q=z=>[x,.47,z],zz=-2.215+.035*Math.pow(x/.86,4);ST.push([q(zz+.05),q(zz-.036)])}t.espejo('coche','plastico2',rejilla(ST),0);t.espejo('coche','plastico2',rejilla(ST.map(r=>[r[1],r[0]])),0)}
// ---- Cristales
const goma=(Q,eje)=>{const c=cinta(S,eje,Q,.026,{off:.0035,cierra:true});t.espejo('coche','negro',c,0)};
const lun=(Q,eje,f,mat='vidriocoche')=>{const g=quita(f||((x,y,z)=>eje=='x'?Math.max(signo(z,y,Q),.4-x):Math.max(signo(x,y,Q),z+1.9)));if(vacia(g))return;const h=infla(g,-.004);t.espejo('coche',mat,h,0);goma(Q,eje)};
const R=(p,r=.16)=>redondea(p,r,4);
lun(R([[.96,1.175],[.79,1.175],[.79,1.435]],.10),'x');                                       // triángulo fijo
lun(R([[.725,1.165],[.075,1.165],[.075,1.675],[.40,1.675],[.725,1.475]],.10),'x');            // puerta delantera
lun(R([[-.17,1.165],[-.86,1.165],[-.86,1.675],[-.17,1.675]],.12),'x');                        // corredera
lun(R([[-1.10,1.165],[-1.93,1.165],[-1.90,1.655],[-1.10,1.675]],.12),'x');                    // costado trasero
lun(R([[.055,1.17],[.685,1.17],[.625,1.66],[.055,1.68]],.13),'-z');                            // puertas traseras
{const xe=tabla([[.40,.690],[.8,.775],[1.24,.800]]);const g=quita((x,y,z)=>Math.max(z-1.215,.425-z,x-xe(z),1.15-y));const h=infla(g,-.004);t.espejo('coche','vidriocoche',h,0);
  const bo=[[0,1.215],[.4,1.215],[xe(1.215),1.205],[xe(.9),.9],[xe(.6),.6],[xe(.43),.43],[.4,.425],[0,.425]];t.espejo('coche','negro',cinta(S,'y',bo,.034,{off:.003}),0)
  // Limpiaparabrisas y rejilla de entrada de aire
  t.espejo('coche','negro',cinta(S,'y',[[0,1.262],[.45,1.262],[.76,1.235]],.055,{off:.003}),0);for(const[a,b]of[[[.62,1.235],[.02,1.10]],[[-.05,1.235],[-.62,1.13]]]){const q=[0,.33,.66,1].map(k=>{const x=a[0]+(b[0]-a[0])*k,z=a[1]+(b[1]-a[1])*k,p=S.punto('y',x,z,.016);return[p.p.x,p.p.y,p.p.z]});t.pon('limpia','oscuro',tubo(q,.007,20,8));t.pon('limpia','oscuro',tubo(q.map(p=>[p[0],p[1]-.008,p[2]]),.005,20,6))}}
// ---- Hueco de los faros
const FA=redondea([[.415,.765],[.425,.885],[.52,.945],[.70,.965],[.812,.925],[.828,.80],[.76,.742],[.55,.738]],.28,5);quita((x,y,z)=>Math.max(signo(x,y,FA)+.004,1.75-z));
// ---- Pilotos, recortados en la esquina
for(const[a,b,m]of[[.665,.80,'rojovidrio'],[.80,.865,'fondopiloto'],[.865,.93,'ambar'],[.93,1.09,'rojovidrio']]){const g=infla(quita((x,y,z)=>Math.max(z+2.105,.785-x,a-y,y-b)),.008);t.espejo('pilotos',m,g,40)}
// ---- Chapa
t.espejo('coche','pintura',casco,28);
// ---- Juntas
const junta=(eje,p,c=false,w=.007)=>t.espejo('coche','surco',cinta(S,eje,p,w,{off:.0012,cierra:c}),0);
junta('x',[[1.02,.70],[1.015,1.10],[.985,1.19],[.42,1.715],[.30,1.745],[.02,1.755],[-.035,1.70],[-.04,.42],[.93,.42],[1.0,.52],[1.02,.70]]);
const dcha=(m,g,p)=>t.pon('coche',m,espejo(g),p);dcha('surco',cinta(S,'x',[[-.05,1.80],[-.985,1.815],[-.985,1.12],[-1.02,.80],[-1.03,.70],[-.98,.42],[-.05,.42]],.007,{off:.0012}),0);
for(const p of[[[0,.485],[0,1.80]],[[.765,.49],[.762,1.3],[.70,1.74],[.62,1.79],[0,1.80]]])t.espejo('coche','surco',cinta(S,'-z',p,.011,{off:.009}),0);
junta('y',[[.80,1.24],[.745,1.7],[.60,2.05],[.43,2.12]]);junta('y',[[0,2.10],[.40,2.10]]);
dcha('oscuro',cinta(S,'x',[[-1.0,1.085],[-2.02,1.085]],.022,{off:.002}),0);
// Boca del depósito, en el lado izquierdo
t.pon('coche','surco',cinta(S,'x',redondea([[-1.13,.90],[-1.13,1.06],[-1.30,1.06],[-1.30,.90]],.25,5),.006,{off:.0012,cierra:true}),0);                 // guía de la corredera
// ---- Moldura gris y tiradores
for(const q of[[[.955,.665],[.90,.795],[-.028,.795],[-.028,.665]],[[-.056,.665],[-.056,.795],[-1.005,.795],[-1.015,.665]],[[-1.045,.735],[-1.04,.795],[-2.06,.795],[-2.06,.690],[-1.80,.690],[-1.72,.735]]])t.espejo('coche','plastico',pieza(S,'x',redondea(q,.06,2),{off:.014,canto:.02,paso:.04,bisel:.006}),40);
for(const z of[.055,-.135])(z>0?(m,g,p)=>t.espejo('coche',m,g,p):dcha)('oscuro',pieza(S,'x',circulo([z,.985],.5,28).map(([a,b])=>[z+(a-z)*.066,.985+(b-.985)*.17]),{off:.010,canto:.014,paso:.02,bomba:.006}),45);
t.espejo('coche','faro',pieza(S,'x',redondea([[1.12,.895],[1.06,.895],[1.06,.93],[1.12,.93]],.3,4),{off:.007,canto:.01,paso:.012}),45);
// ---- Retrovisores grises
for(const s of[1,-1]){t.pon('coche','grismate',caja(0,0,0,.20,.27,.11,.045,5).rotateY(-s*.12).translate(s*1.045,1.30,.80),50);t.pon('coche','oscuro',caja(s*.935,1.215,.79,.14,.07,.07,.02,3),50);t.pon('coche','espejo',caja(0,0,0,.165,.23,.006,.02,3).rotateY(-s*.12).translate(s*1.04,1.30,.742))}
// ---- Frontal
K.faro(t,S,FA,[[.715,.842,.085],[.535,.842,.056]]);
t.espejo('coche','pinturanueva',pieza(S,'z',[[0,.795],[0,.925],[.30,.930],[.385,.905],[.392,.80],[.36,.775],[.20,.772],[.12,.79]],{off:.020,canto:.03,paso:.03,bisel:.012,liso:.05}),40);
t.espejo('coche','oscuro',pieza(S,'z',redondea([[.125,.868],[.135,.893],[.345,.893],[.355,.872],[.24,.862]],.2,3),{off:.0225,canto:.004,paso:.02}),30);
t.espejo('coche','oscuro',pieza(S,'z',[[0,.728],[0,.775],[.20,.768],[.36,.768],[.39,.738],[.38,.726]],{off:.008,canto:.01,paso:.03}),30);
{const e=[[-.082,.905],[-.062,.930],[.062,.930],[.082,.905],[.072,.80],[.035,.772],[-.035,.772],[-.072,.80]];t.pon('coche','cromo',pieza(S,'z',redondea(e,.3,4),{off:.030,canto:.02,paso:.02,bisel:.006,hueco:[redondea(e.map(([x,y])=>[x*.80,.852+(y-.852)*.80]),.3,4)]}),45);t.pon('coche','oscuro',pieza(S,'z',redondea(e.map(([x,y])=>[x*.82,.852+(y-.852)*.82]),.3,4),{off:.026,canto:.01,paso:.02}),45);for(const y of[.80,.825,.85,.875,.90])t.pon('coche','grismate',cinta(S,'z',[[-.055,y],[.055,y]],.005,{off:.030}),0);for(const x of[-.04,-.02,0,.02,.04])t.pon('coche','grismate',cinta(S,'z',[[x*.8,.79],[x,.905]],.004,{off:.0305}),0)}
const SB=new Sup(K.une([infla(pd,.012),espejo(infla(pd,.012))]));
for(const[a,b,w]of[[.445,.405,.50],[.385,.345,.56]])t.espejo('coche','negro',pieza(SB,'z',redondea([[0,a],[0,b],[w-.05,b],[w,a-.008],[w,a]],.12,2),{off:.006,canto:.006,paso:.03,bisel:0}),30);
t.espejo('coche','negro',pieza(SB,'z',circulo([.70,.415],.062,30).map(([x,y])=>[.70+(x-.70)*1.2,y]),{off:.005,canto:.006,paso:.02,bisel:0}),30);for(const y of[.395,.415,.435])t.espejo('coche','plastico',cinta(SB,'z',[[.64,y],[.76,y]],.007,{off:.010}),0);
t.espejo('coche','surco',cinta(SB,'z',[[0,.588],[.84,.588]],.006,{off:.001}),0);K.placaM(t,SB,0,.522,'z');
// ---- Trasera
// Matrícula en su rebaje, con dos luces encima
t.pon('coche','surco',cinta(S,'-z',redondea([[.075,.80],[.075,1.045],[.70,1.045],[.70,.80]],.16,5),.008,{off:.001,cierra:true}),0);K.placaM(t,S,.385,.905,'-z');for(const x of[.27,.50])t.pon('coche','oscuro',caja(x,.985,S.toca('-z',x,.985).p.z-.010,.10,.024,.034,.008,3));
t.pon('coche','oscuro',caja(.385,.838,S.toca('-z',.385,.838).p.z-.012,.52,.022,.008,.002));
K.rotulo(t,S,'-z','PEUGEOT',.40,.672,.40,.060,.013);
// Tirador, tercera luz y bisagras del color del coche
t.pon('coche','oscuro',pieza(S,'-z',redondea([[-.045,.81],[-.045,1.0],[-.150,1.0],[-.150,.81]],.12,4),{off:.010,canto:.014,paso:.02}),40);t.pon('coche','surco',cinta(S,'-z',[[-.075,.96],[-.125,.96]],.022,{off:.013}),0);t.pon('coche','oscuro',cinta(S,'-z',[[-.10,.96],[-.10,.85]],.022,{off:.016}),0);
t.pon('pilotos','rojovidrio',pieza(S,'-z',redondea([[.055,1.735],[.055,1.785],[.215,1.785],[.215,1.735]],.45,6),{off:.030,canto:.03,paso:.015,bomba:.004}),50);
for(const y of[.655,1.20])t.espejo('coche','pintura',caja(.772-(y>1?.004:0),y,-2.186-(y<1?.006:0),.13,.075,.040,.012,3),40);
// Bola de remolque
t.pon('coche','negro',cil([0,.30,-1.95],[0,.285,-2.31],.024,.022,14));t.pon('coche','negro',tubo([[0,.285,-2.29],[0,.285,-2.36],[0,.33,-2.40],[0,.38,-2.40]],.020,20,12));t.pon('coche','negro',new T.SphereGeometry(.034,20,14).translate(0,.405,-2.40),60);t.pon('coche','blanco',caja(-.035,.29,-2.30,.006,.05,.04,.001));
K.baca(t,S,{x:.66,z0:-1.98,z1:.02,alto:.05,barras:7,rail:.075});
// Antena, bajos, ruedas e interior
{const p=S.punto('y',.0,.28,0).p;t.pon('coche','negro',cil([0,p.y,p.z],[0,p.y+.30,p.z-.34],.004,.0025,8));t.pon('coche','negro',cil([0,p.y-.005,p.z+.006],[0,p.y+.025,p.z-.02],.014,.010,14))}
t.pon('bajos','negro',caja(0,.30,0,1.40,.10,4.0,.02));for(const s of[1,-1])t.pon('bajos','negro',caja(s*.80,.30,-.01,.14,.10,2.0,.02));
K.ruedas(t,EJ,{R:.324,ancho:.205,rl:.196,tapa:7,hueco:[.028,.036],radio:.64,paso:.385,xi:.90});
t.pon('coche','interior',caja(0,.50,-.55,1.62,.05,3.0,.01));t.pon('coche','salpicadero',caja(0,.98,1.06,1.60,.30,.46,.10,5),50);t.pon('coche','salpicadero',caja(0,1.12,1.10,1.50,.06,.34,.03,3),50);K.volante(t,.42,1.10,.70,.20);
t.espejo('coche','interior',infla(parte(parte(K.une([rejilla(F)]),(x,y,z)=>Math.max(y-1.15,z-1.0,-2.0-z))[0],(x,y,z)=>.55-x)[0],.05),0);
K.asiento(t,.42,.74,.36);K.asiento(t,-.30,.74,.36,{w:.80});carga(t);
t.pon('coche','oscuro',caja(0,1.70,.52,.24,.06,.03,.02,3));
t.sombrea({alcance:.45,rayos:26,sin:K.SIN});K.aclara(t);K.gasta(t);await t.escribe(process.argv[2]||new URL('../modelos/expert.glb',import.meta.url).pathname);
