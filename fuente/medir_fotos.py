"""Mide un coche a partir de cuatro fotos tomadas desde sus cuatro esquinas (ajuste de haces). Ejemplo resuelto: la Caddy.
P: por cada punto del coche, en qué foto se ve (A y B, por delante; C y D, por detrás), en qué lado (s = 1 izquierdo, -1 derecho) y en qué píxel, con fotos de 2212 x 1659.
Usa que el coche es simétrico y que se conoce la batalla. Ejes: x hacia la izquierda del coche, y hacia arriba, z hacia delante, en metros.
Escribe camaras.json; con esas cámaras se puede dibujar el modelo encima de cada foto y ver dónde falla. Las fotos no se suben. Necesita numpy y scipy."""
import numpy as np,json
from scipy.optimize import least_squares
from scipy.spatial.transform import Rotation as Ro
A=lambda x,y,s=1:('A',s,x,y);B=lambda x,y,s=-1:('B',s,x,y);C=lambda x,y,s=-1:('C',s,x,y);D=lambda x,y,s=1:('D',s,x,y)
P={
'hubF':[A(1283,1172),B(903,1172),C(1835.6,1036.7),D(235,910)],'hubR':[A(1706,948),B(317,950),C(1412.6,1244.8),D(910,1160)],
'vwF':[A(486,900),B(1692.5,880)],'capfaro':[A(992,853),B(1250,838)],'faroIn':[A(735,970),B(1494,950)],'faroOut':[A(1051,972),B(1192,957)],
'parTop':[A(735,872),B(1487,854)],'parBot':[A(610,980),B(1605,957)],'pgArco':[A(1227,975),B(990,967)],'niebla':[A(904,1212),B(1339,1192)],'tiraPg':[A(1019,1052),B(1228,1035)],
'lunaBot':[A(1305,652),B(860.6,631.6)],'lunaTop':[A(1417,432),B(700,402)],'triBot':[A(1342,702),B(816,687)],
'puTop':[A(1552,445),B(526,411.7),C(1608,518),D(578,355)],'interm':[A(1396,818),B(762,805),D(272,716)],
'tirD':[A(1579,772),B(508,757),C(1703,848),D(456,726)],'tirT':[A(1624,759),B(445,741),C(1655,848),D(539,726)],
'molF':[A(1422,927),B(727,922),D(292,805)],'molJ':[A(1597,859),B(478,856),C(1683,945.6),D(491,838)],'molR':[A(1681,832),B(359.5,819.6),C(1541,980),D(718,872)],
'v2FB':[A(1625,676),B(443,654),C(1634,757),D(570,624)],'v2FT':[A(1579,454),B(491,418),C(1595.5,507),D(624,341)],
'v3RT':[A(1700,497),B(320,460),C(1240,402),D(1143,249)],'v3RB':[B(278.6,645.5),C(1292,740),D(1095,624)],
'juTop':[B(385.7,440),C(1420,448),D(868,291)],'juBot':[B(337,650),C(1486.7,751.5),D(803,624)],'juRail':[B(334,689),C(1490,809),D(797,695)],
'pilTO':[C(1214,797),D(1212,691)],'pilTI':[C(1088,796),D(1341,691)],'pilBO':[C(1218,1014),D(1202,916)],'pilBI':[C(1078.5,1011),D(1343,922)],
'ltB':[C(1062,723),D(1370,613),C(521.5,718,1),D(1756,612,-1)],'ltT':[C(1070,348),D(1349,199),C(607,407,1),D(1687,287,-1)],
'vwR':[C(712.6,775),D(1647,672)],'luz3':[C(790,346),D(1574,218)],'recT':[C(868,844),C(584,824,1),D(1528,741),D(1724,722,-1)],
'porPg':[C(1092,1175),D(1324,1077)],'porTop':[C(1103,292),D(1303,143)],'pgR':[C(1321.5,1149),D(1056,1062)],
'sillJ':[A(1580,982),B(496,974),C(1662,1077),D(510,968)],'espejo':[A(1520,625),B(624,598),C(1818,718),D(274,577)],
'mfT':[A(333.5,991.5,-1),A(572.5,1040,1),B(1640,1012,-1),B(1817,966,1)],'mfB':[A(334,1067,-1),A(570,1127,1),B(1641,1097,-1),B(1817,1030,1)],
'mtT':[C(621.5,861,1),C(843.7,881,-1),D(1536.7,781,1),D(1695,757.5,-1)],'mtB':[C(614,929,1),C(836,955,-1),D(1543,853,1),D(1703,826.7,-1)]}
CEN={'vwF','vwR','luz3'};N=list(P)
ini={'hubF':(.8,.317,1.42),'hubR':(.8,.317,-1.262)}
def guess(n):
    if n in ini:return ini[n]
    cs={o[0] for o in P[n]};z=1.8 if cs=={'A','B'} else -2 if cs=={'C','D'} else 0
    return(0 if n in CEN else .7,1.0,z)
pos={'A':(2.9,1.6,5.2),'B':(-2.9,1.6,5.2),'C':(-2.4,1.5,-5),'D':(2.4,1.5,-5)}
def cam0(k):
    p=np.array(pos[k]);f=np.array([0,.8,0])-p;f/=np.linalg.norm(f);r=np.cross(f,[0,1,0]);r/=np.linalg.norm(r);d=np.cross(f,r);return np.r_[Ro.from_matrix(np.array([r,d,f])).as_rotvec(),p,1.7]
K='ABCD'
def pr(c,X):
    q=Ro.from_rotvec(c[:3]).as_matrix()@(X-c[3:6]);return c[6]*1000*q[:2]/q[2]+[1106,829.5]
def des(v):return{k:v[7*i:7*i+7] for i,k in enumerate(K)},{n:v[28+3*i:31+3*i] for i,n in enumerate(N)}
def res(v):
    c,X=des(v);r=[]
    for n in N:
        for k,s,u,w in P[n]:
            x=X[n]*[s,1,1];r+=list((pr(c[k],x)-[u,w])/(12 if n=='espejo' else 4))
    for n in CEN:r.append(X[n][0]/.004)
    for n,z in(('hubF',1.42),('hubR',-1.262)):r+=[(X[n][1]-.317)/.004,(X[n][2]-z)/.004]
    for a,b in(('mfT','mfB'),('mtT','mtB')):r+=[(X[a][0]-.262)/.004,(X[b][0]-.262)/.004]
    for k in K:r.append((c[k][6]-1.7)/.25)
    return np.array(r)
v0=np.r_[np.concatenate([cam0(k) for k in K]),np.concatenate([guess(n) for n in N])]
s=least_squares(res,v0,loss='soft_l1',x_scale='jac',max_nfev=600)
c,X=des(s.x)
if __name__=='__main__':
    print('coste',s.cost,{k:[round(float(t),2) for t in c[k][3:]] for k in K})
    for n in N:
        e=[round(float(np.linalg.norm(pr(c[k],X[n]*[sg,1,1])-[u,w])),1) for k,sg,u,w in P[n]];print(f'{n:8}',*[f'{t:7.3f}' for t in X[n]],' err px',e)
    json.dump({k:[float(t) for t in c[k]] for k in K},open('camaras.json','w'))
