// Peugeot Expert Combi de 2005 (primera serie, frontal de 2004). Modelo propio: silueta tomada del plano de cotas (4.522 x 1.844 x 1.919, batalla 2.824) y detalles de fotos.
// Uso: node fuente/expert.mjs  ->  modelos/expert.glb
import {T,V,Taller,caja,cil,tubo,redondea,circulo,torno} from './util.mjs';import * as K from './kit.mjs';import {carga} from './carga.mjs';
const t=new Taller(),{parte,signo,Sup,pieza,cinta,rejilla,tabla,infla,espejo,vacia}=K;
const ZC=1.52,ZH=.66;                      // base y borde alto del parabrisas, en el centro
const hood=tabla([[1.52,1.200],[1.7,1.133],[1.9,1.042],[2.02,.982],[2.2,.89]]),para=tabla([[.66,1.675],[.95,1.505],[1.2,1.362],[1.52,1.200]]),roof=tabla([[-2.1,1.875],[-1.9,1.905],[-1.4,1.918],[-.4,1.919],[0,1.905],[.26,1.862],[.47,1.783],[.66,1.675]]);
const top=z=>z>ZC?hood(z):z>ZH?para(z):roof(z);
const kx=tabla([[.20,.945],[.34,.975],[.6,.997],[.80,1],[.93,.996],[1.05,.972],[1.2,.936],[1.43,.862],[1.6,.800],[1.7,.763],[1.85,.700]]),W=tabla([[-2.2,.895],[-1.6,.918],[-.6,.922],[.6,.922],[1.2,.920],[1.6,.912],[1.9,.893],[2.1,.862]]);
const xc=z=>.60-.17*(z-1.5)/.6,suave=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};      // nervio del capó
const cor=tabla([[-2.2,.040],[0,.045],[.5,.06],[.66,.075],[1.52,.078],[1.8,.060],[2.1,.045]]),rad=tabla([[-2.2,.085],[0,.085],[.66,.06],[1.1,.05],[1.52,.05],[1.7,.06],[2.1,.07]]);
const Y0=.215,NB=10,NS=34,NC=8,NT=34;
/** Sección en z: del bajo, por el costado, hasta el centro de arriba. */
function secc(z){const H=top(z),c=cor(z),r=rad(z),ye=H-c-r*.9,p=[];for(let i=0;i<NB;i++)p.push([W(z)*kx(Y0)*i/NB,Y0]);for(let i=0;i<=NS;i++){const y=Y0+(ye-Y0)*i/NS;p.push([W(z)*kx(y),y])}const[xe]=p[NB+NS],xb=xe-r,yb=H-c;for(let i=1;i<=NC;i++){const a=i/NC*Math.PI/2;p.push([xb+r*Math.cos(a)-(1-Math.cos(a))*0,ye+(yb-ye)*Math.sin(a)])}for(let i=1;i<=NT;i++){const x=xb*(1-i/NT);p.push([x,yb+c*(1-(x/xb)**2)-.020*suave(1.50,1.62,z)*suave(xc(z)-.03,xc(z)+.085,x)])}return p}
const Z=[];for(let z=-1.90;z<2.0;z+=.022)Z.push(z);for(const q of[ZC,ZH]){const i=Z.reduce((b,z,j)=>Math.abs(z-q)<Math.abs(Z[b]-q)?j:b,0);Z[i]=q}Z.push(2.02);
// Los paragolpes suben hacia los extremos
const fondo=z=>z<-1.79?.262+.045*suave(-1.8,-2.15,z):z>1.77?.238+.085*suave(1.77,2.3,z):.215,sube=([x,y,z])=>[x,Math.max(y,fondo(z)),z];
const F=Z.map(z=>secc(z).map(([x,y])=>sube([x,y,z])));
/** Remate de los extremos: anillos que se cierran hacia el centro sobre una cara abombada. */
function remate(z0,cara,n,pend,cy,N=26,e=1.55){const s=secc(z0),o=[];for(let i=1;i<=N;i++){const q=1-Math.pow(i/N,e),k=Math.pow(1-Math.pow(q,n),1/n);o.push(s.map(([x,y],j)=>{const arriba=Math.max(0,Math.min(1,(j-NB-NS)/NC)),xx=x*q;let yy=cy+(y-cy)*q;let z=z0+(cara(xx,yy)-z0)*k;const y1=yy;for(let r=0;r<4;r++){yy=y1-pend*Math.abs(z-z0)*arriba*q*(1-i/N);z=z0+(cara(xx,yy)-z0)*k}return sube([xx,yy,z])}))}return o}
const caraT=(x,y)=>-2.185+.035*Math.pow(Math.abs(x)/.86,4)+.165*Math.max(0,y-1.0)**1.12+.03*Math.max(0,.62-y);
const caraF=(x,y)=>2.312-.20*Math.pow(Math.abs(x)/.86,2.6)-.60*Math.max(0,y-.70)**1.15-1.6*Math.max(0,.42-y)**2,frente=remate(2.02,caraF,4.2,.42,.62,40,1.7),atras=remate(-1.90,caraT,8,.0,1.05,40,2.0);
let casco=K.une([rejilla([...atras].reverse().concat(F,frente))]);
{const n=new T.Vector3(),P=casco.attributes.position;} // la orientación se corrige abajo
// Orienta las caras hacia fuera
{const P=casco.attributes.position,a=V(),b=V(),c=V(),q=V();for(let i=0;i<P.count;i+=3){a.fromBufferAttribute(P,i);b.fromBufferAttribute(P,i+1);c.fromBufferAttribute(P,i+2);const n=b.clone().sub(a).cross(c.clone().sub(a));q.copy(a).add(b).add(c).divideScalar(3).sub(V(0,a.z>1?.55:.95,Math.max(-1.5,Math.min(1.5,a.z))));if(n.dot(q)<0){P.setXYZ(i+1,c.x,c.y,c.z);P.setXYZ(i+2,b.x,b.y,b.z)}}}
const S=new Sup(K.une([casco,espejo(casco)])),EJ=[[1.40,.79],[-1.42,.79]],RA=.372;const quita=(f)=>{const[a,b]=parte(casco,f);casco=b;return a};
for(const[z]of EJ)quita((x,y,zz)=>x<.5?1:Math.hypot(zz-z,y-.335)-RA);
// ---- Paragolpes grises, en la propia chapa
const zp=(x,y,z)=>Math.max(1.78-z,y-.708);let pd=quita(zp);const zt=(x,y,z)=>Math.max(z+1.42,y-.715);let pt=quita(zt);
t.espejo('coche','plastico',infla(pd,.012),45);t.espejo('coche','negro',pd,45);t.espejo('coche','negro',pt,45);
// Detrás: banda negra al pie de las puertas y, debajo, un paragolpes con escalón
{const[bajo,alto]=parte(pt,(x,y)=>y-.50);t.espejo('coche','plastico2',infla(alto,.006),45);const B=infla(bajo,.034);t.espejo('coche','plastico2',B,45);const ST=[];for(const x of K.serie(0,.875,24)){const q=z=>[x,.50,z],zz=caraT(x,.50);ST.push([q(zz+.05),q(zz-.036)])}t.espejo('coche','plastico2',rejilla(ST),0);t.espejo('coche','plastico2',rejilla(ST.map(r=>[r[1],r[0]])),0)}
// ---- Cristales
const goma=(Q,eje)=>{const c=cinta(S,eje,Q,.026,{off:.0035,cierra:true});t.espejo('coche','negro',c,0)};
const lun=(Q,eje,f,mat='vidriocoche')=>{const g=quita(f||((x,y,z)=>eje=='x'?Math.max(signo(z,y,Q),.4-x):Math.max(signo(x,y,Q),z+1.95)));if(vacia(g))return;const h=infla(g,-.004);t.espejo('coche',mat,h,0);goma(Q,eje)};
const R=(p,r=.16)=>redondea(p,r,4);
lun(R([[.955,1.098],[.955,1.345],[1.05,1.300],[1.275,1.168]],.10),'x');                      // triángulo fijo
lun(R([[.905,1.090],[.105,1.090],[.065,1.615],[.26,1.622],[.46,1.590],[.64,1.510],[.80,1.390]],.09),'x'); // puerta delantera
lun(R([[-.085,1.168],[-.926,1.168],[-.915,1.665],[-.095,1.665]],.10),'x');                  // corredera
lun(R([[-1.100,1.168],[-1.995,1.168],[-1.945,1.655],[-1.110,1.665]],.10),'x');              // costado trasero
t.espejo('coche','negro',cinta(new Sup(K.une([rejilla([...atras].reverse().concat(F))])),'x',[[-.50,1.19],[-.50,1.65]],.022,{off:.004}),0); // hoja corrida de la ventanilla
lun(R([[.085,1.130],[.615,1.130],[.545,1.690],[.085,1.700]],.12),'-z');                     // puertas traseras
{const xe=tabla([[.5,.632],[.95,.700],[1.40,.765],[1.6,.79]]),zb=x=>1.500-.20*x*x,za=x=>.690-.15*x*x;const g=quita((x,y,z)=>Math.max(z-zb(x),za(x)-z,x-xe(z),1.10-y));const h=infla(g,-.004);t.espejo('coche','vidriocoche',h,0);
  const bo=[...K.serie(0,.755,9).map(x=>[x,zb(x)]),...K.serie(1.36,.66,6).map(z=>[xe(z),z]),...K.serie(.640,0,8).map(x=>[x,za(x)])];t.espejo('coche','negro',cinta(S,'y',bo,.034,{off:.003}),0)
  // Limpiaparabrisas y rejilla de entrada de aire
  t.espejo('coche','negro',cinta(S,'y',K.serie(0,.742,9).map(x=>[x,zb(x)+.036]),.050,{off:.003}),0);for(const[a,b]of[[[.66,1.425],[.03,1.385]],[[.02,1.505],[-.63,1.350]]]){const q=[0,.33,.66,1].map(k=>{const x=a[0]+(b[0]-a[0])*k,z=a[1]+(b[1]-a[1])*k,p=S.punto('y',x,z,.016);return[p.p.x,p.p.y,p.p.z]});t.pon('limpia','oscuro',tubo(q,.007,20,8));t.pon('limpia','oscuro',tubo(q.map(p=>[p[0],p[1]-.008,p[2]]),.005,20,6))}}
// ---- Hueco de los faros
const FA=redondea([[.412,.722],[.432,.880],[.50,.902],[.70,.898],[.785,.872],[.838,.79],[.835,.722]],.22,5);quita((x,y,z)=>Math.max(signo(x,y,FA)+.004,2.01-z));
// ---- Pilotos, recortados en la esquina
for(const[a,b,m]of[[.725,.835,'rojovidrio'],[.835,.895,'fondopiloto'],[.895,.955,'ambar'],[.955,1.065,'rojovidrio']]){const g=infla(quita((x,y,z)=>Math.max(z+2.055,.750-x,a-y,y-b)),.008);t.espejo('pilotos',m,g,40)}
// ---- Chapa
t.espejo('coche','pintura',casco,28);
// ---- Juntas
const junta=(eje,p,c=false,w=.007)=>t.espejo('coche','surco',cinta(S,eje,p,w,{off:.0012,cierra:c}),0);
junta('x',[[.985,.335],[.985,1.07],[.930,1.30],[.86,1.415],[.68,1.560],[.47,1.655],[.24,1.695],[.03,1.700],[-.010,1.665],[-.010,.335]],true);
const dcha=(m,g,p)=>t.pon('coche',m,espejo(g),p);dcha('surco',cinta(S,'x',[[-.045,1.785],[-.988,1.785],[-.988,.335],[-.045,.335]],.007,{off:.0012}),0);
for(const p of[[[0,.51],[0,1.86]],[[.755,.52],[.752,1.10],[.700,1.42],[.612,1.78],[.55,1.835],[0,1.862]]])t.espejo('coche','surco',cinta(S,'-z',p,.011,{off:.009}),0);
junta('y',[[.795,1.44],[.790,1.75],[.768,1.93],[.758,1.985]]);junta('y',[[0,2.125],[.40,2.125]]);
for(const z of[1.64])t.espejo('coche','oscuro',pieza(S,'y',circulo([.33,z],.011,14),{off:.010,canto:.012,paso:.01}),40);
// Nervios del techo
for(const x of[.11,.33])t.espejo('coche','pintura',pieza(S,'y',redondea([[x-.016,-1.82],[x+.016,-1.82],[x+.016,-.06],[x-.016,-.06]],.5,6),{off:.006,canto:.006,paso:.03,bisel:.005}),50);
dcha('oscuro',cinta(S,'x',[[-1.0,1.105],[-2.0,1.105]],.030,{off:.002}),0);
// Boca del depósito, en el lado izquierdo
t.pon('coche','surco',cinta(S,'x',redondea([[-1.13,.85],[-1.13,1.01],[-1.30,1.01],[-1.30,.85]],.25,5),.006,{off:.0012,cierra:true}),0);                 // guía de la corredera
// ---- Moldura gris y tiradores
for(const q of[[[.950,.597],[.950,.715],[.004,.715],[.004,.597]],[[-.028,.597],[-.028,.715],[-.975,.715],[-.975,.597]],[[-1.003,.597],[-1.003,.715],[-1.38,.715],[-1.31,.695],[-1.235,.645],[-1.21,.597]]])t.espejo('coche','plastico',pieza(S,'x',redondea(q,.06,2),{off:.014,canto:.02,paso:.04,bisel:.006}),40);
for(const z of[.078,-.100]){const m=z>0?(m,g,p)=>t.espejo('coche',m,g,p):dcha,f=z>0?1:-1,r=(a,b,c,d)=>redondea([[z+a,.945+c],[z+a,.945+d],[z+b,.945+d],[z+b,.945+c]],.28,5);
  m('oscuro',pieza(S,'x',r(-.056,.056,-.093,.093),{off:.008,canto:.014,paso:.02}),45);m('negro',pieza(S,'x',r(-.036,.036,-.070,.055),{off:.0095,canto:.004,paso:.02,bisel:.001}),45);m('oscuro',pieza(S,'x',r(-.016-f*.012,.016-f*.012,-.060,.045),{off:.021,canto:.02,paso:.012,bomba:.004}),45)}
t.espejo('coche','faro',pieza(S,'x',redondea([[1.125,.818],[1.065,.818],[1.065,.852],[1.125,.852]],.3,4),{off:.007,canto:.01,paso:.012}),45);
// ---- Retrovisores grises
for(const s of[1,-1]){const e=-s*.14;t.pon('coche','grismate',caja(0,0,0,.205,.265,.10,.045,6).rotateY(e).translate(s*1.030,1.215,.885),50);t.pon('coche','oscuro',caja(s*.905,1.115,.900,.13,.075,.085,.025,4),50);t.pon('coche','espejo',caja(0,0,0,.170,.228,.006,.02,3).rotateY(e).translate(s*1.022,1.215,.833))}
// ---- Frontal
K.faroHondo(t,S,FA,[[.690,.806,.082],[.502,.803,.056,'ambar']]);
const SC=new K.SupF(caraF);
t.espejo('coche','pinturanueva',pieza(SC,'z',[[0,.748],[0,.905],[.33,.905],[.385,.888],[.380,.775],[.352,.748]],{off:.020,canto:.03,paso:.03,bisel:.012,liso:.05}),40);
t.espejo('coche','oscuro',pieza(SC,'z',redondea([[.125,.868],[.135,.893],[.345,.893],[.355,.872],[.24,.862]],.2,3),{off:.0225,canto:.004,paso:.02}),30);
t.espejo('coche','oscuro',pieza(SC,'z',[[0,.710],[0,.746],[.36,.746],[.388,.735],[.388,.710]],{off:.008,canto:.01,paso:.03}),30);
{const e=[[-.082,.905],[-.062,.930],[.062,.930],[.082,.905],[.072,.80],[.035,.772],[-.035,.772],[-.072,.80]];t.pon('coche','cromo',pieza(SC,'z',redondea(e,.3,4),{off:.030,canto:.02,paso:.02,bisel:.006,hueco:[redondea(e.map(([x,y])=>[x*.80,.852+(y-.852)*.80]),.3,4)]}),45);t.pon('coche','oscuro',pieza(SC,'z',redondea(e.map(([x,y])=>[x*.82,.852+(y-.852)*.82]),.3,4),{off:.026,canto:.01,paso:.02}),45);for(let a=0;a<5;a++)for(let b=0;b<6;b++){const x=-.048+a*.022+(b%2)*.011,y=.795+b*.020;if(Math.abs(x)<.056)t.pon('coche','surco',cinta(SC,'z',circulo([x,y],.0085,6),.0025,{off:.0268,cierra:true}),0)}
  t.pon('coche','cromo',pieza(SC,'z',redondea([[-.006,.795],[.010,.800],[.012,.835],[.030,.852],[.012,.860],[.014,.890],[-.004,.908],[-.018,.895],[-.008,.875],[-.030,.866],[-.009,.848],[-.022,.806]],.3,3),{off:.033,canto:.006,paso:.008,bisel:.002}),45)}
const SB=new Sup(K.une([infla(pd,.012),espejo(infla(pd,.012))]));
for(const[a,b,w]of[[.445,.405,.50],[.385,.345,.56]])t.espejo('coche','negro',pieza(SB,'z',redondea([[0,a],[0,b],[w-.05,b],[w,a-.008],[w,a]],.12,2),{off:.006,canto:.006,paso:.03,bisel:0}),30);
t.espejo('coche','negro',pieza(SB,'z',circulo([.70,.415],.062,30).map(([x,y])=>[.70+(x-.70)*1.2,y]),{off:.005,canto:.006,paso:.02,bisel:0}),30);for(const y of[.395,.415,.435])t.espejo('coche','plastico',cinta(SB,'z',[[.64,y],[.76,y]],.007,{off:.010}),0);
t.espejo('coche','surco',cinta(SB,'z',[[0,.588],[.84,.588]],.006,{off:.001}),0);K.placaM(t,SB,0,.522,'z');
// ---- Trasera
// Matrícula en su rebaje, con dos luces encima
t.pon('coche','surco',cinta(S,'-z',redondea([[.065,.790],[.065,1.020],[.660,1.020],[.660,.790]],.16,5),.008,{off:.001,cierra:true}),0);K.placaM(t,S,.362,.893,'-z');for(const x of[.25,.48])t.pon('coche','oscuro',caja(x,.972,S.toca('-z',x,.972).p.z-.010,.10,.024,.034,.008,3));
t.pon('coche','oscuro',caja(.362,.826,S.toca('-z',.362,.826).p.z-.012,.52,.022,.008,.002));
K.rotulo(t,S,'-z','PEUGEOT',.45,.745,.40,.060,.013);
// Tirador, tercera luz y bisagras del color del coche
t.pon('coche','oscuro',pieza(S,'-z',redondea([[-.045,.81],[-.045,1.0],[-.150,1.0],[-.150,.81]],.12,4),{off:.010,canto:.014,paso:.02}),40);t.pon('coche','surco',cinta(S,'-z',[[-.075,.96],[-.125,.96]],.022,{off:.013}),0);t.pon('coche','oscuro',cinta(S,'-z',[[-.10,.96],[-.10,.85]],.022,{off:.016}),0);
t.pon('pilotos','rojovidrio',pieza(S,'-z',redondea([[.100,1.755],[.100,1.812],[.265,1.812],[.265,1.755]],.45,6),{off:.030,canto:.03,paso:.015,bomba:.004}),50);
for(const[x,y]of[[.755,.775],[.728,1.225]])t.espejo('coche','pintura',caja(x,y,caraT(x,y)-.010,.13,.055,.040,.014,3),40);
// Bola de remolque
t.pon('coche','negro',cil([0,.30,-1.95],[0,.285,-2.31],.024,.022,14));t.pon('coche','negro',tubo([[0,.285,-2.29],[0,.285,-2.36],[0,.33,-2.40],[0,.38,-2.40]],.020,20,12));t.pon('coche','negro',new T.SphereGeometry(.034,20,14).translate(0,.405,-2.40),60);t.pon('coche','blanco',caja(-.035,.29,-2.30,.006,.05,.04,.001));
K.baca(t,S,{x:.60,z0:-1.86,z1:.02,alto:.05,barras:7,rail:.075});
// Antena, bajos, ruedas e interior
{const p=S.punto('y',.0,.60,0).p;t.pon('coche','negro',cil([0,p.y,p.z],[0,p.y+.30,p.z-.34],.004,.0025,8));t.pon('coche','negro',cil([0,p.y-.005,p.z+.006],[0,p.y+.025,p.z-.02],.014,.010,14))}
t.pon('bajos','negro',caja(0,.30,0,1.40,.10,4.0,.02));for(const s of[1,-1])t.pon('bajos','negro',caja(s*.80,.30,-.01,.14,.10,2.0,.02));
K.ruedas(t,EJ,{R:.324,ancho:.205,rl:.196,tapa:7,hueco:[.028,.036],radio:.64,paso:.385,xi:.90});
t.pon('coche','interior',caja(0,.50,-.55,1.62,.05,3.0,.01));t.pon('coche','salpicadero',caja(0,.97,1.17,1.60,.28,.62,.10,5),50);t.pon('coche','salpicadero',caja(0,1.10,1.20,1.48,.05,.46,.02,3),50);K.volante(t,.42,1.10,.76,.20);
t.espejo('coche','interior',infla(parte(parte(K.une([rejilla(F)]),(x,y,z)=>Math.max(y-1.15,z-1.0,-2.0-z))[0],(x,y,z)=>.55-x)[0],.05),0);
for(let i=0;i<16;i++){const a=i*2.4,r=.05+.012*(i%5);t.pon('carga','verde',new T.SphereGeometry(.035,8,5).scale(1.4,.25,.7).rotateZ(.5*Math.sin(i*3)).rotateY(a).translate(-.12+Math.cos(a)*r*1.5,1.145+.012*(i%4),1.20+Math.sin(a)*r),40)}t.pon('carga','maderaclara',cil([-.34,1.15,1.10],[-.62,1.15,1.16],.045,.045,20));
K.asiento(t,.42,.74,.36);K.asiento(t,-.30,.74,.36,{w:.80});carga(t);
t.pon('coche','oscuro',caja(0,1.56,.70,.24,.06,.03,.02,3));
t.sombrea({alcance:.45,rayos:26,sin:K.SIN});K.aclara(t);K.gasta(t);await t.escribe(process.argv[2]||new URL('../modelos/expert.glb',import.meta.url).pathname);
