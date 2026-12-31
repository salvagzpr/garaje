// Volkswagen Caddy (tipo 2K, frontal de 2010 a 2015), gris. Modelo propio: proporciones de memoria de su ficha (4,41 x 1,79 x 1,82 m; batalla 2,68 m), a revisar con fotos.
// Uso: node fuente/caddy.mjs destino.glb
import {T,V,Taller,caja,cil,tubo,redondea,circulo} from './util.mjs';import * as K from './kit.mjs';
const t=new Taller(),{parte,signo,Sup,pieza,cinta,rejilla,tabla,infla,espejo,vacia}=K;
const ZC=1.40,ZH=.36;
const hood=tabla([[1.40,1.085],[1.6,1.045],[1.85,.975],[2.02,.915],[2.2,.86]]),para=tabla([[.36,1.715],[.62,1.590],[1.0,1.365],[1.40,1.092]]),roof=tabla([[-2.1,1.745],[-1.8,1.785],[-1.2,1.815],[-.5,1.812],[0,1.785],[.22,1.752],[.36,1.715]]);
const top=z=>z>ZC?hood(z):z>ZH?para(z):roof(z);
const kx=tabla([[.20,.935],[.34,.970],[.6,.997],[.80,1],[1.0,.985],[1.12,.955],[1.4,.885],[1.6,.830],[1.75,.80]]),W=tabla([[-2.1,.862],[-1.6,.888],[-.6,.897],[.6,.897],[1.2,.893],[1.6,.880],[1.9,.850],[2.1,.80]]);
const cor=tabla([[-2.1,.040],[0,.045],[.36,.045],[1.0,.075],[1.40,.060],[1.7,.045],[2.1,.035]]),rad=tabla([[-2.1,.10],[0,.095],[.36,.075],[.9,.05],[1.40,.05],[1.6,.075],[2.1,.08]]);
const Y0=.215,NB=10,NS=34,NC=8,NT=18;
function secc(z){const H=top(z),c=cor(z),r=rad(z),ye=H-c-r*.9,p=[];for(let i=0;i<NB;i++)p.push([W(z)*kx(Y0)*i/NB,Y0]);for(let i=0;i<=NS;i++){const y=Y0+(ye-Y0)*i/NS;p.push([W(z)*kx(y),y])}const[xe]=p[NB+NS],xb=xe-r,yb=H-c;for(let i=1;i<=NC;i++){const a=i/NC*Math.PI/2;p.push([xb+r*Math.cos(a),ye+(yb-ye)*Math.sin(a)])}for(let i=1;i<=NT;i++){const x=xb*(1-i/NT);p.push([x,yb+c*(1-(x/xb)**2)])}return p}
const Z=[];for(let z=-1.97;z<2.0;z+=.022)Z.push(z);for(const q of[ZC,ZH]){const i=Z.reduce((b,z,j)=>Math.abs(z-q)<Math.abs(Z[b]-q)?j:b,0);Z[i]=q}Z.push(2.02);
const F=Z.map(z=>secc(z).map(([x,y])=>[x,y,z]));
function remate(z0,cara,n,pend,cy){const s=secc(z0),o=[];for(let i=1;i<=26;i++){const q=1-Math.pow(i/26,1.55),k=Math.pow(1-Math.pow(q,n),1/n);o.push(s.map(([x,y],j)=>{const ar=Math.max(0,Math.min(1,(j-NB-NS)/NC)),xx=x*q;let yy=cy+(y-cy)*q;const z=z0+(cara(xx,yy)-z0)*k;yy-=pend*Math.abs(z-z0)*ar*q;return[xx,yy,z]}))}return o}
const frente=remate(2.02,(x,y)=>2.290-.22*Math.pow(Math.abs(x)/.86,2.8)-.42*Math.max(0,y-.66)**1.2-1.5*Math.max(0,.40-y)**2,4.0,.36,.60),atras=remate(-1.97,(x,y)=>-2.115+.035*Math.pow(Math.abs(x)/.86,4)+.10*Math.max(0,y-1.0),7,.05,1.0);
let casco=K.une([rejilla([...atras].reverse().concat(F,frente))]);
{const P=casco.attributes.position,a=V(),b=V(),c=V(),q=V();for(let i=0;i<P.count;i+=3){a.fromBufferAttribute(P,i);b.fromBufferAttribute(P,i+1);c.fromBufferAttribute(P,i+2);const n=b.clone().sub(a).cross(c.clone().sub(a));q.copy(a).add(b).add(c).divideScalar(3).sub(V(0,.90,Math.max(-1.4,Math.min(1.5,a.z))));if(n.dot(q)<0){P.setXYZ(i+1,c.x,c.y,c.z);P.setXYZ(i+2,b.x,b.y,b.z)}}}
const S=new Sup(K.une([casco,espejo(casco)])),EJ=[[1.42,.770],[-1.262,.770]],RA=.362;const quita=f=>{const[a,b]=parte(casco,f);casco=b;return a};
for(const[z]of EJ)quita((x,y,zz)=>x<.5?1:Math.hypot(zz-z,y-.325)-RA);
// Bajos de los paragolpes en negro; el resto va en color de carrocería
let pd=quita((x,y,z)=>Math.max(2.0-z,y-.335)),pt=quita((x,y,z)=>Math.max(z+1.75,y-.40));for(const g of[pd,pt])t.espejo('coche','plastico',infla(g,.006),45);
const goma=(Q,eje)=>t.espejo('coche','negro',cinta(S,eje,Q,.024,{off:.0035,cierra:true}),0);
const lun=(Q,eje,f)=>{const g=quita(f||((x,y,z)=>eje=='x'?Math.max(signo(z,y,Q),.4-x):Math.max(signo(x,y,Q),z+1.8)));if(vacia(g))return;t.espejo('coche','vidriocoche',infla(g,-.004),0);goma(Q,eje)};const R=(p,r=.14)=>redondea(p,r,4);
lun(R([[1.12,1.085],[.86,1.085],[.86,1.330]],.10),'x');
lun(R([[.80,1.070],[.03,1.070],[.03,1.585],[.34,1.585],[.80,1.345]],.10),'x');
lun(R([[-.10,1.070],[-.86,1.070],[-.86,1.585],[-.10,1.585]],.12),'x');
lun(R([[-1.02,1.070],[-1.80,1.085],[-1.76,1.560],[-1.02,1.585]],.13),'x');
lun(R([[-.62,1.10],[.62,1.10],[.56,1.575],[-.56,1.575]],.13),'-z');
{const xe=tabla([[.36,.655],[.8,.735],[1.40,.780]]);const g=quita((x,y,z)=>Math.max(z-1.375,.385-z,x-xe(z),1.05-y));t.espejo('coche','vidriocoche',infla(g,-.004),0);
 t.espejo('coche','negro',cinta(S,'y',[[0,1.375],[.4,1.375],[xe(1.375),1.36],[xe(1),1.0],[xe(.6),.6],[xe(.39),.39],[.4,.385],[0,.385]],.032,{off:.003}),0);t.espejo('coche','negro',cinta(S,'y',[[0,1.42],[.45,1.42],[.76,1.39]],.05,{off:.003}),0);
 for(const[a,b]of[[[.64,1.395],[.05,1.27]],[[-.03,1.395],[-.60,1.30]]]){const q=[0,.33,.66,1].map(k=>{const p=S.punto('y',a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,.016);return[p.p.x,p.p.y,p.p.z]});t.pon('limpia','oscuro',tubo(q,.007,20,8))}}
// Faros alargados, hacia la aleta
const FA=redondea([[.375,.735],[.375,.840],[.52,.872],[.72,.895],[.815,.880],[.835,.775],[.77,.705],[.55,.700]],.25,5);quita((x,y,z)=>Math.max(signo(x,y,FA)+.004,1.70-z));
for(const[a,b,m]of[[.80,.93,'rojovidrio'],[.93,1.00,'fondopiloto'],[1.00,1.06,'ambar'],[1.06,1.27,'rojovidrio']])t.espejo('pilotos',m,infla(quita((x,y,z)=>Math.max(z+1.99,.735-x,a-y,y-b)),.008),40);
t.espejo('coche','pintura',casco,28);
const junta=(eje,p,c=false,w=.007)=>t.espejo('coche','surco',cinta(S,eje,p,w,{off:.0012,cierra:c}),0);
junta('x',[[1.045,.62],[1.04,1.0],[1.0,1.10],[.44,1.60],[.30,1.635],[0,1.64],[-.035,1.60],[-.04,.36],[.96,.36],[1.03,.48],[1.045,.62]]);junta('x',[[-.05,1.67],[-.94,1.68],[-.94,1.05],[-.93,.80],[-.88,.40],[-.05,.36]]);
junta('-z',[[0,.50],[.74,.50],[.735,1.28],[.66,1.60],[0,1.68]]);junta('y',[[.79,1.40],[.74,1.75],[.62,2.02],[.36,2.10]]);junta('y',[[0,2.10],[.36,2.10]]);
t.espejo('coche','oscuro',cinta(S,'x',[[-.96,.985],[-1.88,.985]],.020,{off:.002}),0);
for(const q of[[[1.0,.55],[.99,.61],[-.03,.61],[-.03,.55]],[[-.055,.55],[-.055,.61],[-.89,.61],[-.89,.55]]])t.espejo('coche','plastico',pieza(S,'x',redondea(q,.06,2),{off:.010,canto:.014,paso:.04,bisel:.004}),40);
for(const z of[.07,-.15])t.espejo('coche','pintura',pieza(S,'x',redondea([[z-.085,.905],[z-.085,.940],[z+.085,.940],[z+.085,.905]],.4,4),{off:.018,canto:.02,paso:.02,bomba:.006}),45);
for(const s of[1,-1]){t.pon('coche','pintura',caja(0,0,0,.20,.165,.11,.045,5).rotateY(-s*.12).translate(s*1.0,1.155,.90),50);t.pon('coche','oscuro',caja(s*.90,1.085,.90,.12,.05,.07,.02,3),50);t.pon('coche','espejo',caja(0,0,0,.165,.13,.006,.02,3).rotateY(-s*.12).translate(s*.995,1.155,.842))}
// Frontal: parrilla estrecha de dos lamas y gran toma inferior
K.faro(t,S,FA,[[.70,.795,.066],[.52,.785,.050]]);
t.espejo('coche','negro',pieza(S,'z',redondea([[0,.735],[0,.835],[.365,.835],[.365,.735]],.08,2),{off:.006,canto:.01,paso:.03}),30);for(const y of[.765,.808])t.espejo('coche','cromo',cinta(S,'z',[[.085,y],[.36,y]],.010,{off:.012}),0);
t.pon('coche','cromo',pieza(S,'z',circulo([0,.785],.068,36),{off:.020,canto:.02,paso:.02,bomba:.006,hueco:[circulo([0,.785],.055,32)]}),45);t.pon('coche','grismate',pieza(S,'z',circulo([0,.785],.056,32),{off:.014,canto:.004,paso:.02}),45);
t.espejo('coche','negro',pieza(S,'z',redondea([[0,.365],[0,.470],[.42,.470],[.47,.365]],.10,3),{off:.005,canto:.008,paso:.03}),30);for(const y of[.390,.418,.446])t.espejo('coche','plastico',cinta(S,'z',[[.01,y],[.43,y]],.007,{off:.012}),0);
t.espejo('coche','negro',pieza(S,'z',redondea([[.52,.365],[.50,.465],[.74,.480],[.74,.375]],.2,3),{off:.005,canto:.008,paso:.03}),30);t.espejo('coche','cromo',pieza(S,'z',circulo([.63,.42],.036,24),{off:.009,canto:.01,paso:.015,bomba:.004}),30);
K.placaM(t,S,0,.560,'z');K.placaM(t,S,0,.83,'-z');t.pon('coche','pintura',pieza(S,'-z',redondea([[-.34,.905],[.34,.905],[.34,.945],[-.34,.945]],.3,3),{off:.016,canto:.02,paso:.03}),40);
t.pon('coche','cromo',pieza(S,'-z',circulo([0,1.0],.055,30),{off:.012,canto:.014,paso:.02,bomba:.005}),45);
// Barras de techo, antena, bajos, ruedas e interior
for(const s of[1,-1]){const q=[-1.55,-1.2,-.5,.1].map((z,i)=>{const p=S.punto('y',.60,z,0).p;return[s*.60,p.y+(i%3?.055:.012),z]});t.pon('coche','oscuro',tubo(q,.013,24,8),50)}
{const p=S.punto('y',0,-1.7,0).p;t.pon('coche','negro',cil([0,p.y,p.z],[0,p.y+.20,p.z-.14],.006,.003,8))}
t.pon('bajos','negro',caja(0,.29,0,1.36,.10,3.8,.02));for(const s of[1,-1])t.pon('bajos','negro',caja(s*.78,.29,.08,.12,.10,1.9,.02));
K.ruedas(t,EJ,{R:.317,ancho:.200,rl:.196,tapa:9,hueco:[.022,.042],paso:.375,xi:.875});
t.pon('coche','interior',caja(0,.48,-.5,1.55,.05,2.9,.01));t.pon('coche','salpicadero',caja(0,.92,1.18,1.52,.26,.48,.10,5),50);K.volante(t,.38,1.02,.82,.19);
t.espejo('coche','interior',infla(parte(parte(K.une([rejilla(F)]),(x,y,z)=>Math.max(y-1.05,z-1.1,-1.9-z))[0],(x,y,z)=>.55-x)[0],.05),0);
for(const x of[.38,-.38])K.asiento(t,x,.66,.42);for(const x of[-.46,0,.46])K.asiento(t,x,.66,-.45,{w:.44});t.pon('coche','oscuro',caja(0,1.60,.50,.24,.06,.03,.02,3));
t.sombrea({alcance:.45,rayos:26,sin:K.SIN});K.aclara(t);await t.escribe(process.argv[2]||'modelos/caddy.glb');
