import sys,json,os; sys.path.insert(0,"tools"); from ciz import *
SET={}
def koy(k,d,b=None,s=12): SET[k]=(d,b or sinir([d],2),s)
def grup(on,a,s=12):
    b=sinir(a,2); [koy(f"{on}{i+1}",d,b,s) for i,d in enumerate(a)]
grup("on",on_adimlar()); [grup(n,yan_adimlar(k)) for n,k in (("yd","yandan"),("yu","yuruyen"),("ot","oturan"),("me","merdiven"))]
[grup("p"+n,UST[k].adimlar(),20) for n,k in (("ay","ayakta"),("yr","yuruyen"),("or","oturan"))]
koy("sil_on",onden4(sil="#1a1a1a"))
for n,k in (("yd","yandan"),("yu","yuruyen"),("ot","oturan"),("me","merdiven")): koy("sil_"+n,POZ[k][0].siluet())
# ---- plan sahneleri
GR="#dfe3e7"
def tas(d,x,y,a=0,o=1.0):               # a: derece, 0 = yukarı bakar, saat yönü tersine
    n=Cizim()
    for e in d.e: q=T(e[1]*o,(x,y),a); n.e.append((e[0],q)+e[2:])
    return n
def ekle(D,*ds): [D.e.extend(d.e) for d in ds]; return D
def kisi(k,x,y,a=0,kat=None,o=1.0,lw=1.05,f=GR):
    u=UST[k]; d=Cizim(); 
    if kat!="ust": u.alt(d,lw=lw,f=f)
    if kat!="alt": u.ustu(d,lw=lw,f=f)
    return tas(d,x,y,a,o)
KN="#8f959b"
def dik(D,x0,y0,x1,y1,lw=.9,c=KN,f="#fff"): return D.p([(x0,y0),(x1,y0),(x1,y1),(x0,y1)],lw,c,f)
def sand(x,y,a): d=Cizim(); d.p(spl([(-22,-16),(-22,22),(-18,26),(18,26),(22,22),(22,-16),(18,-20),(-18,-20)],True,3),.9,KN); d.p([(-22,-21),(22,-21),(22,-25),(-22,-25)],.9,KN); return tas(d,x,y,a)
def daire(D,x,y,r,lw=.9,c=KN): return D.p(el(x,y,r,r),lw,c)
def masa4(o=1.0,yon_=1,cx=0,cy=0,D=None,bos=False):
    D=D or Cizim(); Q=[(cx-30,cy-62,0),(cx+30,cy-62,0),(cx-30,cy+62,180),(cx+30,cy+62,180)]
    for x,y,a in Q: ekle(D,sand(x,y,a))
    if not bos: [ekle(D,kisi("oturan",x,y,a if yon_>0 else a+180,"alt",o)) for x,y,a in Q]
    dik(D,cx-62,cy-40,cx+62,cy+40,1.1)
    if not bos: [ekle(D,kisi("oturan",x,y,a if yon_>0 else a+180,"ust",o)) for x,y,a in Q]
    return D
koy("s_masa",masa4(),(-90,-100,90,100),10)
D=Cizim(); [ekle(D,kisi("ayakta",48*math.sin(math.radians(t)),48*math.cos(math.radians(t)),180-t)) for t in (0,120,240)]; koy("s_sohbet",D,(-90,-100,90,100),10)
D=Cizim(); dik(D,-60,70,60,100,1.1); [ekle(D,kisi("ayakta",x,y,0)) for x,y in ((0,44),(3,-8),(-3,-60))]; koy("s_kuyruk",D,(-90,-100,90,100),10)
D=Cizim(); dik(D,-45,0,45,200,1.1); D.p(spl([(-34,162),(-34,190),(-30,194),(30,194),(34,190),(34,162),(30,158),(-30,158)],True,3),.9,KN); d=onden4(); ekle(D,tas(d,0,10)); D.p([(-45,0),(45,0),(45,118),(-45,118)],1.1,KN); D.l([(-45,106),(45,106)],.9,KN); D0=D; koy("s_yatak",D,(-50,-4,50,204),10)
def teker(x=0,y=0,a=0):
    D=Cizim()
    for m in (1,-1): D.geo(kapsul((m*33,-32),(m*33,26),1.8,1.8),.9); D.p(el(m*22,40,2.4,8),.9,"#1a1a1a")
    dik(D,-23,-22,23,24,.9); D.l([(-14,-22),(-14,-38),(-20,-38)],1,"#1a1a1a"); D.l([(14,-22),(14,-38),(20,-38)],1,"#1a1a1a"); D.p([(-19,56),(19,56),(19,70),(-19,70)],.9,KN)
    u=UST["oturan"]; u.alt(D,lw=1.05,f=GR); q=Ust([],[((20.5,-1),(28,4),(29.5,15)),((-20.5,-1),(-28,4),(-29.5,15))]); q.ustu(D,f=GR); return tas(D,x,y,a)
koy("s_teker",teker(),(-40,-44,40,80),12)
koy("g_asagi",kisi("ayakta",0,0,180),None,16); d=sandalye(Cizim()); koy("sil_ot",ekle(d,POZ["oturan"][0].siluet())); d=merdiven(Cizim()); koy("sil_me",ekle(d,POZ["merdiven"][0].siluet()))
for n,k in (("ay","ayakta"),("yr","yuruyen"),("or","oturan")): koy("g_"+n,kisi(k,0,0),None,16)
koy("g_ot_s",ekle(sand(0,0,0),kisi("oturan",0,0)),None,16)
# ---- yanlış / doğru
koy("s_yanlis",masa4(1.75),(-135,-135,135,135),8); koy("s_dogru",masa4(),(-135,-135,135,135),8)
# ---- kafe planı (800 x 500 cm iç)
def kafe(bos):
    D=Cizim(); W="#1a1a1a"; w=15
    for q in ([-w,500,815,515],[-w,-w,0,515],[800,-w,815,60],[800,220,815,515],[-w,-w,60,0],[150,-w,815,0]): D.p([(q[0],q[1]),(q[2],q[1]),(q[2],q[3]),(q[0],q[3])],0,W,W)
    for x in (802,807.5,813): D.l([(x,60),(x,220)],.9,W)
    D.l([(60,0),(60,90)],1.4,W); D.l([(60+90*math.sin(t),90*math.cos(t)) for t in np.linspace(0,math.pi/2,24)],.8,KN)
    dik(D,8,320,92,490,1.1); dik(D,8,320,30,490,.9); dik(D,430,395,720,450,1.1)
    M=[(690,265),(690,110)]
    K=[]
    for x,y in M:
        for sx,a in ((-58,-90),(58,90)): ekle(D,sand(x+sx,y,a))
    S=[] if bos else [("oturan",632,265,-90),("oturan",748,265,90),("oturan",632,110,-90)]
    [ekle(D,kisi(k,x,y,a,"alt")) for k,x,y,a in S]; [daire(D,x,y,36,1.1) for x,y in M]; [ekle(D,kisi(k,x,y,a,"ust")) for k,x,y,a in S]
    masa4(1,1,270,235,D,bos)
    if not bos:
        [ekle(D,kisi(k,x,y,a)) for k,x,y,a in (("oturan",46,440,-90),("ayakta",470,365,0),("ayakta",476,312,4),("ayakta",466,258,-5),("ayakta",480,477,180),("yuruyen",112,62,-20))]; ekle(D,teker(430,85,-90))
    return D
koy("kafe",kafe(False),(-16,-16,816,516),4.5); koy("kafe_bos",kafe(True),(-16,-16,816,516),4.5)
os.makedirs("svg",exist_ok=True); J={}
for k,(d,b,s) in SET.items(): open(f"svg/{k}.svg","w").write(svg(d,b,s)); J[k]={"w":round((b[2]-b[0])*s),"h":round((b[3]-b[1])*s),"x0":b[0],"y0":b[1],"x1":b[2],"y1":b[3]}
json.dump(J,open("img/dims.json","w")); print(len(J))
