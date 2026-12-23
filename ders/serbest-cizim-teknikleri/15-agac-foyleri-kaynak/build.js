/* Ağaç föyleri: tek kaynaktan PPTX (düzenlenebilir) + HTML→PDF (baskı). Ölçüler mm, A4 dikey. */
const fs=require("fs"), path=require("path"), pptxgen=require("pptxgenjs");
const IMG=process.env.IMG||path.join(__dirname,"gorseller"), OUT=process.argv[2]||".", NAME="15-agac-foyleri-A4";
const D=JSON.parse(fs.readFileSync(path.join(IMG,"dims.json"),"utf8"));
const K="1A1A1A", G="707070", Lt="B9BEC4", F="Arial", PW=210, PH=297, M=16, W=PW-2*M;
const pages=[]; let P;
const page=(note)=>{ P={el:[],note}; pages.push(P); };
const T=(t,x,y,w,o={})=>P.el.push({k:"t",t,x,y,w,h:o.h||(o.fs||9)*0.3528*1.3,fs:9,c:K,al:"left",...o});
const I=(key,x,y,w,h,o={})=>{ const [a,b]=D[key]; const s=Math.min(w/a,h/b), iw=a*s, ih=b*s;
  P.el.push({k:"i",key,x:x+(w-iw)*(o.ax??.5),y:y+(h-ih)*(o.ay??.5),w:iw,h:ih,op:o.op??1}); };
const L=(x1,y1,x2,y2,o={})=>P.el.push({k:"l",x1,y1,x2,y2,c:K,lw:.75,...o});
const R=(x,y,w,h,o={})=>P.el.push({k:"r",x,y,w,h,c:K,lw:.75,...o});
const E=(cx,cy,rx,ry,o={})=>P.el.push({k:"e",cx,cy,rx,ry:ry??rx,c:K,lw:.75,...o});
const LBL=(t,x,y,w)=>T(t,x,y,w||W,{fs:9,b:1,sp:.8});
const CAP=(a,b,x,y,w,al)=>{ T(a,x,y,w,{fs:10,b:1,al:al||"center"}); if(b) T(b,x,y+4.6,w,{fs:8.5,c:G,al:al||"center"}); };
const GHOST={c:Lt,lw:.75,dash:1};
function head(no,title,sub,ad){
  T("IMC321  ·  SERBEST ÇİZİM TEKNİKLERİ  ·  AĞAÇ FÖYÜ "+no,M,13,W*.72,{fs:8,c:G,sp:.8});
  T(title,M,18,W*.8,{fs:20,b:1});
  T(sub,M,28,W,{fs:10,c:G});
  if(ad){ T("Ad Soyad",PW-M-62,22.4,16,{fs:8,c:G}); L(PW-M-46,25.8,PW-M,25.8,{c:G,lw:.5}); }
  L(M,34.5,PW-M,34.5,{lw:1});
}
const sun=(x,y)=>{ E(x,y,1.7,1.7,{lw:.75}); L(x+2.6,y+2.6,x+7,y+7,{lw:.75}); L(x+7,y+7,x+4.9,y+6.5,{lw:.75}); L(x+7,y+7,x+6.5,y+4.9,{lw:.75}); };
/* suluboya kökenli plan ağacı: görsel boyutu = taç çapı / (2·R oranı) */
const PT=(key,base,cx,cy,dia,o)=>{ const s=dia/(2*D[base+"_R"]); I(key,cx-s/2,cy-s/2,s,s,o); };

/* ================= 1 · PLANDA AĞAÇ — ÖĞREN ================= */
page("FÖY 1 · Planda ağaç, anlatım. Süre önerisi: 10–12 dk.\nBeş adımı tahtada ya da kamerada çizerek gösterin; öğrenci her adımı alttaki daireye aynı anda çizer.\nVurgu: gövdeden kenara doğru incelen çizgi; taç kenarı cetvel gibi değil, kırık; gölge ışığın karşı tarafında.\nAlttaki üç ağaç gerçek ölçekte: 6 m taç 1:100'de 6 cm, 1:200'de 3 cm, 1:500'de 1,2 cm. PDF'i %100 basın ('sayfaya sığdır' kapalı).\nÇizimler: sizin gönderdiğiniz suluboya ve simge görsellerinden; künyelerini eklemeniz önerilir.");
head("1","Planda Ağaç","Ağaca tam yukarıdan bakıyoruz: taç bir daire, gövde ortasında bir nokta.");
LBL("BEŞ ADIM",M,38.5);
{ const n=5,g=3.5,cw=(W-4*g)/n,cy=62,d=26.5;
  [["1  daire","hafif, kurşun kalem"],["2  ana dallar","ortadan dışa, incelir"],["3  ince dallar","kenara doğru"],["4  taç kenarı","kırık, düzensiz"],["5  gölge","ışığın karşı tarafı"]].forEach((s,i)=>{
    const cx=M+i*(cw+g)+cw/2;
    if(i<3) E(cx,cy,d/2,d/2,{c:i?Lt:K,lw:.75});
    if(i===0) E(cx,cy,.6,.6,{fill:K,lw:.25});
    if(i>0) PT(["","p1_a2","p1_a3","p1_cizgi","p1_ton"][i],"p1",cx,cy,d);
    CAP(s[0],s[1],M+i*(cw+g)-1.5,80,cw+3);
    E(cx,106,d/2,d/2,GHOST); E(cx,106,.45,.45,{fill:Lt,c:Lt,lw:.25});
  });
  T("sıra sende",M,121.5,W,{fs:8.5,c:G,al:"center"});
}
LBL("BEŞ DİL",M,131);
{ const n=5,g=3.5,cw=(W-4*g)/n,cy=152,s=33;
  [["s14","sade","küçük ölçek"],["s41","dallı","yaprak döken"],["s22","yapraklı","büyük ölçek"],["s36","dikenli","iğne yapraklı"],["s52","dokulu","ışık ve hacim"]].forEach((t,i)=>{
    const x=M+i*(cw+g); I(t[0],x+cw/2-s/2,cy-s/2,s,s); CAP(t[1],t[2],x,169,cw); });
  T("Bir çizimde tek dil kullan.",M,180.5,W,{fs:8.5,c:G,al:"center"});
}
LBL("ÖLÇEK KÜÇÜLÜR, AYRINTI AZALIR",M,190);
T("taç çapı 6 m olan aynı ağaç, gerçek ölçekte",M,195,W,{fs:8.5,c:G});
{ const by=270; const c=[[M+34,60,"1:100"],[M+100,30,"1:200"],[M+146,12,"1:500"]];
  PT("p1_ton","p1",c[0][0],by-32,60); PT("p1_cizgi","p1",c[1][0],by-32,30); E(c[2][0],by-32,6,6,{lw:.75}); E(c[2][0],by-32,.5,.5,{fill:K,lw:.25});
  c.forEach((q,i)=>CAP(q[2],["dal · kenar · gölge","dal · kenar","daire · nokta"][i],q[0]-25,by+4,50));
}

/* ================= 2 · PLANDA AĞAÇ — ALIŞTIRMALAR ================= */
page("FÖY 2, alıştırma 1 · Bak, yanına çiz. Süre önerisi: 20 dk (ağaç başına yaklaşık 1 dk).\nYedi satır kolaydan zora gider: kenar, çentik, dal, vuruş, yaprak, doku, gölge. Süre azsa her satırdan bir ağaç yeterli.\nKalem kâğıttan kalkmadan, tek seferde; düzeltme yok.");
head("2","Planda Ağaç: Bak, Yanına Çiz","Yirmi bir ağaç. Tek seferde çiz, silme.",1);
{ const rows=[["kenar","s14","s16","s15"],["çentik","s24","s46","s27"],["dal","s35","s33","s41"],["vuruş","s34","s37","s51"],["yaprak","s13","s22","s47"],["doku","s53","s52","s54"],["gölge","s25","s66","s63"]];
  const lw=13, cw=(W-lw)/3, rh=34.4, y0=38.5, d=22, s=d*58/47;
  rows.forEach((r,i)=>{ const cy=y0+rh*i+rh/2;
    if(i) L(M,y0+rh*i,PW-M,y0+rh*i,{c:"DDE0E3",lw:.5});
    T(r[0],M,cy-2.2,lw,{fs:9,b:1});
    for(let j=0;j<3;j++){ const x=M+lw+j*cw; I(r[j+1],x+cw*.26-s/2,cy-s/2,s,s); E(x+cw*.74,cy,d/2,d/2,GHOST); E(x+cw*.74,cy,.4,.4,{fill:Lt,c:Lt,lw:.25}); }
  });
}
page("FÖY 2, alıştırma 2 · Kendi ağaçların + aynı ağaç üç ölçekte. Süre önerisi: 20 dk.\nOn iki ağacın kenarı, dalı ya da dokusu birbirinden farklı olmalı; ışık hepsinde sol üstten.\nÜç ölçek: 6 m taç, 1:100 / 1:200 / 1:500. Aynı ağacı küçültürken neyi bıraktığını öğrenciye söyletin.");
head("2","Planda Ağaç: Kendi Ağaçların","On iki ağaç, on iki farklı kenar. Işık hep sol üstten.",1);
sun(M+1.7,40);
{ const d=33, cw=W/4, y0=64, rh=40.5; for(let r=0;r<3;r++) for(let c=0;c<4;c++){ const cx=M+cw*(c+.5), cy=y0+r*rh; E(cx,cy,d/2,d/2,GHOST); E(cx,cy,.45,.45,{fill:Lt,c:Lt,lw:.25}); } }
L(M,168,PW-M,168,{c:"DDE0E3",lw:.5});
LBL("AYNI AĞAÇ, ÜÇ ÖLÇEK",M,172.5);
T("Yukarıdan bir ağaç seç. Küçülttükçe ayrıntıyı bırak.",M,177.5,W,{fs:8.5,c:G});
{ const cy=222; [[M+34,30,"1:100"],[M+100,15,"1:200"],[M+146,6,"1:500"]].forEach(q=>{ E(q[0],cy,q[1],q[1],GHOST); E(q[0],cy,.4,.4,{fill:Lt,c:Lt,lw:.25}); T(q[2],q[0]-15,258,30,{fs:10,b:1,al:"center"}); });
  T("neyi bıraktın?",M,270,24,{fs:8.5,c:G}); L(M+24,273.5,PW-M,273.5,{c:G,lw:.5}); }

page("FÖY 2, alıştırma 3 · Grup ve bahçe. Süre önerisi: 25 dk.\nGrup: birleşen taçların ortak kenarı tek çizgi, iç kenarlar silik ya da yok; gölge bütün gruba tek kütle gibi verilir.\nBahçe 1:200: 5 mm = 1 m. Büyük ağaç 8 m = 40 mm, orta 5 m = 25 mm, küçük 3 m = 15 mm. Bahçe planı alıştırma için kurgulandı.\nBakılacaklar: tek dil, tek ışık yönü, gövdeler yolun üstüne gelmiyor, ağaçlar mekân kuruyor (sıra, köşe, gölgelik).");
head("2","Planda Ağaç: Grup ve Bahçe","Ağaçlar yan yana gelince tek bir kütle olur.",1);
LBL("GRUP",M,38.5);
I("u_grup",M,44,62,18,{ax:0,ay:0});
T("birleşen taçlar",M,63,62,{fs:8.5,c:G});
T("Ortak kenarı tek çizgiyle çiz,",M,71,62,{fs:9}); T("iç kenarları hafif bırak.",M,75.6,62,{fs:9});
{ const y=66; const g1=[[92,-6,11],[107,-3,12],[98,9,10]], g2=[[132,0,8.5],[143,0,8.5],[154,0,8.5],[165,0,8.5],[176,0,8.5]];
  g1.concat(g2).forEach(q=>{ E(q[0]+(q[0]>120?6:4),y+q[1],q[2],q[2],GHOST); E(q[0]+(q[0]>120?6:4),y+q[1],.4,.4,{fill:Lt,c:Lt,lw:.25}); });
  T("üçlü grup",84,88,36,{fs:8.5,c:G,al:"center"}); T("ağaç sırası",130,88,60,{fs:8.5,c:G,al:"center"}); }
L(M,97,PW-M,97,{c:"DDE0E3",lw:.5});
LBL("BAHÇE  1:200",M,101.5,60);
T("8 ağaç yerleştir: 1 büyük, 3 orta, 4'lü bir sıra. Hepsi aynı dilde.",M,106.5,120,{fs:8.5,c:G});
{ const x0=M,y0=114,w=W,h=142;
  R(x0,y0,w,h,{lw:1.25});
  /* yapı (L) */
  P.el.push({k:"p",pts:[[x0+10,y0+10],[x0+86,y0+10],[x0+86,y0+38],[x0+42,y0+38],[x0+42,y0+76],[x0+10,y0+76]],c:K,lw:2.25,fill:"ECEEF0"});
  T("yapı",x0+17,y0+20,20,{fs:8.5,c:G});
  /* yol */
  L(x0+66,y0+38,x0+66,y0+h,{lw:.75}); L(x0+76,y0+38,x0+76,y0+88,{lw:.75}); L(x0+76,y0+88,x0+w,y0+88,{lw:.75}); L(x0+76,y0+98,x0+w,y0+98,{lw:.75}); L(x0+76,y0+98,x0+76,y0+h,{lw:.75});
  T("yol",x0+68.2,y0+118,8,{fs:8.5,c:G});
  /* su */
  R(x0+104,y0+58,50,18,{lw:1}); [63,67,71].forEach((q,i)=>L(x0+109+i*7,y0+q,x0+130+i*7,y0+q,{lw:.5,c:G})); T("su",x0+106,y0+52.6,20,{fs:8.5,c:G});
  /* bank */
  R(x0+16,y0+108,30,3.5,{lw:.75}); T("bank",x0+16,y0+113,20,{fs:8.5,c:G});
  sun(x0+w-14,y0+6);
  /* ölçek çubuğu */
  const sy=y0+h+6; L(x0,sy,x0+25,sy,{lw:1.5}); L(x0+25,sy,x0+50,sy,{lw:1.5,c:Lt}); [0,25,50].forEach(q=>L(x0+q,sy-1.2,x0+q,sy+1.2,{lw:.75})); T("0",x0-1,sy+2,6,{fs:8,c:G}); T("5",x0+24,sy+2,6,{fs:8,c:G}); T("10 m",x0+46.5,sy+2,12,{fs:8,c:G});
  T("büyük 8 m = 4 cm    orta 5 m = 2,5 cm    küçük 3 m = 1,5 cm",x0+70,sy-1.8,w-70,{fs:8.5,al:"right"});
}

/* ================= 3 · PERSPEKTİFTE AĞAÇ — ÖĞREN ================= */
page("FÖY 3, sayfa 1 · Perspektifte ağaç, kuruluş. Süre önerisi: 15 dk.\nDört adım: gövde, taç, gölge alanı, tarama. Yaprağı tek tek değil kümeyle çiziyoruz.\nHarding'in sırası: önce büyük kümeler, sonra kümenin yalnızca kenarına yaprak vuruşu, sonra koyular, en son dallar. Dallar aydınlık kümelerin arkasında kaybolur, koyu boşluklarda görünür.\nKaynak: J. D. Harding (1798–1863) ağaç çizme levhaları, telif süresi dolmuş (Internet Archive). Dört adım çizimi sizin gönderdiğiniz görsel.");
head("3","Perspektifte Ağaç","Ağaca karşıdan bakıyoruz: gövde taşır, taç kütledir, ışık biçimi verir.");
{ const g=4,cw=(W-3*g)/4;
  LBL("DÖRT ADIM",M,38.5);
  [["u_adim1","1  gövde","yere genişleyerek basar"],["u_adim2","2  taç","kenarı düzensiz"],["u_adim3","3  gölge alanları","önce sınırını çiz"],["u_adim4","4  tarama","yalnızca gölgeye"]].forEach((s,i)=>{ const x=M+i*(cw+g); I(s[0],x,43,cw,53); CAP(s[1],s[2],x-1,98,cw+2); });
  LBL("YAPRAĞI DEĞİL, KÜMEYİ ÇİZ",M,113.5);
  [["h_kume1","1  büyük kümeler","hafif, yuvarlak"],["h_kume2","2  küme kenarı","kısa yaprak vuruşu"],["h_ton","3  koyular","kümelerin altı"],["h_agac","4  dallar","koyuların içinden geçer"]].forEach((s,i)=>{ const x=M+i*(cw+g); I(s[0],x,119,cw,45); CAP(s[1],s[2],x-1,167,cw+2); });
  LBL("GÖVDE VE DAL",M,183);
  I("h_govde",M,188,64,80,{ax:0}); I("h_govde2",M+66,188,64,80,{ax:0});
  [["yukarı incelir","her çatalda biraz daha"],["Y ile ayrılır","dal gövdeden açıyla çıkar"],["bize de gelir","dallar yalnızca sağa sola değil"],["bir yanı koyu","ışık hep aynı yönden"]].forEach((s,i)=>CAP(s[0],s[1],M+136,197+i*17,44,"left"));
  T("Çizimler: J. D. Harding, 19. yüzyıl",M,281,W,{fs:7,c:G});
}
page("FÖY 3, sayfa 2 · Uzaklık. Süre önerisi: 15 dk.\nUfuk çizgisi: hepsi düz zeminde ve aynı boyda ise ufuk her ağacı aynı yükseklikten (göz hizası, yaklaşık 1,6 m) keser; yandaki insanın gözü de ufuktadır. Şekilde ağaçlar eşit aralıklı: ağacın boyu uzaklıkla ters orantılı küçülür.\nPlandan perspektife: bakanın gözü 1,6 m, ağaç boyu 8 m, taç 6,4 m alınarak hesaplandı. Taç dairesinin zemindeki izi elips olur; elips uzaklaştıkça küçülür ve yassılaşır.\nManzara: Harding, Levha 13. Öndeki ağaçta yaprak vuruşu, ortadakinde küme, uzaktakinde yalnızca ton var.");
head("3","Uzaklık","Yakın ağaç büyük ve ayrıntılı, uzak ağaç küçük ve sade.");
const EYE=88/453, BASE=438/453, TX=(p)=>p*265/360;      // görsel birimleri: göz yüksekliği, taban, gövde ekseni
const TRUNKX=183/360;
/* S: görselin yüksekliği (mm). Taban gy'de, gövde ekseni x'te */
const TREE=(key,x,gy,S,o)=>{ const w=S*360/453; I(key,x-w*TRUNKX,gy-S*BASE,w,S,o); };
{ LBL("UFUK ÇİZGİSİ",M,38.5);
  const hz=100, vx=PW-M-10, x0=M+31, S0=66, ns=[1,1.8,2.6,3.4,4.2];
  const q=ns.map(n=>({S:S0/n,x:vx-(vx-x0)/n}));
  L(M,hz,PW-M,hz,{c:K,lw:1});
  L(x0,hz+S0*EYE,vx,hz,GHOST); L(x0,hz+S0*EYE-S0*(418/453),vx,hz,GHOST);
  q.slice().reverse().forEach(a=>TREE("u_adim4_d",a.x,hz+a.S*EYE,a.S));
  E(vx,hz,.7,.7,{fill:K,lw:.25});
  T("ufuk = göz hizası",PW-M-40,hz+2,40,{fs:8.5,b:1,al:"right"}); T("kaçış noktası",PW-M-40,hz-6,40,{fs:8.5,c:G,al:"right"});
  T("İnsanın gözü ufukta.   Ufuk her ağacı aynı yerden keser.   Tepeler ve tabanlar tek noktada buluşur.",M,117,W,{fs:9});
}
/* plan → perspektif ortak hesap */
function planPersp(px,py,k,fx,fy,fw,fh,hz,f,trees,o={}){
  /* plan: 20 x 20 m kare, bakan karenin 6 m önünde; k mm/m */
  R(px,py,20*k,20*k,{lw:1}); const vx=px+10*k, vy=py+26*k;
  P.el.push({k:"p",pts:[[vx-1.6,vy+2.4],[vx+1.6,vy+2.4],[vx,vy-.6]],c:K,fill:K,lw:.25});
  R(fx,fy,fw,fh,{lw:1}); const cx=fx+fw/2; L(fx,hz,fx+fw,hz,{c:o.solve?G:K,lw:.75});
  const far=trees.slice().sort((a,b)=>b.z-a.z);
  trees.forEach(t=>{ const x=vx+t.x*k,y=py+20*k-(t.z-6)*k; if(!o.noRay) L(vx,vy-1,x,y,GHOST); });
  trees.forEach(t=>{ const x=vx+t.x*k,y=py+20*k-(t.z-6)*k; PT("p1_cizgi","p1",x,y,6.4*k); T(t.n,x+2.5*k,y-2.5*k-3.6,5,{fs:9,b:1}); });
  far.forEach(t=>{ const X=cx+f*t.x/t.z, gy=hz+f*1.6/t.z, n=hz+f*1.6/(t.z-3.2), u=hz+f*1.6/(t.z+3.2);
    E(X,(n+u)/2,f*3.2/t.z,(n-u)/2,GHOST);
    if(!o.solve) TREE("u_agac_d",X,gy,f*8/t.z/(418/453)); else E(X,gy,.45,.45,{fill:Lt,c:Lt,lw:.25});
    T(t.n,X-3,n+.6,6,{fs:9,b:1,al:"center"}); });
}
{ LBL("PLANDAKİ DAİRE, PERSPEKTİFTE ELİPS OLUR",M,125.5);
  planPersp(M,131.5,2.45,M+58,131.5,W-58,65,178.5,54,[{n:"A",x:-5.6,z:10.2},{n:"B",x:4.6,z:15},{n:"C",x:-.6,z:22}]);
  T("plan",M,182,12,{fs:8.5,c:G}); T("bakan",M+27,193.6,14,{fs:8.5,c:G});
  T("gövde elipsin ortasında",M+58+W-58-50,198,50,{fs:8.5,c:G,al:"right"});
}
{ LBL("YAKIN · ORTA · UZAK",M,205);
  I("h_manzara",M,210,120,70,{ax:0,ay:0});
  [["1",103,276],["2",33,268],["3",67,243.5]].forEach(q=>{ E(q[1],q[2],2.4,2.4,{fill:"FFFFFF",lw:.75}); T(q[0],q[1]-3,q[2]-1.75,6,{fs:8.5,b:1,al:"center"}); });
  [["1  yakın","yaprak vuruşu, dal, gölge"],["2  orta","yaprak kümesi, birkaç dal"],["3  uzak","tek leke, ayrıntı yok"]].forEach((s,i)=>CAP(s[0],s[1],M+127,221+i*17,52,"left"));
  T("Çizim: J. D. Harding, 19. yüzyıl",M,284.5,W,{fs:7,c:G});
}

/* ================= 4 · PERSPEKTİFTE AĞAÇ — ALIŞTIRMALAR ================= */
page("FÖY 4, alıştırma 1 · Yaprak, taç, bütün. Süre önerisi: 30 dk.\nÜst sıra: örneğe bak, altındaki kutuya aynısını değil aynı vuruş mantığını çiz.\nOrta sıra: gövde aynı, taç farklı. Küçük örnek yalnızca taç biçimini gösterir. Önce dış çizgi, sonra gölge alanı, sonra tarama.\nAlt sıra: sağ yarıyı tamamla; simetrik kopya değil, dengeli devam.\nÇizimler: R. P. Leitch (1882) ve J. D. Harding (1798–1863), telif süresi dolmuş; ağaç gövdesi ve küçük örnekler sizin gönderdiğiniz görsellerden.");
head("4","Perspektifte Ağaç: Yaprak ve Taç","Bak, tamamla, kendin çiz.",1);
{ const g=4,cw=(W-3*g)/4;
  LBL("BAK, ALTINA ÇİZ",M,38.5);
  [["l_vurus","vuruş"],["l_kume","küme"],["l_ton","gölge"],["h_govde2","gövde"]].forEach((s,i)=>{ const x=M+i*(cw+g); I(s[0],x,45,cw,34); T(s[1],x,79.5,cw,{fs:9,b:1,al:"center"}); R(x,85,cw,36,{c:Lt}); });
  LBL("GÖVDE HAZIR, TAÇ SENİN",M,127);
  [["k_yayvan","yayvan"],["k_kure","küre"],["k_sivri","sivri"],["k_sutun","sütun"]].forEach((s,i)=>{ const x=M+i*(cw+g); R(x,132.5,cw,62,{c:Lt}); I("u_adim1",x,140,cw,53.5,{ay:1}); I(s[0],x+1.5,134,11.5,11.5,{ax:0,ay:0}); T(s[1],x+cw-22,134,20.5,{fs:9,b:1,al:"right"}); });
  LBL("YARISI HAZIR, YARISI SENİN",M,200.5);
  const g3=5, c3=(W-2*g3)/3; [["h_p64b","dış çizgi"],["u_agac","tarama"],["h_p83","yaprak dokusu"]].forEach((s,i)=>{ const x=M+i*(c3+g3), [a,b]=D[s[0]], h=Math.min(64,(c3/2-3)/(a*D[s[0]+"_cx"]/b)), w=h*a/b, cx=x+c3/2; R(x,206,c3,69,{c:Lt});
    const x0=cx-w*D[s[0]+"_cx"]; I(s[0]+"_yarim",x0,208.5+(64-h)/2,w,h); L(cx,207.5,cx,273.5,GHOST); T(s[1],x,276.3,c3,{fs:9,b:1,al:"center"}); });
  T("Çizimler: R. P. Leitch, 1882 · J. D. Harding, 19. yüzyıl",M,284,W,{fs:7,c:G});
}
page("FÖY 4, alıştırma 2 · Perspektifte yerleştirme. Süre önerisi: 30 dk.\nAğaç sırası: noktalar gövde tabanlarıdır, ağaçlar 4 m aralıklı. Önce her noktaya gövde, sonra kılavuz çizgilerin arasına taç; yakından uzağa ayrıntı azalır.\nPlandan perspektife: elipsler taçların zemindeki izi. Gövde elipsin ortasındaki noktadan çıkar. Boy için ipucu: göz hizasının (ufkun) altında kalan parça 1,6 m; 8 m'lik ağaç bunun beş katıdır.\nKendi sahnen: en az üç uzaklık, üç insan; insanların gözü ufukta.");
head("4","Perspektifte Ağaç: Mekân","Önce ufuk, sonra gövdeler, en son yaprak.",1);
{ LBL("AĞAÇ SIRASINI TAMAMLA",M,38.5);
  const y0=43.5,h=78,hz=y0+h-17.5,cx=PW/2,f=50; R(M,y0,W,h,{lw:1}); L(M,hz,PW-M,hz,{c:G});
  const zs=[6,10,14,18,22,26],X=7;
  [-1,1].forEach(s=>{ const x1=cx+s*f*X/6; const gy=hz+f*1.6/6, ty=hz-f*6.4/6; L(x1,gy,cx,hz,GHOST); L(x1,ty,cx,hz,GHOST); zs.forEach((z,i)=>{ if(i||s>0) E(cx+s*f*X/z,hz+f*1.6/z,.5,.5,{fill:K,lw:.25}); }); });
  TREE("u_agac_d",cx-f*X/6,hz+f*1.6/6,f*8/6/(418/453));
  E(cx,hz,.6,.6,{fill:K,lw:.25});
}
{ LBL("PLANDAN PERSPEKTİFE",M,127);
  planPersp(M,132.5,2.45,M+58,132.5,W-58,65,179.5,54,[{n:"A",x:5.4,z:10.4},{n:"B",x:-5.6,z:13},{n:"C",x:3.4,z:18.6},{n:"D",x:-3.6,z:21.6}],{solve:1,noRay:1});
  T("plan",M,183,12,{fs:8.5,c:G}); T("bakan",M+27,194.6,14,{fs:8.5,c:G});
}
{ LBL("KENDİ SAHNEN",M,205); T("yakın, orta, uzak ağaç · üç insan",M+34,205.1,90,{fs:8.5,c:G});
  R(M,210.5,W,68,{lw:1}); L(M,256,PW-M,256,{c:G}); T("ufuk",PW-M-14,256.8,12,{fs:8,c:G,al:"right"}); }

/* ================= ÇIKTI ================= */
const mm=v=>v/25.4;
function toPptx(){
  const p=new pptxgen(); p.defineLayout({name:"A4P",width:mm(PW),height:mm(PH)}); p.layout="A4P"; p.title="Ağaç Föyleri"; p.author="IMC321 Serbest Çizim Teknikleri";
  for(const pg of pages){ const s=p.addSlide(); s.background={color:"FFFFFF"};
    for(const e of pg.el){
      const ln=(o)=>({color:o.c,width:o.lw,dashType:o.dash?"sysDash":"solid"});
      if(e.k==="t") s.addText(e.t,{isTextBox:true,margin:0,x:mm(e.x),y:mm(e.y),w:mm(e.w),h:mm(e.h),fontFace:F,fontSize:e.fs,bold:!!e.b,color:e.c,align:e.al,valign:"top",charSpacing:e.sp||0});
      if(e.k==="i") s.addImage({path:path.join(IMG,e.key+".png"),x:mm(e.x),y:mm(e.y),w:mm(e.w),h:mm(e.h),altText:e.key});
      if(e.k==="r") s.addShape("rect",{x:mm(e.x),y:mm(e.y),w:mm(e.w),h:mm(e.h),fill:e.fill?{color:e.fill}:{type:"none"},line:ln(e)});
      if(e.k==="e") s.addShape("ellipse",{x:mm(e.cx-e.rx),y:mm(e.cy-e.ry),w:mm(2*e.rx),h:mm(2*e.ry),fill:e.fill?{color:e.fill}:{type:"none"},line:ln(e)});
      if(e.k==="l"){ const x=Math.min(e.x1,e.x2),y=Math.min(e.y1,e.y2); s.addShape("line",{x:mm(x),y:mm(y),w:mm(Math.abs(e.x2-e.x1)),h:mm(Math.abs(e.y2-e.y1)),flipV:(e.x2-e.x1)*(e.y2-e.y1)<0,line:ln(e)}); }
      if(e.k==="p"){ const xs=e.pts.map(q=>q[0]),ys=e.pts.map(q=>q[1]),x=Math.min(...xs),y=Math.min(...ys); s.addShape("custGeom",{x:mm(x),y:mm(y),w:mm(Math.max(...xs)-x),h:mm(Math.max(...ys)-y),fill:e.fill?{color:e.fill}:{type:"none"},line:ln(e),points:e.pts.map((q,i)=>({x:mm(q[0]-x),y:mm(q[1]-y),moveTo:i===0})).concat([{close:true}])}); }
    }
    s.addNotes(pg.note);
  }
  return p.writeFile({fileName:path.join(OUT,NAME+".pptx")});
}
function toHtml(){
  const esc=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;"), pt=.3528;
  const st=e=>`stroke="#${e.c}" stroke-width="${(e.lw*pt).toFixed(3)}" fill="${e.fill?"#"+e.fill:"none"}"${e.dash?` stroke-dasharray="${(e.lw*pt*3).toFixed(2)} ${(e.lw*pt*3).toFixed(2)}"`:""}`;
  const body=pages.map(pg=>{ let h="",sv=""; const fl=()=>{ if(sv){ h+=`<svg viewBox="0 0 ${PW} ${PH}">${sv}</svg>`; sv=""; } };
    for(const e of pg.el){
      if(e.k==="r") sv+=`<rect x="${e.x}" y="${e.y}" width="${e.w}" height="${e.h}" ${st(e)}/>`;
      else if(e.k==="e") sv+=`<ellipse cx="${e.cx}" cy="${e.cy}" rx="${e.rx}" ry="${e.ry}" ${st(e)}/>`;
      else if(e.k==="l") sv+=`<line x1="${e.x1}" y1="${e.y1}" x2="${e.x2}" y2="${e.y2}" ${st(e)}/>`;
      else if(e.k==="p") sv+=`<polygon points="${e.pts.map(q=>q.join(",")).join(" ")}" ${st(e)} stroke-linejoin="miter"/>`;
      else if(e.k==="i"){ fl(); h+=`<img src="file://${path.resolve(IMG,e.key+".png")}" style="left:${e.x}mm;top:${e.y}mm;width:${e.w}mm;height:${e.h}mm">`; }
      else { fl(); h+=`<div class="t" data-w="${e.w}" style="left:${e.x}mm;top:${e.y}mm;width:${e.w}mm;font-size:${e.fs}pt;color:#${e.c};text-align:${e.al};${e.b?"font-weight:700;":""}${e.sp?`letter-spacing:${e.sp}pt;`:""}">${esc(e.t)}</div>`; }
    } fl(); return `<section>${h}</section>`; }).join("");
  fs.writeFileSync(path.join(OUT,NAME+".html"),`<!doctype html><html lang="tr"><meta charset="utf-8"><title>Ağaç Föyleri</title><style>@page{size:210mm 297mm;margin:0}*{margin:0;box-sizing:border-box}section{position:relative;width:210mm;height:297mm;overflow:hidden;page-break-after:always;background:#fff}section>*{position:absolute}svg{left:0;top:0;width:210mm;height:297mm}.t{font-family:Arial,"Liberation Sans",sans-serif;line-height:1.2;white-space:pre}</style>${body}</html>`);
}
(async()=>{ toHtml(); await toPptx();
  const {chromium}=require("playwright"); const b=await chromium.launch(); const g=await b.newPage(); await g.goto("file://"+path.resolve(OUT,NAME+".html")); await g.waitForLoadState("networkidle");
  const bad=await g.evaluate(()=>[...document.querySelectorAll(".t")].filter(d=>{ const r=document.createRange(); r.selectNodeContents(d); const a=r.getBoundingClientRect(),b=d.getBoundingClientRect(); return a.width>b.width+1; }).map(d=>d.textContent.slice(0,60)));
  console.log("genişliğini aşan metin:",bad.length?bad:"yok");
  await g.pdf({path:path.join(OUT,NAME+".pdf"),preferCSSPageSize:true,printBackground:true}); await b.close(); console.log("sayfa:",pages.length);
})();
