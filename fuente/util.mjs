// Taller de modelado: funciones comunes para construir los modelos y escribirlos en GLB.
import * as T from 'three';import Delaunator from 'delaunator';
import {mergeGeometries,mergeVertices,toCreasedNormals} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {MeshBVH} from 'three-mesh-bvh';
import {Document,NodeIO} from '@gltf-transform/core';import {EXTMeshoptCompression,KHRMeshQuantization} from '@gltf-transform/extensions';
import * as F from '@gltf-transform/functions';import {MeshoptEncoder} from 'meshoptimizer';
export {T};export const V=(x,y,z)=>new T.Vector3(x,y,z);
export class Taller{
  constructor(){this.p={}}
  /** Añade una geometría a un nodo (pieza con nombre) y material. pliegue: ángulo a partir del cual la arista es viva. */
  pon(nodo,mat,g,pliegue=38){g=g.index?g.toNonIndexed():g.clone();for(const k of Object.keys(g.attributes))if(k!='position'&&!(k=='uv'&&/^(matricula|txt_)/.test(mat)))g.deleteAttribute(k);g=pliegue?toCreasedNormals(g,pliegue*Math.PI/180):(()=>{const m=mergeVertices(g,1e-5);m.computeVertexNormals();return m.toNonIndexed()})();(this.p[nodo+'|'+mat]??=[]).push(g);return g}
  par(nodo,mat,f,pliegue){for(const s of[1,-1])this.pon(nodo,mat,f(s),pliegue)}
  espejo(nodo,mat,g,pliegue){this.pon(nodo,mat,g,pliegue);this.pon(nodo,mat,espejo(g),pliegue)}
  /** Oclusión ambiental por rayos, guardada como color de vértice. */
  sombrea({rayos=36,alcance=.35,suelo=true,sin=/vidrio|faro/,extra=[]}={}){
    const oc=Object.entries(this.p).filter(([k])=>!sin.test(k)).flatMap(([,l])=>l.map(g=>{const n=new T.BufferGeometry();n.setAttribute('position',g.attributes.position);return n}));
    const b=new MeshBVH(mergeGeometries([...oc,...extra])),ray=new T.Ray(),n=V(),o=V(),t=V(),bt=V(),d=V();
    const dirs=Array.from({length:rayos},(_,i)=>{const u=(i+.5)/rayos,f=i*2.399963,r=Math.sqrt(u);return[r*Math.cos(f),r*Math.sin(f),Math.sqrt(1-u)]});
    for(const k in this.p){const m=mergeGeometries(this.p[k]);const w=mergeVertices(m,1e-5),P=w.attributes.position,N=w.attributes.normal,c=new Uint8Array(P.count*4);
      for(let i=0;i<P.count;i++){n.fromBufferAttribute(N,i).normalize();o.fromBufferAttribute(P,i).addScaledVector(n,.0015);t.set(Math.abs(n.x)>.8?0:1,Math.abs(n.x)>.8?1:0,0).cross(n).normalize();bt.crossVectors(n,t);let s=0;
        if(!sin.test(k))for(const[a,e,z]of dirs){d.copy(t).multiplyScalar(a).addScaledVector(bt,e).addScaledVector(n,z).normalize();ray.origin.copy(o);ray.direction.copy(d);const h=b.raycastFirst(ray,T.DoubleSide,0,alcance);let q=h?h.distance:alcance;if(suelo&&d.y<0)q=Math.min(q,Math.max(0,-o.y/d.y));s+=Math.min(1,q/alcance)}else s=rayos;
        const a=Math.round(255*Math.min(1,.06+Math.pow(s/rayos,.8)*1.02));c[i*4]=c[i*4+1]=c[i*4+2]=a;c[i*4+3]=255}
      w.setAttribute('color',new T.BufferAttribute(c,4,true));this.p[k]=[w]}return this}
  async escribe(ruta){await MeshoptEncoder.ready;const d=new Document(),bf=d.createBuffer(),sc=d.createScene(),mats={},nod={};let tri=0;
    for(const k in this.p){let g=this.p[k].length>1?mergeGeometries(this.p[k]):this.p[k][0];if(!g.index)g=mergeVertices(g,1e-5);const[n,m]=k.split('|');mats[m]??=d.createMaterial(m);tri+=g.index.count/3;
      const a=(x,t,arr)=>d.createAccessor().setType(t).setArray(arr).setBuffer(bf).setNormalized(!!x.normalized),pr=d.createPrimitive().setMaterial(mats[m]).setIndices(d.createAccessor().setType('SCALAR').setArray(new Uint32Array(g.index.array)).setBuffer(bf));
      pr.setAttribute('POSITION',a({}, 'VEC3',new Float32Array(g.attributes.position.array)));pr.setAttribute('NORMAL',a({}, 'VEC3',new Float32Array(g.attributes.normal.array)));if(g.attributes.uv)pr.setAttribute('TEXCOORD_0',a({}, 'VEC2',new Float32Array(g.attributes.uv.array)));if(g.attributes.color)pr.setAttribute('COLOR_0',a({normalized:true},'VEC4',g.attributes.color.array));
      const me=nod[n]??=(()=>{const x=d.createMesh(n);sc.addChild(d.createNode(n).setMesh(x));return x})();me.addPrimitive(pr)}
    await d.transform(F.reorder({encoder:MeshoptEncoder}),F.quantize({quantizePosition:14,quantizeNormal:10,quantizeTexcoord:12}));
    d.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({method:EXTMeshoptCompression.EncoderMethod.FILTER});
    await new NodeIO().registerExtensions([EXTMeshoptCompression,KHRMeshQuantization]).registerDependencies({'meshopt.encoder':MeshoptEncoder}).write(ruta,d);console.log(ruta,tri|0,'triángulos')}
}
export const espejo=g=>{g=(g.index?g.toNonIndexed():g.clone());const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setX(i,-p.getX(i));for(let i=0;i<p.count;i+=3){const a=[p.getX(i),p.getY(i),p.getZ(i)];p.setXYZ(i,p.getX(i+1),p.getY(i+1),p.getZ(i+1));p.setXYZ(i+1,...a)}for(const k of Object.keys(g.attributes))if(k!='position')g.deleteAttribute(k);return g};
export const caja=(x,y,z,w,h,d,r=.006,s=2)=>new RoundedBoxGeometry(w,h,d,s,Math.min(r,w/2.01,h/2.01,d/2.01)).translate(x,y,z);
export function cil(a,b,r,r2=r,s=20,tapa=true){a=V(...a);b=V(...b);const l=a.distanceTo(b),g=new T.CylinderGeometry(r2,r,l,s,1,!tapa);g.translate(0,l/2,0);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize()));return g.translate(a.x,a.y,a.z)}
export const tubo=(pts,r,n=0,s=10,ten=.5)=>new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>V(...p)),false,'centripetal',ten),n||pts.length*8,r,s,false);
export function muelle(a,b,R,r,v){a=V(...a);b=V(...b);const d=b.clone().sub(a),q=new T.Quaternion().setFromUnitVectors(V(0,1,0),d.clone().normalize()),l=d.length(),n=v*14,p=[];for(let i=0;i<=n;i++){const t=i/n;p.push(V(R*Math.cos(t*v*6.2832),t*l,R*Math.sin(t*v*6.2832)).applyQuaternion(q).add(a))}return new T.TubeGeometry(new T.CatmullRomCurve3(p),n,r,7)}
/** Sólido de revolución alrededor del eje X, centrado en c. perfil: [radio, x]. */
export const torno=(perfil,c,s=48)=>new T.LatheGeometry(perfil.map(p=>new T.Vector2(p[0],p[1])),s).rotateZ(-Math.PI/2).translate(...c);
/** Perfil plano (z,y) extruido en x entre x0 y x1, con bisel. */
export function losa(pts,x0,x1,bis=.006,agujeros=[],curvas=6){const s=new T.Shape(pts.map(p=>new T.Vector2(-p[0],p[1])));for(const h of agujeros)s.holes.push(new T.Path(h.map(p=>new T.Vector2(-p[0],p[1]))));const e=Math.abs(x1-x0),g=new T.ExtrudeGeometry(s,{depth:Math.max(.0005,e-2*bis),bevelEnabled:bis>0,bevelSize:bis,bevelThickness:bis,bevelOffset:-bis,bevelSegments:3,curveSegments:curvas});return g.translate(0,0,bis).rotateY(Math.PI/2).translate(Math.min(x0,x1),0,0)}
export const redondea=(p,r=.4,n=5)=>p.flatMap((b,i)=>{const a=p[(i+p.length-1)%p.length],c=p[(i+1)%p.length],k=(u,t)=>[b[0]+(u[0]-b[0])*t,b[1]+(u[1]-b[1])*t],s=k(a,r),e=k(c,r);return Array.from({length:n+1},(_,j)=>{const t=j/n;return[(1-t)**2*s[0]+2*t*(1-t)*b[0]+t*t*e[0],(1-t)**2*s[1]+2*t*(1-t)*b[1]+t*t*e[1]]})});
export const circulo=(c,r,n=40,f=0)=>Array.from({length:n},(_,i)=>[c[0]+r*Math.cos(f+i/n*6.28318),c[1]+r*Math.sin(f+i/n*6.28318)]);
/** Superficie por secciones: cada estación da [z, y arriba, y abajo, semiancho, exponente]. */
export function sec(est,{n=36,pasos=8,nx=2.6}={}){const k=est[0].length,cs=[];for(let j=0;j<k;j++)cs.push(est.map(e=>e[j]));const cr=(a,i,t)=>{const p=q=>a[Math.max(0,Math.min(a.length-1,q))],p0=p(i-1),p1=p(i),p2=p(i+1),p3=p(i+2);return .5*(2*p1+(p2-p0)*t+(2*p0-5*p1+4*p2-p3)*t*t+(3*p1-p0-3*p2+p3)*t**3)};
  const P=[],I=[],N=(est.length-1)*pasos;for(let i=0;i<=N;i++){const s=Math.min(est.length-2,Math.floor(i/pasos)),t=i/pasos-s,[z,a,b,w,e=nx]=cs.map(c=>cr(c,s,t)),m=(a+b)/2,h=Math.max(.0005,(a-b)/2),W=Math.max(.0005,w);for(let j=0;j<n;j++){const f=j/n*6.28318,c=Math.cos(f),q=Math.sin(f);P.push(W*Math.sign(c)*Math.abs(c)**(2/e),m+h*Math.sign(q)*Math.abs(q)**(2/e),z)}}
  for(let i=0;i<N;i++)for(let j=0;j<n;j++){const a=i*n+j,b=i*n+(j+1)%n;I.push(a,b,a+n,b,b+n,a+n)}
  for(const[i,s]of[[0,1],[N,0]]){const c=P.length/3;let x=0,y=0,z=0;for(let j=0;j<n;j++){x+=P[(i*n+j)*3]/n;y+=P[(i*n+j)*3+1]/n;z+=P[(i*n+j)*3+2]/n}P.push(x,y,z);for(let j=0;j<n;j++){const a=i*n+j,b=i*n+(j+1)%n;s?I.push(c,b,a):I.push(c,a,b)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);return g.toNonIndexed()}
/** Lámina: rejilla de puntos f(u,v) con grosor. */
export function lamina(f,nu=20,nv=12,g=.003){const P=[],I=[],q=(u,v)=>f(u,v),N=(nu+1)*(nv+1);const pu=[];for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++)pu.push(V(...q(i/nu,j/nv)));const id=(i,j)=>i*(nv+1)+j,nor=[];for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const a=pu[id(Math.min(nu,i+1),j)].clone().sub(pu[id(Math.max(0,i-1),j)]),b=pu[id(i,Math.min(nv,j+1))].clone().sub(pu[id(i,Math.max(0,j-1))]);nor.push(a.cross(b).normalize())}
  pu.forEach(p=>P.push(p.x,p.y,p.z));pu.forEach((p,i)=>{const o=p.clone().addScaledVector(nor[i],-g);P.push(o.x,o.y,o.z)});for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=id(i,j),b=id(i+1,j),c=id(i+1,j+1),d=id(i,j+1);I.push(a,b,c,a,c,d,N+a,N+c,N+b,N+a,N+d,N+c)}
  const bo=[];for(let i=0;i<nu;i++)bo.push([id(i,0),id(i+1,0)]);for(let j=0;j<nv;j++)bo.push([id(nu,j),id(nu,j+1)]);for(let i=nu;i>0;i--)bo.push([id(i,nv),id(i-1,nv)]);for(let j=nv;j>0;j--)bo.push([id(0,j),id(0,j-1)]);for(const[a,b]of bo)I.push(a,N+a,b,b,N+a,N+b);const r=new T.BufferGeometry();r.setAttribute('position',new T.Float32BufferAttribute(P,3));r.setIndex(I);return r.toNonIndexed()}
/**
 * Panel de carrocería calcado de la vista lateral.
 * borde: [px, py, semiancho mm]; ctl: puntos interiores; crestas: {p:[[px,py]...], h, s} arista viva de altura h mm y caída s px.
 * La anchura se interpola con una lámina elástica (thin plate) y el canto se dobla hacia dentro para dejar junta entre paneles.
 */
export function panel(M,borde,ctl=[],{crestas=[],paso=7,canto=14,junta=1.1,lado=1,suave=0}={}){
  const C=[...borde,...ctl],n=C.length,A=[],B=[],phi=r2=>r2<1e-9?0:.5*r2*Math.log(r2)*1e-3;
  for(let i=0;i<n+3;i++){A.push(new Float64Array(n+3));B.push(i<n?C[i][2]:0)}
  for(let i=0;i<n;i++){for(let j=0;j<n;j++)A[i][j]=phi(((C[i][0]-C[j][0])**2+(C[i][1]-C[j][1])**2)/1e4)+(i==j?suave+1e-7:0);const q=[1,C[i][0]/100,C[i][1]/100];for(let j=0;j<3;j++)A[i][n+j]=A[n+j][i]=q[j]}
  for(let i=0;i<n+3;i++){let p=i;for(let r=i+1;r<n+3;r++)if(Math.abs(A[r][i])>Math.abs(A[p][i]))p=r;[A[i],A[p]]=[A[p],A[i]];[B[i],B[p]]=[B[p],B[i]];for(let r=i+1;r<n+3;r++){const f=A[r][i]/A[i][i];if(f){for(let c=i;c<n+3;c++)A[r][c]-=f*A[i][c];B[r]-=f*B[i]}}}
  for(let i=n+2;i>=0;i--){for(let c=i+1;c<n+3;c++)B[i]-=A[i][c]*B[c];B[i]/=A[i][i]}
  const seg=(x,y,p)=>{let m=1e9;for(let i=0;i<p.length-1;i++){const[ax,ay]=p[i],[bx,by]=p[i+1],dx=bx-ax,dy=by-ay,t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy)));m=Math.min(m,Math.hypot(x-ax-t*dx,y-ay-t*dy))}return m};
  const W=(x,y)=>{let s=B[n]+B[n+1]*x/100+B[n+2]*y/100;for(let i=0;i<n;i++)s+=B[i]*phi(((x-C[i][0])**2+(y-C[i][1])**2)/1e4);for(const c of crestas)s+=c.h*Math.exp(-seg(x,y,c.p)/c.s);return Math.max(0,s)};
  let area=0;borde.forEach((a,i)=>{const b=borde[(i+1)%borde.length];area+=a[0]*b[1]-b[0]*a[1]});const sg=Math.sign(area);
  // Contorno muestreado y contorno interior desplazado
  const L=[];borde.forEach((a,i)=>{const b=borde[(i+1)%borde.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),k=Math.max(1,Math.round(l/paso));for(let j=0;j<k;j++)L.push([a[0]+(b[0]-a[0])*j/k,a[1]+(b[1]-a[1])*j/k,a[2]+(b[2]-a[2])*j/k])});
  const m=L.length,des=d=>L.map((p,i)=>{const a=L[(i+m-1)%m],b=L[(i+1)%m],n1=[-(p[1]-a[1]),p[0]-a[0]],n2=[-(b[1]-p[1]),b[0]-p[0]],l1=Math.hypot(...n1)||1,l2=Math.hypot(...n2)||1;let x=n1[0]/l1+n2[0]/l2,y=n1[1]/l1+n2[1]/l2;const q=Math.hypot(x,y)||1;x/=q;y/=q;const co=Math.max(.45,x*n1[0]/l1+y*n1[1]/l1);return[p[0]+sg*x*d/co,p[1]+sg*y*d/co]});
  const r1=des(junta),r0=des(junta+1.7),dentro=(x,y,Q)=>{let c=false;for(let i=0,j=Q.length-1;i<Q.length;j=i++)if((Q[i][1]>y)!=(Q[j][1]>y)&&x<(Q[j][0]-Q[i][0])*(y-Q[i][1])/(Q[j][1]-Q[i][1])+Q[i][0])c=!c;return c};
  const pts=[...r0];const xs=L.map(p=>p[0]),ys=L.map(p=>p[1]);for(let y=Math.min(...ys),f=0;y<Math.max(...ys);y+=paso*.866,f++)for(let x=Math.min(...xs)+(f%2)*paso/2;x<Math.max(...xs);x+=paso)if(dentro(x,y,r0)&&seg(x,y,[...r0,r0[0]])>paso*.5)pts.push([x,y]);
  for(const c of crestas)for(let i=0;i<c.p.length-1;i++){const[a,b]=[c.p[i],c.p[i+1]],k=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/paso);for(let j=0;j<=k;j++){const x=a[0]+(b[0]-a[0])*j/k,y=a[1]+(b[1]-a[1])*j/k;if(dentro(x,y,r0)&&seg(x,y,[...r0,r0[0]])>2)pts.push([x,y])}}
  const D=Delaunator.from(pts).triangles,S=[],E=(p,w)=>{const q=M(p[0],p[1]);return[lado*w/1000,q[1],q[0]]},w0=pts.map(p=>W(p[0],p[1]));
  const tri=(a,b,c)=>lado>0?S.push(...a,...b,...c):S.push(...a,...c,...b);
  for(let i=0;i<D.length;i+=3){const[a,b,c]=[D[i],D[i+1],D[i+2]],x=(pts[a][0]+pts[b][0]+pts[c][0])/3,y=(pts[a][1]+pts[b][1]+pts[c][1])/3;if(!dentro(x,y,r0))continue;const cr=(pts[b][0]-pts[a][0])*(pts[c][1]-pts[a][1])-(pts[b][1]-pts[a][1])*(pts[c][0]-pts[a][0]);const p=[a,b,c].map(k=>E(pts[k],w0[k]));cr>0?tri(p[0],p[1],p[2]):tri(p[0],p[2],p[1])}
  const wb=r1.map(p=>W(p[0],p[1])),an=[r0.map((p,i)=>E(p,w0[i])),r1.map((p,i)=>E(p,Math.max(0,wb[i]-2))),r1.map((p,i)=>E(p,Math.max(0,wb[i]-canto)))];
  for(let k=0;k<2;k++)for(let i=0;i<m;i++){const j=(i+1)%m,a=an[k][i],b=an[k][j],c=an[k+1][j],d=an[k+1][i];sg>0?(tri(a,c,b),tri(a,d,c)):(tri(a,b,c),tri(a,c,d))}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(S,3));return g}
/** Rueda: neumático, llanta con radios dobles y buje. lado: cara exterior. */
export function rueda(t,nodo,c,{R,ancho,rl,radios=5,doble=.2,mat='llanta',lado=1,anchor=.02,disco,discoLado=1,dibujo=true,cara=.3,gr=1}){
  const a=ancho/2,pf=[];for(let i=0;i<=26;i++){const f=(i/26-.5)*Math.PI*1.12;const co=Math.cos(f),x=a*Math.sign(Math.sin(f))*Math.abs(Math.sin(f))**.62,r=rl+(R-rl)*(Math.max(0,co)**.42);pf.push([Math.max(rl-.004,r),x])}t.pon(nodo,'goma',torno(pf,c,72),50);
  if(dibujo)for(const s of[-1,1])for(let i=0;i<30;i++){const f=i/30*6.2832+(s>0?.1:0),g=caja(0,0,0,a*.62,.004,.006,.001,1);g.rotateY(s*.6);g.translate(s*a*.42,R-.0018,0);g.rotateX(f);t.pon(nodo,'surco',g.translate(...c))}
  t.pon(nodo,mat,torno([[rl+.004,-a*.86],[rl-.006,-a*.84],[rl-.014,-a*.5],[rl-.03,-a*.1],[rl-.03,a*.3],[rl-.014,a*.6],[rl-.004,a*.84],[rl+.006,a*.88],[rl+.004,a*.80],[rl-.004,a*.6],[rl-.018,a*.2],[rl-.018,-a*.2],[rl-.004,-a*.6],[rl+.004,-a*.80],[rl+.004,-a*.86]],c,64),40);
  const xo=lado*a*cara;for(let i=0;i<radios;i++)for(const d of doble?[-doble,doble]:[0]){const f=i/radios*6.2832,g=new T.BufferGeometry(),r0=.032,r1=rl-.015,w0=.011*gr,w1=.0085*gr,e=.010,pt=(r,an,w,x)=>[x,r*Math.cos(an)-w*Math.sin(an),r*Math.sin(an)+w*Math.cos(an)],P=[],A0=f+d*.55,A1=f+d;
      const q=[[r0,A0,w0,xo*.75],[r0+(r1-r0)*.55,(A0+A1)/2,w1,xo*.98],[r1,A1,w1*1.25,xo*.92]].map(([r,an,w,x])=>[pt(r,an,-w,x-lado*e*2),pt(r,an,-w*.55,x+lado*e*.4),pt(r,an,w*.55,x+lado*e*.4),pt(r,an,w,x-lado*e*2)]);
      for(let k=0;k<2;k++)for(let j=0;j<4;j++){const b=(j+1)%4,z=[q[k][j],q[k][b],q[k+1][b],q[k+1][j]];lado>0?P.push(...z[0],...z[2],...z[1],...z[0],...z[3],...z[2]):P.push(...z[0],...z[1],...z[2],...z[0],...z[2],...z[3])}g.setAttribute('position',new T.Float32BufferAttribute(P,3));t.pon(nodo,mat,g.translate(...c),30)}
  t.pon(nodo,mat,torno([[0,-a*.5],[.03,-a*.5],[.042,-a*.2],[.046,lado*a*cara*.6],[.040,lado*a*(cara+.12)],[.022,lado*a*(cara+.2)],[0,lado*a*(cara+.2)]].sort((p,q)=>p[1]-q[1]),c,28),35)}
export function disco(t,nodo,c,r,ri,{e=.0045,taladros=true,buje=.045,mat='disco',ventilado=false}={}){const h=[circulo([0,0],ri,40)];if(taladros)for(let k=0;k<3;k++)for(let i=0;i<14;i++)h.push(circulo([(ri+(r-ri)*(.22+.28*k))*Math.cos(i/14*6.283+k*.15),(ri+(r-ri)*(.22+.28*k))*Math.sin(i/14*6.283+k*.15)],.0036,8));t.pon(nodo,mat,losa(circulo([0,0],r,64),-e/2,e/2,.0006,h).translate(...c),30);
  for(let i=0;i<5;i++){const f=i/5*6.283+.3;t.pon(nodo,'acero',cil([c[0],c[1]+(buje*.7)*Math.cos(f),c[2]+(buje*.7)*Math.sin(f)],[c[0],c[1]+(ri+.004)*Math.cos(f+.25),c[2]+(ri+.004)*Math.sin(f+.25)],.0075,.006,8))}t.pon(nodo,'acero',cil([c[0]-.006,c[1],c[2]],[c[0]+.006,c[1],c[2]],buje,buje,24))}
export const tornillo=(t,nodo,p,r=.006,lado=1,mat='acero')=>{t.pon(nodo,mat,cil(p,[p[0]+lado*.005,p[1],p[2]],r,r*.92,12));t.pon(nodo,'oscuro',cil([p[0]+lado*.0045,p[1],p[2]],[p[0]+lado*.0054,p[1],p[2]],r*.5,r*.5,6))};
