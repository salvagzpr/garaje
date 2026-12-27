// Prueba del script con una hoja simulada: node pruebas/prueba_script.js
const fs=require('fs'),assert=require('assert');
class Hoja{constructor(n){this.n=n;this.d=[];this.mr=1000}
 getLastRow(){for(let i=this.d.length;i--;)if((this.d[i]||[]).some(x=>x!==''&&x!==undefined))return i+1;return 0}getLastColumn(){return Math.max(0,...this.d.map(f=>(f||[]).length))}
 getMaxRows(){return this.mr}insertRowsAfter(a,n){this.mr+=n}deleteRow(i){this.d.splice(i-1,1)}setFrozenRows(){}
 getRange(r,c,R=1,C=1){const s=this,o={getValues:()=>Array.from({length:R},(_,i)=>Array.from({length:C},(_,j)=>s.d[r-1+i]?.[c-1+j]??'')),getDisplayValues:()=>o.getValues().map(f=>f.map(String)),setValues:v=>{assert(v.length==R&&v.every(f=>f.length==C));v.forEach((f,i)=>f.forEach((x,j)=>(s.d[r-1+i]??=[])[c-1+j]=x));return o}};for(const k of['setNumberFormat','setFontWeight','setVerticalAlignment'])o[k]=()=>o;return o}}
const L={h:[],getSheetByName:n=>L.h.find(h=>h.n==n)||null,insertSheet(n){const h=new Hoja(n);L.h.push(h);return h}},P={};
global.SpreadsheetApp={getActive:()=>L,flush(){}};global.PropertiesService={getScriptProperties:()=>({getProperty:k=>P[k]||null,setProperty:(k,v)=>P[k]=v,deleteProperty:k=>delete P[k]})};
global.Utilities={getUuid:()=>'12345678-1234-1234-1234-123456789012'};global.LockService={getScriptLock:()=>({tryLock:()=>true,releaseLock(){}})};global.ContentService={MimeType:{JSON:1},createTextOutput:t=>({setMimeType:()=>JSON.parse(t)})};
const S=new Function(fs.readFileSync(__dirname+'/../script/Codigo.gs','utf8')+';return{preparar,doPost,doGet}')();S.preparar();S.preparar();assert.equal(L.h.length,7);
const pide=(op,x)=>S.doPost({postData:{contents:JSON.stringify({k:P.CLAVE,op,...x})}});
assert.equal(S.doPost({postData:{contents:'{"k":"no","op":"todo"}'}}).error,'clave');assert.equal(S.doPost({postData:{contents:'x'}}).ok,false);
assert(pide('lote',{h:'revisiones',c:[{id:'r1',d:{id:'r1',v:'coche',pz:'aceite',q:'=1+1',f:'2027-08',km:'350000',eu:'12.50'}},{id:'r2',d:{id:'r2',v:'moto',q:'Dos'}},{id:'mal id',d:{}}]}).ok);
assert(pide('lote',{h:'seguros',c:[{id:'s1',d:{id:'s1',v:'moto',cia:'Uno',inc:'- a\n- b'}}]}).ok);
let r=pide('todo').r;assert.deepEqual(Object.keys(r),['vehiculos','revisiones','avisos','seguros','compras','partes','multas']);assert.deepEqual([r.revisiones.length,r.revisiones[0].q,r.revisiones[0].f,r.revisiones[0].eu,r.seguros[0].inc],[2,'=1+1','2027-08','12.50','- a\n- b']);
assert(pide('lote',{h:'revisiones',c:[{id:'r2',d:{id:'r2',v:'moto',q:'Cambiada'}},{id:'r1',d:null}]}).ok);r=pide('todo').r;assert.deepEqual(r.revisiones.map(x=>x.q),['Cambiada']);
assert.deepEqual(S.doGet(),{ok:true,app:'garaje'});assert(!pide('lote',{h:'constructor',c:[]}).ok);
assert(pide('lote',{h:'multas',c:[{id:'mu1',d:{id:'mu1',v:'moto',q:'Aparcamiento',eu:'200',red:'100',lim:'2027-02-01',est:'Pendiente'}}]}).ok);assert.equal(pide('todo').r.multas[0].red,'100');assert(pide('lote',{h:'multas',c:[{id:'mu1',d:null}]}).ok);
// Copia real, si se indica: node pruebas/prueba_script.js copia.json
if(process.argv[2]){const D=JSON.parse(fs.readFileSync(process.argv[2]));for(const h in D)assert(pide('lote',{h,c:D[h].map(d=>({id:d.id,d}))}).ok);r=pide('todo').r;for(const h in D)for(const d of D[h])assert.deepEqual(r[h].find(x=>x.id==d.id),d)}
console.log('script correcto');
