# Adım adım insan: tek iskeletten elips -> blok -> eklem -> kontur. Birim cm, y yukarı, boy 175.
import numpy as np, math, json
from shapely.geometry import Polygon, LineString, Point, MultiPolygon
from shapely.ops import unary_union
from shapely import affinity
def spl(p,closed=False,n=10):
    p=np.array(p,float); q=np.vstack([p[-1],p,p[0],p[1]]) if closed else np.vstack([2*p[0]-p[1],p,2*p[-1]-p[-2]]); o=[]
    for i in range(1,len(q)-2):
        a,b,c,d=q[i-1:i+3]
        for t in np.linspace(0,1,n,endpoint=False): o.append(.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t**3))
    if not closed: o.append(p[-1])
    return np.array(o)
def T(p,o,ang=0):                      # ang>0: öne (+x) döner
    p=np.asarray(p,float); c,s=math.cos(math.radians(ang)),math.sin(math.radians(ang)); return np.c_[p[:,0]*c-p[:,1]*s+o[0],p[:,0]*s+p[:,1]*c+o[1]]
def el(cx,cy,rx,ry,ang=0,n=72): t=np.linspace(0,2*np.pi,n,endpoint=False); return T(np.c_[rx*np.cos(t),ry*np.sin(t)],(cx,cy),ang)
def damla(L,w,n=60):                   # damla: üst geniş, alt sivri; (0,0)'dan aşağı L
    return spl([(0,0),(w*.62,-L*.035),(w*.97,-L*.13),(w,-L*.24),(w*.80,-L*.42),(w*.42,-L*.68),(w*.12,-L*.90),(0,-L),(-w*.12,-L*.90),(-w*.42,-L*.68),(-w*.80,-L*.42),(-w,-L*.24),(-w*.97,-L*.13),(-w*.62,-L*.035)],True,8)
def yon(a): return np.array([math.sin(math.radians(a)),-math.cos(math.radians(a))])
class Cizim:                           # ilkel listesi: ('p',noktalar,fill,lw,renk) kapalı, ('l',noktalar,lw,renk) açık
    def __init__(s): s.e=[]
    def p(s,pts,lw=.7,c="#1a1a1a",f="#fff"): s.e.append(("p",np.asarray(pts),f,lw,c)); return s
    def l(s,pts,lw=.7,c="#1a1a1a",dash=0): s.e.append(("l",np.asarray(pts),lw,c,dash)); return s
    def geo(s,g,lw=.7,c="#1a1a1a",f="#fff"):
        for q in (g.geoms if isinstance(g,MultiPolygon) else [g]): s.p(np.array(q.exterior.coords)[:-1],lw,c,f); [s.p(np.array(i.coords)[:-1],lw,c,"#fff") for i in q.interiors if Polygon(i).area>3]
        return s
P=lambda a:Polygon(a).buffer(0)
def yumusat(g,r=1.3,k=None): k=k or r; g=g.buffer(k).buffer(-k-r).buffer(r); return max(g.geoms,key=lambda q:q.area) if isinstance(g,MultiPolygon) else g
# ---------- yan parçalar (sağa bakar)
KAFA=spl([(3,-.4),(6,.1),(7.7,1.5),(7.7,3.8),(8.3,6.0),(9.9,8.4),(8.7,11.4),(8.9,14.4),(8.0,18.6),(4.8,22),(0,23.2),(-5.4,21.9),(-9.2,18),(-10,13),(-8.9,8.4),(-7,5),(-3,2)],True)
def boyun(): return spl([(-5.4,11),(-6.0,6),(-6.4,1),(-7.2,-5),(-8.4,-11),(7,-11),(5,-5),(4.2,0),(4.5,5),(3,10)],True)
GOVDE=spl([(-7,59),(-11.2,53),(-13.4,45),(-12.6,35),(-9.4,24),(-8.6,18),(-10.6,9),(-13.6,1),(-13.4,-6),(-9,-11),(0,-12),(7,-8),(9.2,0),(9.8,9),(9.6,19),(11,30),(12.4,40),(9.8,49),(5,56),(1,60)],True)
UYLUK=spl([(-10.2,2),(-10.6,-8),(-8.8,-20),(-6.8,-32),(-5.6,-42),(-5,-47),(5.4,-48),(6.6,-43),(6.4,-37),(8.2,-24),(9.4,-10),(8.6,2),(0,8)],True)
BALDIR=spl([(-5.4,3),(-6.8,-6),(-8,-13),(-6.8,-22),(-4.2,-32),(-3.6,-38),(-4.4,-44),(4,-44),(3.4,-37),(4.4,-24),(5.6,-10),(6.3,0),(5.4,5)],True)
AYAK=spl([(-3.6,4),(-4.2,0),(-6,-4),(-5.8,-7.4),(-3,-8),(6,-7.2),(13,-8),(19.5,-8),(21,-6),(18,-3.8),(11,-.8),(5.4,3.2),(3.4,5)],True)
UKOL=spl([(-5.2,3.4),(-6,-3),(-5.6,-12),(-4.6,-22),(-4.3,-31),(-3.6,-36),(3.6,-36),(4.2,-30),(5,-20),(5.8,-9),(5.8,-1),(3.4,4.6),(-1.5,5.6)],True)
OKOL=spl([(-4.2,2),(-4.5,-5),(-3.6,-14),(-2.5,-24),(-2.6,-27),(2.7,-27),(3,-23),(4.4,-13),(5,-5),(4.2,2)],True)
EL=spl([(-2.5,1.5),(-2.9,-4),(-2.6,-9),(-1.4,-14),(.4,-18.4),(1.8,-18),(2.6,-12),(4.4,-9.5),(5.2,-12),(6.2,-11),(5,-5),(2.8,1.5)],True)
LU,LF,LT,LS=33,25,42,41
def duz(g,sg=1.0,ds=.3):                # kontur boyunca yumuşatma
    if isinstance(g,MultiPolygon): g=max(g.geoms,key=lambda q:q.area)
    def halka(c):
        L=LineString(c); n=max(24,int(L.length/ds)); p=np.array([L.interpolate(i/n,normalized=True).coords[0] for i in range(n)]); w=int(3*sg/ds)+1; k=np.exp(-.5*(np.arange(-w,w+1)*ds/sg)**2); k/=k.sum()
        q=np.vstack([p[-w:],p,p[:w]]); return np.c_[np.convolve(q[:,0],k,"valid"),np.convolve(q[:,1],k,"valid")]
    return Polygon(halka(g.exterior.coords),[halka(i.coords) for i in g.interiors if Polygon(i).area>4]).buffer(0)
class Yan:
    """hip: kalça eklemi; lean: gövde öne eğimi; kol/bacak: (üst açı, bükülme). Dirsek öne, diz arkaya bükülür."""
    def __init__(s,hip,lean=0,bas=0,yk=(4,10),uk=None,yb=(0,0),ub=None,ayak=(0,0)):
        s.hip=np.array(hip,float); s.lean=lean; s.bas=bas; s.sh=T([(-1.5,49)],hip,-lean)[0]; s.nk=T([(-2.2,58)],hip,-lean)[0]; s.yk,s.uk,s.yb,s.ub,s.ayak=yk,uk or yk,yb,ub or yb,ayak
    def kol(s,k): a,b=k; e=s.sh+LU*yon(a); return s.sh,e,e+LF*yon(a+b),a,a+b
    def bacak(s,k): a,b=k; d=s.hip+LT*yon(a); return s.hip,d,d+LS*yon(a-b),a,a-b
    def kafao(s): return s.nk+np.array([1.2,4])
    def parca(s):
        hl=-(s.lean+s.bas)*1.0; kf=P(T(KAFA,s.kafao(),-s.bas)); by=P(T(boyun(),s.nk,-(s.lean*.6+s.bas*.4))); gv=P(T(GOVDE,s.hip,-s.lean)); R={"kafa":kf,"boyun":by,"govde":gv}
        for ad,k in (("y",s.yk),("u",s.uk)): a,b,c,x,y=s.kol(k); R[ad+"uk"]=P(T(UKOL,a,x)); R[ad+"ok"]=P(T(OKOL,b,y)); R[ad+"el"]=P(T(EL,c,y))
        for ad,k,fa in (("y",s.yb,s.ayak[0]),("u",s.ub,s.ayak[1])): a,b,c,x,y=s.bacak(k); R[ad+"ut"]=P(T(UYLUK,a,x)); R[ad+"ba"]=P(T(BALDIR,b,y)); R[ad+"ay"]=P(T(AYAK,c,fa))
        return R
    def adim1(s,lw=.75):
        d=Cizim(); ax=T([(-2.2,61),(-1.5,49),(0,0)],s.hip,-s.lean)
        for k in ([s.ub] if s.ub!=s.yb else [])+[s.yb]:
            a,b,c,x,y=s.bacak(k)
            if k[1]<=32: v=c-a; ang=math.degrees(math.atan2(v[0],-v[1])); d.p(T(damla(np.linalg.norm(v)+3,13.5 if s.ub==s.yb else 11.5),a+np.array([0,3]),ang),lw,f="none"); d.l([a,b,c] if k[1]>12 else [a,c],lw)
            else: m=(a+b)/2; d.p(el(*m,11,LT/2+6,x),lw,f="none"); d.p(T(damla(LS+5,8.5),b+np.array([0,2.5]),y),lw,f="none"); d.l([a,b,c],lw)
        for k,fa in ([(s.ub,s.ayak[1])] if s.ub!=s.yb else [])+[(s.yb,s.ayak[0])]: c=s.bacak(k)[2]; d.l([c+np.array([0,2]),c+T([(-1,-7.8)],(0,0),fa)[0],c+T([(15,-7.8)],(0,0),fa)[0]],lw)
        m=(s.hip+s.nk)/2+T([(.5,1)],(0,0),-s.lean)[0]; d.p(el(*m,13.2,30.5,-s.lean),lw,f="none"); d.l(ax,lw); k=s.kafao(); d.p(T(el(0,11.6,9.4,11.8),k,-s.bas),lw,f="none"); return d
    def dort(s,a,b,wa,wb,kay=(0,0)): v=(b-a)/np.linalg.norm(b-a); n=np.array([-v[1],v[0]]); return [a+n*(wa/2+kay[0]),a-n*(wa/2-kay[0]),b-n*(wb/2-kay[1]),b+n*(wb/2+kay[1])]
    def adim2(s,lw=.75):
        d=Cizim(); tek=s.ub==s.yb
        def bacak(k,fa):
            a,b,c,x,y=s.bacak(k); d.p(s.dort(b,c,11.5,7.5),lw); d.p(s.dort(a,b,19,11.5),lw); d.p(T([(-5,1.5),(4,1.5),(20,-5.5),(20,-8),(-5.5,-8)],c,fa),lw)
        def kol(k): a,b,c,x,y=s.kol(k); d.p(s.dort(c,c+17*yon(y),5.5,4),lw); d.p(s.dort(b,c,8,5.5),lw); d.p(s.dort(a,b,10.5,8),lw)
        if s.uk!=s.yk: kol(s.uk)
        if not tek: bacak(s.ub,s.ayak[1])
        bacak(s.yb,s.ayak[0]); f=lambda q:T(q,s.hip,-s.lean)
        d.p(f([(-10,21),(9.5,21),(10,2),(6,-9),(-12,-9),(-13,2)]),lw); d.p(f([(-7,57),(3.5,57),(12.4,40),(9.5,21),(-9.5,21),(-13,43)]),lw); k=s.kafao(); d.p(T([(-6,4),(4,3),(4,-7),(-7.5,-5)],k,-s.bas),lw); d.p(T([(8,0),(9.4,11),(7,20.5),(0,23.2),(-7,20.8),(-9.8,13),(-6.5,5),(1,1)],k,-s.bas),lw); kol(s.yk); return d
    def adim3(s,lw=.8):
        d=Cizim(); R=s.parca(); tek=s.ub==s.yb; O=lambda c,r:d.p(el(*c,r,r),lw)
        def bacak(ad,k): a,b,c,x,y=s.bacak(k); d.geo(R[ad+"ay"],lw); d.geo(R[ad+"ba"],lw); d.geo(R[ad+"ut"],lw); O(b,4.6); O(c,3)
        def kol(ad,k): a,b,c,x,y=s.kol(k); d.geo(R[ad+"el"],lw); d.geo(R[ad+"ok"],lw); d.geo(R[ad+"uk"],lw); O(a,4.6); O(b,3.6); O(c,2.2)
        if s.uk!=s.yk: kol("u",s.uk)
        if not tek: bacak("u",s.ub)
        d.geo(R["boyun"],lw); bacak("y",s.yb); f=lambda q:P(T(q,s.hip,-s.lean)); g=R["govde"]
        d.geo(yumusat(g.intersection(f([(-30,-14),(30,-14),(30,19.5),(-30,19.5)])),.8),lw); d.geo(yumusat(g.intersection(f([(-30,19.5),(30,19.5),(30,70),(-30,70)])),.8),lw); O(s.hip,5.2); d.geo(R["kafa"],lw); kol("y",s.yk); return d
    def govdeKat(s):
        R=s.parca(); tek=s.ub==s.yb; bc=lambda ad:yumusat(unary_union([yumusat(unary_union([R[ad+"ut"],R[ad+"ba"]]),1.6,7),R[ad+"ay"]]),.6,2.6); bk=lambda ad:duz(bc(ad),1.1); kl=lambda ad:duz(yumusat(unary_union([yumusat(unary_union([R[ad+"uk"],R[ad+"ok"]]),1,3),R[ad+"el"]]),.5,.8),.8)
        ana=duz(yumusat(unary_union([R["kafa"],duz(yumusat(unary_union([R["boyun"],R["govde"],bc("y")]),.8,4),1.5)]),.6,1.8),.75); return ([] if s.uk==s.yk else [kl("u")])+([] if tek else [bk("u")]),ana,kl("y")
    def adim4(s,lw=1.25):
        d=Cizim(); ark,ana,kol=s.govdeKat(); [d.geo(g,lw) for g in ark]; d.geo(ana,lw); d.geo(kol,0,f="#fff")
        b=np.array(kol.exterior.coords); a=math.radians(s.yk[0]); kes=[(q-s.sh)@np.array([math.sin(a),-math.cos(a)]) for q in b[:,:2]]; ok=[k>-.6 for k in kes]
        if not all(ok):
            i=[j for j in range(len(ok)) if ok[j] and not ok[j-1]][0]; o=[]
            for j in range(len(b)):
                q=(i+j)%len(b)
                if not ok[q]: break
                o.append(b[q])
            d.l(o,lw)
        return d
    def siluet(s,c="#1a1a1a"): ark,ana,kol=s.govdeKat(); d=Cizim(); d.geo(unary_union(ark+[ana,kol]),0,f=c); return d
    def adimlar(s): return [s.adim1(),s.adim2(),s.adim3(),s.adim4()]
# ---------- önden
K=175/1030.
def on(p): return np.array([((x-(1660.5+(y-40)/1030*4.5))*K,(1070.5-y)*K) for x,y in p])
BAS=[(1660.5,40.5),(1681,46),(1697,65),(1702,85.5),(1702,100)]; KUL=[(1702,100),(1708,107),(1706,122),(1700,132)]; CENE=[(1700,132),(1695,142),(1686,160),(1674,173),(1660.8,178)]
DIS=[(1687,158),(1688,178),(1692,190.5),(1709,199),(1740,213.5),(1767.6,221.7),(1781,232),(1792,248),(1796,268),(1795,296),(1794.5,316),(1798,344),(1799,378),(1808,416),(1813.4,447.6),(1811,482),(1808,530),(1809,558),(1806,583),(1805,612),(1796,631),(1783,645),(1770,656.5),(1767,650),(1777,636),(1784,624),(1785,608),(1781.4,600.5),(1777,610),(1774.5,623),(1771,626.5),(1767.4,620),(1768,597),(1772,579.6),(1781,563),(1783.5,552),(1781,530),(1773,496),(1765,456),(1764,406),(1756,356),(1751,338)]
TORS=[(1764,282),(1759,299),(1752,317),(1750.5,341),(1743.5,378),(1735.8,412),(1740,437),(1745,465),(1752,499),(1757,530),(1760.7,572),(1760.7,602),(1757,640),(1749,688),(1736,738),(1733,780),(1739,816),(1742.4,840),(1739,868),(1727,912),(1715,967),(1709,998),(1711,1018),(1720,1037),(1747,1059),(1749.5,1069),(1743,1070.5),(1700,1070.5),(1683,1070.5),(1675,1064),(1675,1052),(1677.6,1033),(1674.4,1012),(1681,981),(1681,933),(1673.4,885),(1673,857),(1678.6,826),(1684,800),(1677.6,774),(1674.5,733),(1675,695),(1670.5,657),(1667,630),(1665,577)]
ay=lambda q:q*np.array([-1,1])
def onden4(lw=1.25,inc=.55,sil=None):
    d=Cizim(); D,Q=spl(on(DIS)),spl(on(TORS)); h=spl(on(BAS[:-1]+KUL[1:]+CENE[1:])); ust=on(DIS); kol=np.vstack([spl(on(DIS[5:]))]); gov=np.vstack([on([(1660.5,150)]),spl(on(DIS[:6])),on([(1770,240)]),Q])
    G=unary_union([P(np.vstack([gov,ay(gov)[::-1]])),P(np.vstack([kol,on([(1755,250)])])),P(ay(np.vstack([kol,on([(1755,250)])]))),P(np.vstack([h,ay(h)[::-1]]))])
    if sil: return d.geo(G.buffer(.4),0,f=sil)
    d.geo(G,0); 
    for m in (lambda q:q,ay): d.l(m(D),lw); d.l(m(Q),lw); d.l(m(h),lw)
    g="#8f959b"
    for m in (lambda q:q,ay):
        for q in ([(1676,218),(1712,217.5),(1745,219)],[(1672,322),(1690,332),(1722,333),(1745,322)],[(1686,756),(1692,778),(1700,790),(1714,790),(1724,776),(1727,752)],[(1677,176),(1669,206),(1660.8,226)],[(1690,548),(1680,566),(1666,578)]): d.l(m(spl(on(q))),inc,g)
    d.l(on([(1661.6,438),(1662.6,441)]),lw,g); return d
def onden1(lw=.75):
    d=Cizim(); d.p(el(0,163.3,8,11.7),lw,f="none"); d.p(el(0,121,15.8,24.2),lw,f="none"); d.p(T(damla(82,15),(0,96.8)),lw,f="none"); d.l([(0,151.6),(0,0)],lw); d.l([(-11,0),(11,0)],lw); return d
def onden2(lw=.75):
    d=Cizim(); 
    for s in (1,-1):
        q=lambda a:[(s*x,y) for x,y in a]
        d.p(q([(17.5,144),(22.5,143.5),(23.5,112),(16.8,112)]),lw); d.p(q([(16.8,112),(23.5,112),(22.8,86.5),(18.8,86.5)]),lw); d.p(q([(18.8,86.5),(22.8,86.5),(21.5,76),(18.2,71)]),lw)
        d.p(q([(0,86),(16.6,86),(11.6,48),(0,48)]),lw); d.p(q([(0,48),(11.6,48),(7,7),(0,7)]),lw); d.p(q([(0,7),(7,7),(13.6,0),(0,0)]),lw)
    d.p([(-4.8,155),(4.8,155),(5,148),(-5,148)],lw); d.p([(-12,112),(12,112),(16.6,86),(-16.6,86)],lw); d.p([(-5,149),(5,149),(18.5,144.5),(12,112),(-12,112),(-18.5,144.5)],lw); d.p(el(0,163.3,8,11.7),lw); return d
def onden3(lw=.8):
    d=Cizim(); D=spl(on(DIS)); Q=spl(on(TORS)); ykol=P(np.vstack([spl(on(DIS[5:])),on([(1755,300),(1757,240)])])); bc=P(np.vstack([Q[Q[:,1]<88],[(0,88)]]))
    d.p([(-4.8,156),(4.8,156),(5.2,148),(-5.2,148)],lw)
    for m in (1,-1):
        f=lambda g:affinity.scale(g,m,1,origin=(0,0)); d.geo(f(ykol),lw); d.geo(f(bc),lw)
    d.p(spl([(-12.6,111),(-15.5,97),(-17,86),(-9,83),(0,79.5),(9,83),(17,86),(15.5,97),(12.6,111)],False).tolist(),lw); d.p([(-5.2,149),(5.2,149),(18,144),(12.6,111),(-12.6,111),(-18,144)],lw)
    for m in (1,-1):
        for x,y,r in ((20,140.5,4.4),(21.2,111,3.3),(20.6,86,2.4),(7.4,48.5,4.2),(5.2,8.5,2.8)): d.p(el(m*x,y,r,r),lw)
    d.p(el(0,163.3,8,11.7),lw); return d
# ---------- pozlar
SL="#b9bec4"
def sandalye(d,lw=.8):
    d.p([(-16,41.5),(27,41.5),(27,44.5),(-16,44.5)],lw,SL); d.l([(-14,41),(-17,0)],lw,SL); d.l([(24,41),(26,0)],lw,SL); d.l([(-15.5,44.5),(-23,88)],lw,SL); return d
def merdiven(d,lw=.8): d.l([(-38,-17),(-8.5,-17),(-8.5,0),(20.5,0),(20.5,17.5),(49.5,17.5),(49.5,35),(72,35)],lw,SL); return d
def cizgi(a,b):
    def f(d,lw=.8): d.l([(a,0),(b,0)],lw,SL); return d
    return f
POZ={
 "yandan":(Yan((0,91),0,0,(3,9),None,(0,0),None),cizgi(-20,34)),
 "yuruyen":(Yan((0,86.8),4,0,(-21,12),(19,20),(22,4),(-16,25),(9,-28)),cizgi(-52,58)),
 "oturan":(Yan((0,54),-5,0,(14,56),(20,52),(86,86),None,(0,0)),lambda d,lw=.8:cizgi(-32,70)(sandalye(d,lw),lw)),
 "merdiven":(Yan((0,92),8,-4,(-16,20),(24,42),(3,6),(52,60),(0,0)),merdiven),
}
def yan_adimlar(k): p,z=POZ[k]; o=[]; [o.append((lambda d:(d.e.__setitem__(slice(0,0),z(Cizim()).e),d)[1])(d)) for d in p.adimlar()]; return o
def on_adimlar(): return [(lambda d:(d.e.insert(0,("l",np.array([(-30,0),(30,0)]),.8,SL,0)),d)[1])(d) for d in (onden1(),onden2(),onden3(),onden4())]
# ---------- üstten bakış (yüzü +y'ye bakar; birim cm, merkez baş)
def kapsul(a,b,ra,rb): return P(unary_union([Point(a).buffer(ra),Point(b).buffer(rb)]).convex_hull.exterior.coords)
UOMUZ=spl([(0,-11.9),(8,-12.3),(17,-10.8),(22.6,-6.2),(24.2,-.6),(22.2,4.6),(16,7.6),(7,9),(0,8.6),(-7,9),(-16,7.6),(-22.2,4.6),(-24.2,-.6),(-22.6,-6.2),(-17,-10.8),(-8,-12.3)],True)
UBAS=spl([(0,11.6),(1.6,10.2),(4.6,8.8),(7,4.6),(7.7,0),(7.2,-4.8),(4.4,-8.6),(0,-9.8),(-4.4,-8.6),(-7.2,-4.8),(-7.7,0),(-7,4.6),(-4.6,8.8),(-1.6,10.2)],True)
def uayak(x,y,a=0,m=1): return P(T(spl([(-3.4,-8),(-4.2,-2),(-4.9,8),(-3.6,16),(0,18.4),(3.4,15),(4.4,7),(3.6,-2),(3,-8),(0,-9.6)],True)*np.array([m,1]),(x,y),a))
def ukol(om,di,bi,l=9):
    v=np.array(bi,float)-di; v/=np.linalg.norm(v)+1e-9; return yumusat(unary_union([kapsul(om,di,5.4,4.5),kapsul(di,bi,4.5,3.0),kapsul(np.array(bi)+v*2,np.array(bi)+v*l,3.6,3.0)]),.8,2.5)
class Ust:
    """alt: ayak/bacak parçaları, kol: kol parçaları"""
    def __init__(s,ayak,kol,uyluk=(),don=0): s.ay=[uayak(*a) for a in ayak]; s.ko=[ukol(*k) for k in kol]; s.uy=[kapsul(*u) for u in uyluk]; s.kk=kol; s.uu=uyluk; s.aa=ayak
    def adim1(s,lw=.7): d=Cizim(); d.p(el(0,-1.6,24.2,10.8),lw,f="none"); d.l([(0,-20),(0,24)],lw*.8,SL,1.6); d.l([(-32,-1.6),(32,-1.6)],lw*.8,SL,1.6); return d
    def adim2(s,lw=.7): d=Cizim(); d.p(el(0,-1.6,24.2,10.8),lw); d.p(el(0,.6,7.7,10),lw); d.l([(0,15),(0,27)],lw,"#2A6289"); d.l([(-2.6,23.6),(0,27.4),(2.6,23.6)],lw,"#2A6289"); return d
    def adim3(s,lw=.7):
        d=Cizim(); [d.geo(a,lw) for a in s.ay]
        for a,b,ra,rb in s.uu: d.geo(kapsul(a,b,ra,rb),lw); d.p(el(*b,rb*.62,rb*.62),lw)
        for a,b,c in s.kk: d.geo(kapsul(b,c,4.2,2.9),lw); d.geo(kapsul(a,b,5.2,4.2),lw); d.p(el(*b,2.6,2.6),lw); v=np.array(c,float)-b; v/=np.linalg.norm(v)+1e-9; d.p(el(*(np.array(c)+v*5.6),3.5,6.4,math.degrees(math.atan2(-v[0],v[1]))),lw)
        d.p(el(0,-1.6,24.2,10.8),lw); d.p(el(0,.6,7.7,10),lw); return d
    def alt(s,d,lw=1.05,f="#fff",ic="#fff",c="#1a1a1a"):
        [d.geo(a,lw,c,ic) for a in s.ay]
        if s.uy: d.geo(duz(yumusat(unary_union(s.uy+[P(el(0,-2,19,10))]),1,2.5),1),lw,c,f)
        return d
    def ustu(s,d,lw=1.05,f="#fff",ic="#fff",c="#1a1a1a"):
        d.geo(duz(yumusat(unary_union(s.ko+[P(UOMUZ)]),.8,3.2),1.1),lw,c,f)
        for m in (1,-1): d.p(el(m*7.9,-.2,1.3,2.6),lw*.8,c,ic)
        d.p(UBAS,lw,c,ic); return d
    def adim4(s,**k): return s.ustu(s.alt(Cizim(),**k),**k)
    def adimlar(s): return [s.adim1(),s.adim2(),s.adim3(),s.adim4()]
    def siluet(s,c="#1a1a1a"): d=Cizim(); g=unary_union(s.ay+s.uy+s.ko+[P(UOMUZ),P(UBAS)]+([P(el(0,-2,19,10))] if s.uy else [])); d.geo(yumusat(g,.6,1.6),0,f=c); return d
UST={
 "ayakta":Ust([(9,3,-8,1),(-9,3,8,-1)],[((18.8,-2),(21,-2),(21.4,2)),((-18.8,-2),(-21,-2),(-21.4,2))]),
 "yuruyen":Ust([(8,34,-4,1),(-8,-32,4,-1)],[((-20.5,-1),(-24,9),(-20,25)),((20.5,-3),(25.5,-15),(24,-27))],[((8,2),(8,26),8,5.6),((-8,-4),(-8,-26),8,5.4)]),
 "oturan":Ust([(11.5,46,-5,1),(-11.5,46,5,-1)],[((20.5,-1),(26,10),(15,30)),((-20.5,-1),(-26,10),(-15,30))],[((9,0),(11.5,42),9.4,6.8),((-9,0),(-11.5,42),9.4,6.8)]),
}
