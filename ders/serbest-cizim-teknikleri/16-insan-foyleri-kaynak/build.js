/* İnsan föyleri: tek kaynaktan PPTX (düzenlenebilir) + HTML→PDF (baskı). Ölçüler mm, A4 dikey. */
const fs=require("fs"), path=require("path"), pptxgen=require("pptxgenjs");
const IMG=process.env.IMG||path.join(__dirname,"gorseller"), OUT=process.argv[2]||".", NAME="16-insan-foyleri-A4";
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
  T("IMC321  ·  SERBEST ÇİZİM TEKNİKLERİ  ·  İNSAN FÖYÜ "+no,M,13,W*.72,{fs:8,c:G,sp:.8});
  T(title,M,18,W*.8,{fs:20,b:1});
  T(sub,M,28,W,{fs:10,c:G});
  if(ad){ T("Ad Soyad",PW-M-62,22.4,16,{fs:8,c:G}); L(PW-M-46,25.8,PW-M,25.8,{c:G,lw:.5}); }
  L(M,34.5,PW-M,34.5,{lw:1});
}
const sun=(x,y)=>{ E(x,y,1.7,1.7,{lw:.75}); L(x+2.6,y+2.6,x+7,y+7,{lw:.75}); L(x+7,y+7,x+4.9,y+6.5,{lw:.75}); L(x+7,y+7,x+6.5,y+4.9,{lw:.75}); };
/* ---------- insan yardımcıları ---------- */
const HL="DDE0E3";
const box=(x,y,w,h)=>R(x,y,w,h,{c:Lt});
/* görseli yüksekliği H olacak biçimde, tabanı gy'de, ekseni cx'te yerleştir */
const FIG=(k,cx,gy,H,o={})=>{ const [a,b]=D[k], w=H*a/b; P.el.push({k:"i",key:k,x:cx-w*(o.ax??.5),y:gy-H,w,h:H,op:o.op??1}); return w; };
/* kutuya sığdır, tabana oturt */
const FIT=(k,x,gy,w,H,o={})=>{ const [a,b]=D[k], h=Math.min(H,w*b/a); FIG(k,x+w/2,gy,h,o); return h; };
const rot=(pts,x,y,t)=>pts.map(([a,b])=>[x+a*Math.cos(t)-b*Math.sin(t),y+a*Math.sin(t)+b*Math.cos(t)]);
const PG=(pts,o={})=>P.el.push({k:"p",pts,c:K,lw:.75,...o});
const ell=(cx,cy,rx,ry,n=28)=>Array.from({length:n},(_,i)=>[cx+rx*Math.cos(i/n*6.2832),cy+ry*Math.sin(i/n*6.2832)]);
const cap=(x1,y1,x2,y2,r)=>{ const t=Math.atan2(y2-y1,x2-x1),o=[]; for(let i=0;i<=8;i++){const a=t-Math.PI/2+Math.PI*i/8; o.push([x2+r*Math.cos(a),y2+r*Math.sin(a)]);} for(let i=0;i<=8;i++){const a=t+Math.PI/2+Math.PI*i/8; o.push([x1+r*Math.cos(a),y1+r*Math.sin(a)]);} return o; };
/* planda insan: (x,y) baş merkezi, s = mm/m, t = bakış açısı (0 = aşağı, yani +y) */
function PLAN(tip,x,y,s,t=0,o={}){
  const lw=o.lw??.75, F1={fill:"FFFFFF",lw,c:o.c||K}, F2={fill:o.g||"D9DDE1",lw,c:o.c||K}; const q=(pts,f)=>PG(rot(pts.map(([a,b])=>[a*s,b*s]),x,y,t),f);
  if(tip==="oturan"){ q(cap(-.10,.10,-.11,.50,.085),F1); q(cap(.10,.10,.11,.50,.085),F1); q(ell(-.11,.62,.05,.12),F1); q(ell(.11,.62,.05,.12),F1); }
  if(tip==="ayakta"){ q(ell(-.09,.10,.05,.13),F1); q(ell(.09,.10,.05,.13),F1); }
  if(tip==="yuruyen"){ q(ell(-.09,.30,.05,.13),F1); q(ell(.09,-.24,.05,.13),F1); q(cap(-.20,-.02,-.17,-.20,.045),F1); q(cap(.20,.02,.16,.26,.045),F1); }
  q(ell(0,0,.235,.125),F2); q(ell(0,.01,.095,.115),F1);
}
const SADE=(x,y,s,lw)=>{ E(x,y,.225*s,.225*s,{lw:lw??.75}); E(x,y,Math.max(.35,.045*s),null,{fill:K,lw:.25}); };
const DOT=(x,y,r=.5,c=K)=>E(x,y,r,r,{fill:c,c,lw:.25});
const LD=(x,gy,H,lw=1.25,c=K)=>{ L(x,gy,x,gy-H*.82,{lw,c}); E(x,gy-H*.91,H*.085,H*.095,{fill:c,c,lw:.25}); };
const KEY=(items,x,y,gap,w)=>items.forEach((s,i)=>CAP(s[0],s[1],x,y+i*gap,w,"left"));
const OK=(x,y,dx=5,dy=0)=>{ L(x,y,x+dx,y+dy,{lw:1}); const t=Math.atan2(dy,dx); L(x+dx,y+dy,x+dx-1.8*Math.cos(t-.5),y+dy-1.8*Math.sin(t-.5),{lw:1}); L(x+dx,y+dy,x+dx-1.8*Math.cos(t+.5),y+dy-1.8*Math.sin(t+.5),{lw:1}); };
const CRED=(t,y=284)=>T("Çizimler: "+t,M,y,W,{fs:7,c:G});
const RULE=(y)=>L(M,y,PW-M,y,{c:HL,lw:.5});
const PYNE="W. H. Pyne, 1815", LUTZ="E. G. Lutz, 1915", WEI="C. H. Weigall, 1852", RIM="C. H. Rimmer, 1893", STO="G. A. Storey, 1910";

/* ================= 1 · ORAN VE KURULUŞ ================= */
page("FÖY 1, sayfa 1 · Oran. Süre önerisi: 10 dk.\nBaş, ölçü birimi: çizimde 8 baş kolay bölünür, gerçek insan 7–7,5 baştır (sunumda 7,5 kullandık; ikisi de doğru, 8 baş figürü biraz uzatır). En çok işe yarayan tek bilgi: kasık boyun yarısıdır.\nOran cinsiyete, yaşa ve kişiye göre değişir; bu bir kalıp değil, başlangıç ölçüsü.\nKaynak: Weigall (1852) ve Lutz (1915) aynı 8 baş bölümlemesini veriyor; Lutz gerçekte 7–7,5 başı not ediyor.");
head("1","Oran","Ölçü birimi baştır: çizimde boy 8 baş, gerçekte 7–7,5.");
{ const [a,b]=D.w_on, f0=.0053,f1=.9876, y0=43,Hf=232, H=Hf/(f1-f0), w=H*a/b, u=Hf/8, x=M-3;
  const lb=["","çene","göğüs","göbek · dirsek","kasık","parmak ucu","diz altı","baldır","taban"];
  lb.forEach((t,i)=>{ const y=y0+i*u; L(M+(i===4?0:84),y,M+112,y,i===4?{lw:1}:{c:Lt,lw:.75}); if(i){ T(String(i),M+94,y-5.2,6,{fs:10,b:1}); T(t,M+99,y-4.7,30,{fs:8.5,c:i===4?K:G,b:i===4}); } });
  P.el.push({k:"i",key:"w_on",x:x,y:y0-H*f0,w,h:H,op:1});
  const X=M+126,XW=52; LBL("EZBERLE",X,42,XW);
  KEY([["yarısı kasık","önce bu çizgiyi koy"],["dirsek = bel","kol gövdeye yapışık"],["parmak ucu = uyluk ortası",""],["omuz 1,5–2 baş","kişiden kişiye değişir"],["el ≈ yüz","çeneden alına"]],X,48,13,XW);
  LBL("ÇİZİMDE VE GERÇEKTE",X,120,XW); const h7=46; [["l_7",7,"7 baş","gerçekte"],["l_8",8,"8 baş","çizimde"]].forEach((q,i)=>{ const cx=X+12+i*27; FIG(q[0],cx,126+h7*8/7,h7*q[1]/7,{op:.45}); CAP(q[2],q[3],cx-13,180.5,26); });
  LBL("ÇOCUKTAN YETİŞKİNE",X,199,XW); I("r_yas",X,205,XW,34,{ax:0,ay:0}); T("baş aynı, bacak uzar",X,240,XW,{fs:8.5,c:G}); }
CRED([WEI,LUTZ,RIM].join(" · "));

page("FÖY 1, sayfa 2 · Dört adım. Süre önerisi: 15 dk, tahtada birlikte.\n1) Tek çizgi: hareket. 2) Gövde, el, ayak. 3) Kol ve bacağa kalınlık. 4) Giysi: birkaç kıvrım yeter. Mimaride çoğu zaman 3. adımda durulur.\nİki kutu: göğüs ve kalça birbirine göre döner; beden bu dönüşle canlanır. Derse getireceğiniz figür maketi bunun üç boyutlu hâli.\nKuruluştan çizime: Weigall önce dış açıları ve eksenleri, sonra giysiyi ve tonu çiziyor.");
head("1","Dört Adımda İnsan","Önce hareket, sonra gövde, en son giysi.");
{ const g=4,cw=(W-3*g)/4; ["a","b"].forEach((r,j)=>[1,2,3,4].forEach((n,i)=>FIT("l_"+r+n,M+i*(cw+g),92+j*56,cw,52)));
  [["1  çizgi","baş ve hareket"],["2  gövde","el ve ayak"],["3  hacim","kol, bacak kalınlaşır"],["4  giysi","birkaç kıvrım yeter"]].forEach((s,i)=>CAP(s[0],s[1],M+i*(cw+g)-1,151,cw+2));
  LBL("İKİ KUTU",M,168); T("göğüs ve kalça birbirine göre döner",M+24,168.1,100,{fs:8.5,c:G}); const f=["l_yumruk","l_dusun","l_it","l_tekme","l_kaz"], c5=W/5; f.forEach((k,i)=>FIT(k,M+i*c5+2,217,c5-4,42));
  LBL("KURULUŞTAN ÇİZİME",M,226); FIG("w_kur",M+26,281,49); FIG("w_bit",M+84,281,50); KEY([["dış açılar","en geniş üçgen"],["eksenler","omuz, bel, ağırlık"],["giysi, sonra ton",""]],M+124,238,14,54); }
CRED([LUTZ,WEI].join(" · "),285);

page("FÖY 1, alıştırma 1 · Oranı kur. Süre önerisi: 20 dk.\nÖnce 4. çizgiye kasığı koy, sonra dirsek ve dizi. Yüz, parmak, kıvrım yok.\nAlt bölüm: kol uzatılır, kalemle arkadaşın başı ölçülür, boya kaç kez sığdığı sayılır. Sonuçlar 7 ile 8 arasında çıkar; kalıbın gerçekte esnediğini görürler.");
head("1","Oranı Kur","Baş çizgileri hazır. Önce yarıyı bul.",1);
{ const g=4,cw=(W-3*g)/4,y0=47,u=22.5; ["önden","yandan","arkadan","yürürken"].forEach((t,i)=>{ const x=M+i*(cw+g); T(t,x,39.5,cw,{fs:9.5,b:1,al:"center"}); for(let j=0;j<=8;j++) L(x,y0+j*u,x+cw,y0+j*u,j===4?{lw:1}:{c:Lt,lw:.75,dash:j%8?1:0}); L(x+cw/2,y0,x+cw/2,y0+8*u,GHOST); });
  for(let j=1;j<=8;j++) T(String(j),M-5,y0+j*u-4,4,{fs:8,c:G});
  RULE(236); LBL("ÖLÇ",M,241); T("Kolunu uzat, kalemle arkadaşının başını ölç. Boyu kaç baş?",M+12,241.1,130,{fs:8.5,c:G});
  [0,1,2].forEach(i=>{ const x=M+i*61; T("ad",x,254,8,{fs:8.5,c:G}); L(x+7,257.5,x+36,257.5,{c:G,lw:.5}); L(x+39,257.5,x+48,257.5,{c:G,lw:.5}); T("baş",x+49,254,8,{fs:8.5,c:G}); T("ad",x,266,8,{fs:8.5,c:G}); L(x+7,269.5,x+36,269.5,{c:G,lw:.5}); L(x+39,269.5,x+48,269.5,{c:G,lw:.5}); T("baş",x+49,266,8,{fs:8.5,c:G}); }); }

page("FÖY 1, alıştırma 2 · Adım adım. Süre önerisi: 20 dk.\nİlk adım hazır. Silik çizginin üstünden giderek 2, 3 ve 4. adımı kurarlar. Son satırda silik çizgi yok: iskeleti kendileri taşır.");
head("1","Adım Adım","Birinci adım hazır, gerisi senin. Giysi bugünden olsun.",1);
{ const g=4,cw=(W-3*g)/4,h=74; ["1  çizgi","2  gövde","3  hacim","4  giysi"].forEach((t,i)=>T(t,M+i*(cw+g),39,cw,{fs:9.5,b:1,al:"center"}));
  ["a","b","c"].forEach((r,j)=>{ const y=45.5+j*(h+4); for(let i=0;i<4;i++){ const x=M+i*(cw+g); box(x,y,cw,h); if(i===0||j<2) FIG("l_"+r+"1",x+cw/2,y+h-5,h-12,{op:i?.16:1}); L(x+4,y+h-4.6,x+cw-4,y+h-4.6,{c:Lt,lw:.5}); } }); }
CRED(LUTZ);

page("FÖY 1, alıştırma 3 · Figür maketiyle ısınma. Süre önerisi: 15 dk; dersin en başında da yapılabilir.\nMaketi her turda yeni poza koyun. 30 sn: yalnızca hareket çizgisi. 1 dk: iki kutu ekle. 2 dk: hacim ve gölge.\nTek maket varsa ortaya koyun, herkes kendi açısından çizsin. Son pozda maketi alçağa koyup yukarıdan baktırın: 3. föye (plan) hazırlık.\nMaketin oranı insana uymaz, eklemleri kalındır; duruş için kullanıyoruz.");
head("1","Figür Maketiyle Isınma","Maket poz değiştirir, kalem durmaz.",1);
{ const R6=(n,y,h,g=4)=>{ const c=(W-(n-1)*g)/n; for(let i=0;i<n;i++) box(M+i*(c+g),y,c,h); };
  LBL("30 SANİYE",M,38.5); T("yalnızca hareket çizgisi",M+24,38.6,80,{fs:8.5,c:G}); R6(6,44,46);
  LBL("1 DAKİKA",M,96); T("+ iki kutu",M+22,96.1,80,{fs:8.5,c:G}); R6(4,101.5,62);
  LBL("2 DAKİKA",M,169.5); T("+ hacim ve gölge",M+22,169.6,80,{fs:8.5,c:G}); R6(2,175,104); }

/* ================= 2 · AYAKTA, YÜRÜYEN, OTURAN ================= */
page("FÖY 2, sayfa 1 · Ayakta ve yürürken. Süre önerisi: 12 dk.\nAğırlık çizgisi: boyun çukurundan dik inen çizgi taşıyan ayağa düşerse insan durur; çizgi ayağın dışına düşerse hareket başlar (Lutz, Leonardo'nun iki eskizi üzerinden anlatıyor).\nArkadan figür mimaride çok kullanışlı: yüz yok, seyirciyle birlikte mekâna bakar.\nYürüyüş: hızlandıkça gövde öne eğilir, adım uzar; karşı kol ve karşı bacak birlikte öne gider.");
head("2","Ayakta ve Yürürken","Ağırlık nereye basıyor?");
LBL("AĞIRLIK ÇİZGİSİ",M,38.5); FIG("l_agirlik1",M+28,105,60); FIG("l_agirlik2",M+82,105,60);
KEY([["boyun çukurundan aşağı","cetvelle dik bir çizgi"],["çizgi ayakta","insan duruyor"],["çizgi ayağın dışında","insan harekete geçiyor"]],M+122,53,17,56);
LBL("DÖRT YÖN",M,113); { const c=W/4; [["p_onsepet","önden","iki omuz, iki ayak"],["p_sepet","üç çeyrek","bir omuz yakın"],["p_yan","yandan","tek omuz, tek kol"],["p_sirt","arkadan","mekâna bakar"]].forEach((s,i)=>{ FIG(s[0],M+c*(i+.5),177,57); CAP(s[1],s[2],M+c*i,179.5,c); }); }
LBL("YÜRÜYÜŞ",M,195); { const c=W/5; ["l_a1","l_a4","l_b1","l_b4","p_yuru"].forEach((k,i)=>FIT(k,M+c*i+1,256,c-2,53)); CAP("yavaş","gövde dik",M,259,c*2); CAP("hızlı","gövde öne, adım uzun",M+c*2,259,c*2); CAP("yüklü","karşı kol, karşı bacak",M+c*4-3,259,c+6); }
CRED([LUTZ+" (Leonardo'dan)",PYNE].join(" · "));

page("FÖY 2, sayfa 2 · Otururken. Süre önerisi: 12 dk.\nOturan insan üç kırıktır: kalça, diz, bilek. Önce oturağın çizgisi (45 cm), sonra kalça, sonra gövde.\nÖlçüler yuvarlak: oturak 45, masa 75, oturan göz 120, oturan tepe 130–135, ayakta göz 160 cm. Tasarım standardı değil, çizim için akılda kalacak değerler (kaynaklar sınıf ortalamaları ve öğretim tabloları).\nOturan insan ayaktakinin yaklaşık dörtte üçüdür.");
head("2","Otururken","Önce oturağı çiz, insanı üstüne kur.");
LBL("ÜÇ ADIM",M,38.5); { const c=W/3; [["r_otur","1  çizgi","kalça, diz, bilek kırılır"],["l_masa","2  kutu","kalça oturağa tam basar"],["g_dantel","3  giysi","kumaş dizden dökülür"]].forEach((s,i)=>{ FIT(s[0],M+c*i+3,99,c-6,55); CAP(s[1],s[2],M+c*i,101.5,c); }); }
LBL("ÖLÇÜ",M,118); T("1:20",M+14,118.1,20,{fs:8.5,c:G});
{ const gy=213,s=50,x0=M+30,x1=M+150; [[1.6,"160","göz, ayakta"],[1.2,"120","göz, otururken"],[.75,"75","masa"],[.45,"45","oturak"]].forEach(q=>{ L(x0,gy-q[0]*s,x1,gy-q[0]*s,GHOST); T(q[1],M,gy-q[0]*s-2.3,10,{fs:10,b:1}); T(q[2],M+9,gy-q[0]*s-1.9,24,{fs:8.5,c:G}); });
  L(M,gy,PW-M,gy,{lw:1}); FIG("p_sirt",M+58,gy,1.75*s); FIG("l_masa",M+112,gy,1.33*s); CAP("oturan ≈ ¾","ayaktakinin boyu",M+142,gy-60,36,"left"); }
LBL("OTURMA BİÇİMLERİ",M,221); FIG("g_bank",M+33,272,38); FIG("g_iskemle",M+97,272,35); FIT("g_yerde",M+128,272,50,34); CAP("bank","",M+3,274.5,60); CAP("iskemle","",M+67,274.5,60); CAP("yer","",M+123,274.5,60);
CRED([RIM,LUTZ,PYNE].join(" · "),285);

page("FÖY 2, alıştırma 1 · Ayakta: bak, yanına çiz. Süre önerisi: 25 dk (figür başına 2 dk).\nKesikli çizgiler baş ve taban. Önce ağırlık çizgisi, sonra dört adım.\nGiysiler 200 yıllık: pozu ve kütleyi alıp bugünün giysisiyle çizsinler (sırt çantası, mont, telefon).");
head("2","Bak, Yanına Çiz: Ayakta","Pozu al, giysiyi bugüne çevir.",1);
{ const ks=["p_onsepet","p_sepet","p_sirt","p_yan","p_arka","p_dayan","p_yuru","p_kova","p_pelerin","p_baston","p_on","p_annecocuk"], cw=W/3,rh=60; ks.forEach((k,i)=>{ const x=M+(i%3)*cw,gy=94+Math.floor(i/3)*rh; FIT(k,x,gy,cw*.52,48); L(x+cw*.54,gy,x+cw-4,gy,{c:Lt}); L(x+cw*.54,gy-48,x+cw-4,gy-48,GHOST); }); }
CRED(PYNE);

page("FÖY 2, alıştırma 2 · Oturan ve eğilen: bak, altına çiz. Süre önerisi: 20 dk.\nÖnce oturağı ya da zemini çizdirin. Eğilen figürde ağırlık çizgisi iki ayağın arasına düşer.");
head("2","Bak, Altına Çiz: Oturan, Eğilen","Önce zemini ve oturağı çiz.",1);
{ const ks=["p_otur","g_dantel","g_iskemle","p_diz","p_egik","l_masa"], g=5,cw=(W-2*g)/3; ks.forEach((k,i)=>{ const x=M+(i%3)*(cw+g),y=40+Math.floor(i/3)*121; FIT(k,x+2,y+48,cw-4,46); box(x,y+52,cw,62); L(x+3,y+109,x+cw-3,y+109,{c:Lt,lw:.5}); }); }
CRED([PYNE,LUTZ].join(" · "));

page("FÖY 2, alıştırma 3 · Oturak hazır. Süre önerisi: 25 dk.\nMobilyalar 1:20 (45 cm oturak = 22,5 mm). Üst kesik çizgi ayaktaki boy (175 cm), alttaki oturan boy (133 cm).\nHer kutuda en az bir insan; merdiven ve bankta iki kişi denesinler. Mobilyaların ölçüleri standart ölçülere yakın, bu föy için çizildi.");
head("2","Oturak Hazır","İnsan otursun, yaslansın, beklesin. 1:20",1);
{ const g=5,cw=(W-2*g)/3,h=112,s=50,N=["sandalye","bank","basamak","yüksek tabure","koltuk","masa"]; const Q=(x,y,w,hh)=>R(x,y,w,hh,{lw:1});
  N.forEach((t,i)=>{ const x=M+(i%3)*(cw+g),y=39+Math.floor(i/3)*(h+8),gy=y+h-7; box(x,y,cw,h); T(t,x+2.5,y+2,40,{fs:9,b:1}); L(x,gy,x+cw,gy,{lw:1}); L(x+1,gy-1.75*s,x+cw-1,gy-1.75*s,GHOST); L(x+1,gy-1.33*s,x+cw-1,gy-1.33*s,GHOST); if(i===0){ T("ayakta",x+cw-14,gy-1.75*s-3.6,13,{fs:7,c:G,al:"right"}); T("oturan",x+cw-14,gy-1.33*s-3.6,13,{fs:7,c:G,al:"right"}); }
    const u=v=>v*s;
    if(i===0){ const a=x+17; Q(a,gy-u(.45),u(.44),1.4); L(a+1,gy-u(.45),a-3.2,gy-u(.88),{lw:1.5}); L(a+1,gy-u(.42),a-1,gy,{lw:1}); L(a+u(.42),gy-u(.42),a+u(.44),gy,{lw:1}); }
    if(i===1){ Q(x+5,gy-u(.45),cw-10,2.2); [10,cw-12].forEach(d=>Q(x+d,gy-u(.45)+2.2,2,u(.45)-2.2)); }
    if(i===2){ const r=.16*s,tt=.36*s*.62; PG([[x+6,gy],[x+6,gy-r],[x+6+tt,gy-r],[x+6+tt,gy-2*r],[x+6+2*tt,gy-2*r],[x+6+2*tt,gy-3*r],[x+6+3*tt,gy-3*r],[x+6+3*tt,gy-4*r],[x+cw,gy-4*r],[x+cw,gy]],{lw:1}); }
    if(i===3){ const a=x+13; Q(a,gy-u(.75),u(.34),1.6); L(a+2,gy-u(.72),a,gy,{lw:1}); L(a+u(.34)-2,gy-u(.72),a+u(.34),gy,{lw:1}); L(a+1,gy-u(.25),a+u(.34)-1,gy-u(.25),{lw:1}); Q(x+cw-20,gy-u(1.1),20,2); L(x+cw-14,gy-u(1.1)+2,x+cw-14,gy,{lw:1}); }
    if(i===4){ const a=x+9; PG([[a,gy-u(.85)],[a+u(.16),gy-u(.85)],[a+u(.24),gy-u(.42)],[a+u(.82),gy-u(.42)],[a+u(.82),gy-u(.08)],[a+u(.03),gy-u(.08)]],{lw:1}); L(a+3,gy-u(.08),a+3,gy,{lw:1}); L(a+u(.8),gy-u(.08),a+u(.8),gy,{lw:1}); }
    if(i===5){ const a=x+5; Q(a,gy-u(.45),u(.4),1.4); L(a+1,gy-u(.45),a-2,gy-u(.86),{lw:1.5}); L(a+1,gy-u(.42),a,gy,{lw:1}); L(a+u(.38),gy-u(.42),a+u(.4),gy,{lw:1}); Q(x+27,gy-u(.75),cw-27,1.6); L(x+32,gy-u(.75)+1.6,x+32,gy,{lw:1}); }
  }); }
/* ================= 3 · PLAN, GÖRÜNÜŞ, KESİT ================= */
page("FÖY 3, sayfa 1 · Plan ve görünüş. Süre önerisi: 12 dk.\nCousin'in levhası (16. yüzyıl) bugünkü teknik çizimin aynısı: üstte önden ve yandan görünüş, solda altta aynı insanın planı; çizgiler aynı noktaları bağlıyor.\nPlanda insan: önce omuz elipsi (45 cm), içine baş, sonra bakış yönünü veren ayaklar. Ölçek küçülünce daire ve nokta kalır.\nGeçiş ölçüleri yuvarlak: tek kişi yaklaşık 60 cm, yan yana iki kişi yaklaşık 120 cm.\nPlan sembolleri bu föy için çizildi.");
head("3","Plan ve Görünüş","Aynı insan, üç bakış.");
I("c_plan",M,39,124,96,{ax:0,ay:0});
KEY([["önden","üst sol"],["yandan","üst sağ"],["plan","alt sol: yukarıdan"],["çizgiler","aynı noktaları birleştirir"]],M+131,46,16,47);
LBL("PLANDA İNSAN",M,143); { const c=W/4,s=52,cy=167; PLAN("ayakta",M+c*.5,cy,s); PLAN("yuruyen",M+c*1.5,cy,s); PLAN("oturan",M+c*2.5,cy-11,s); SADE(M+c*3.35,cy,s*.8); DOT(M+c*3.82,cy,1.1);
  L(M+c*.5-.235*s,cy-11,M+c*.5+.235*s,cy-11,{c:G,lw:.5}); [-1,1].forEach(q=>L(M+c*.5+q*.235*s,cy-12.2,M+c*.5+q*.235*s,cy-9.8,{c:G,lw:.5})); T("45 cm",M+c*.5-10,cy-16,20,{fs:8.5,c:G,al:"center"});
  [["ayakta","omuz, baş, ayak ucu"],["yürüyen","bir ayak önde"],["oturan","uyluk öne uzar"],["sade","daire, sonra nokta"]].forEach((q,i)=>CAP(q[0],q[1],M+c*i,197,c)); }
LBL("GEÇİŞ",M,213); T("1:20",M+16,213.1,20,{fs:8.5,c:G}); { const s=50,y0=222,y1=264,wl=(x)=>R(x,y0,2.4,y1-y0,{fill:K,lw:.25});
  const a=M+22; wl(a-2.4); wl(a+.6*s); PLAN("yuruyen",a+.3*s,y0+20,s); T("60 cm",a-5,y1+2,40,{fs:10,b:1,al:"center"});
  const b=M+82; wl(b-2.4); wl(b+1.2*s); PLAN("yuruyen",b+.31*s,y0+20,s); PLAN("yuruyen",b+.89*s,y0+22,s,Math.PI); T("120 cm",b+10,y1+2,40,{fs:10,b:1,al:"center"});
  KEY([["tek kişi",""],["iki kişi","yan yana, karşılıklı"]],M+148,232,12,32); }
T("Levha: Jean Cousin, L'art de dessiner, 16. yüzyıl",M,284,W,{fs:7,c:G});

page("FÖY 3, sayfa 2 · Ölçek ve kesit. Süre önerisi: 12 dk.\nMerdiven gerçek ölçekte: 175 cm insan 1:20'de 8,75 cm, 1:50'de 3,5 cm, 1:100'de 1,75 cm, 1:200'de 0,9 cm. PDF'i %100 basın.\nKesitte insan kesilmez: kesim çizgisi kalın, insan ince çizgi ya da siluet. Ayaklar döşemeye basar; arkadakiler açık tonda.\nKesit bu föy için kurgulandı, figürler Pyne'dan.");
head("3","Ölçek ve Kesit","Ölçek küçüldükçe insan sadeleşir.");
LBL("ÖLÇEK MERDİVENİ",M,38.5); T("gerçek ölçekte",M+37,38.6,40,{fs:8.5,c:G});
{ const gy=133; L(M,gy,PW-M,gy,{lw:1}); FIG("p_sirt",M+26,gy,87.5); FIG("p_sirt_sil",M+82,gy,35); FIG("p_sirt_sil",M+124,gy,17.5); LD(M+160,gy,8.75,1);
  [[26,20,"1:20","çizgi ve giysi"],[82,50,"1:50","siluet"],[124,100,"1:100","küçük siluet"],[160,200,"1:200","çizgi ve nokta"]].forEach(q=>{ const s=1000/q[1],y=149; if(q[1]===20) PLAN("ayakta",M+q[0],y,s); else if(q[1]===50) PLAN("ayakta",M+q[0],y,s,0,{lw:.5}); else if(q[1]===100) SADE(M+q[0],y,s,.75); else DOT(M+q[0],y,1.1); CAP(q[2],q[3],M+q[0]-20,162.5,40); }); }
LBL("KESİTTE İNSAN",M,180); T("1:50",M+34,180.1,20,{fs:8.5,c:G});
{ const s=20,x0=M+2,x1=PW-M-2,gy=261,cy=gy-3.2*s; R(x0-2,gy,x1-x0+4,5,{fill:K}); R(x0-2,cy-5,x1-x0+4,5,{fill:K}); R(x0-2,cy,4,gy-cy,{fill:K}); 
  FIG("p_annecocuk_sil",x0+84,gy,35,{op:.28}); FIG("p_dayan_sil",x0+106,gy,35,{op:.28}); FIG("p_sirt",x0+28,gy,35); FIG("p_onsepet",x0+58,gy,35); FIG("l_masa",x0+136,gy,26.6); L(x0+158,gy,x0+158,cy,{lw:1}); FIG("p_yan_sil",x0+166,gy,35,{op:.28});
  T("kesim çizgisi kalın",M,269,44,{fs:9,b:1}); T("insan kesilmez, ayakları döşemede",M+44,269,60,{fs:9,b:1}); T("arkadakiler açık ton",M+110,269,50,{fs:9,b:1}); }
CRED([PYNE,LUTZ].join(" · "));

page("FÖY 3, alıştırma 1 · Planda yaşam. Süre önerisi: 25 dk.\nÜst sıra: sembolü dene. Alt: 1:50 plan (20 mm = 1 m), omuz 9 mm.\nBakılacaklar: insanlar mobilyaya göre dönmüş mü, geçişler açık mı, hepsi aynı dilde mi? Hareketi okla gösterirler.\nPlan bu föy için kurgulandı.");
head("3","Planda Yaşam","Odada sekiz kişi var. Herkes bir şey yapıyor.",1);
LBL("DENE",M,38.5); { const g=4,cw=(W-3*g)/4; ["ayakta","yuruyen","oturan","iki"].forEach((t,i)=>{ const x=M+i*(cw+g); box(x,44,cw,26); const s=30; if(t==="iki"){ PLAN("ayakta",x+9,52,s*.8); PLAN("ayakta",x+9,63,s*.8,Math.PI); } else PLAN(t,x+10,t==="oturan"?49.5:57,t==="oturan"?24:s*.9); L(x+20.5,46,x+20.5,68,{c:Lt,lw:.5}); T(["ayakta","yürüyen","oturan","konuşan"][i],x,71.5,cw,{fs:9,b:1,al:"center"}); }); }
LBL("ODA  1:50",M,80);
{ const s=20,x=M,y=86,w=W,h=130,t=4; const WL=(a,b,c,d)=>R(a,b,c,d,{fill:K,lw:.25});
  WL(x,y,w,t); WL(x,y,t,h); WL(x,y+h-t,54,t); WL(x+54+18,y+h-t,w-72,t); WL(x+w-t,y,t,34); WL(x+w-t,y+96,t,h-96); [0,1.2,2.4].forEach(d=>L(x+w-t+.6+d,y+34,x+w-t+.6+d,y+96,{lw:.5}));
  L(x+54,y+h-t,x+54,y+h-t-18,{lw:1}); { const pts=[]; for(let i=0;i<=12;i++){ const a=-Math.PI/2+i/12*Math.PI/2; pts.push([x+54+18*Math.cos(a),y+h-t+18*Math.sin(a)]); } for(let i=0;i<12;i++) L(pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],{lw:.5,c:G}); }
  const tx=x+92,ty=y+28; R(tx,ty,36,18,{lw:1}); [[4,-10.5],[23,-10.5],[4,19.5],[23,19.5]].forEach(q=>R(tx+q[0],ty+q[1],9,9,{lw:.75})); [[-10.5,4.5],[37.5,4.5]].forEach(q=>R(tx+q[0],ty+q[1],9,9,{lw:.75}));
  R(x+t+1,y+30,17,42,{lw:1}); R(x+t+1,y+30,5,42,{lw:.75}); R(x+t+28,y+42,10,20,{lw:.75}); R(x+w-t-13,y+48,12,34,{lw:.75}); T("pencere önü",x+w-t-34,y+62.5,20,{fs:7,c:G,al:"right"}); R(x+t+1,y+h-t-13,34,12,{lw:.75}); T("tezgâh",x+t+3,y+h-t-9,20,{fs:7,c:G}); R(x+104,y+h-t-9,52,8,{lw:.75}); T("raf",x+106,y+h-t-7,20,{fs:7,c:G}); T("koltuk",x+t+20,y+74,20,{fs:7,c:G}); T("masa",tx+13,ty+7,20,{fs:7,c:G});
  L(x,y+h+5,x+20,y+h+5,{lw:1.5}); L(x+20,y+h+5,x+40,y+h+5,{lw:1.5,c:Lt}); [0,20,40].forEach(q=>L(x+q,y+h+3.8,x+q,y+h+6.2,{lw:.75})); T("0",x-1,y+h+7,6,{fs:8,c:G}); T("1",x+19,y+h+7,6,{fs:8,c:G}); T("2 m",x+37,y+h+7,10,{fs:8,c:G}); }
{ const y=233; [["4","masada, sohbet ediyor"],["2","koltukta"],["1","pencere önünde"],["1","kapıdan giriyor"]].forEach((q,i)=>{ const x=M+(i%2)*92,yy=y+Math.floor(i/2)*9; T(q[0],x,yy,6,{fs:12,b:1}); T(q[1],x+7,yy+.6,70,{fs:9.5}); }); T("Yürüyenin yolunu kesik çizgi ve okla göster.",M,y+20,W,{fs:9,c:G}); }

page("FÖY 3, alıştırma 2 · Kesitte yaşam ve dört ölçek. Süre önerisi: 30 dk.\nKesit 1:50: 175 cm insan 35 mm. Örnek siluet ölçü için. Basamaktaki insanın ayağı basamağa basar; üst kattakiler korkuluğun arkasında.\nDört ölçek: aynı pozu dört boyda çizerken neyi bıraktıklarını sorun.");
head("3","Kesitte Yaşam","İki kat, yedi kişi: oturan, çıkan, yaslanan, bekleyen.",1);
LBL("KESİT  1:50",M,38.5);
{ const s=20,x=M,w=W,g0=176,h1=g0-3*s,sl=5,g1=h1-sl,top=g1-2.8*s; R(x,g0,w,5,{fill:K}); R(x+105,h1-sl,w-105,sl,{fill:K}); R(x,top-5,w,5,{fill:K}); R(x,top,4,g0-top,{fill:K});
  const n=18,r=(g0-g1)/n,t=.265*s, X0=x+105-n*t; const pts=[[X0,g0]]; for(let i=0;i<n;i++){ pts.push([X0+i*t,g0-(i+1)*r]); pts.push([X0+(i+1)*t,g0-(i+1)*r]); } for(let i=0;i<pts.length-1;i++) L(pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],{lw:1.25}); L(X0+t*1.2,g0,X0+n*t,g1+sl,{lw:.75});
  L(x+106,g1-1*s,x+134,g1-1*s,{lw:1}); for(let i=0;i<=7;i++) L(x+106+i*4,g1,x+106+i*4,g1-1*s,{lw:.35,c:G});
  const tx=x+121; R(tx,g0-.75*s,30,1.2,{lw:.75}); L(tx+3,g0-.75*s+1.2,tx+3,g0,{lw:.75}); L(tx+27,g0-.75*s+1.2,tx+27,g0,{lw:.75}); [[-10,1],[32,-1]].forEach(q=>{ R(tx+q[0],g0-.45*s,8,.9,{lw:.75}); const bx=q[1]>0?tx+q[0]:tx+q[0]+8; L(bx,g0-.45*s,bx-q[1]*1.2,g0-.88*s,{lw:.9}); L(tx+q[0]+1,g0-.45*s+1,tx+q[0]+1,g0,{lw:.5}); L(tx+q[0]+7,g0-.45*s+1,tx+q[0]+7,g0,{lw:.5}); });
  R(x+w-40,g1-.45*s,30,1.2,{lw:.75}); L(x+w-37,g1-.45*s+1.2,x+w-37,g1,{lw:.75}); L(x+w-13,g1-.45*s+1.2,x+w-13,g1,{lw:.75});
  FIG("p_sirt_sil",x+w-8,g0,35,{op:.3}); T("1,75 m",x+w-16,g0-39,16,{fs:7,c:G,al:"center"}); }
LBL("AYNI İNSAN, DÖRT ÖLÇEK",M,186); { const gy=282; L(M,gy,PW-M,gy,{lw:1}); [[24,87.5,"1:20",42],[82,35,"1:50",30],[126,17.5,"1:100",24],[162,8.75,"1:200",20]].forEach(q=>{ L(M+q[0]-q[3]/2,gy-q[1],M+q[0]+q[3]/2,gy-q[1],GHOST); T(q[2],M+q[0]-10,gy+1.6,20,{fs:9.5,b:1,al:"center"}); }); }

/* ================= 4 · PERSPEKTİFTE İNSAN ================= */
page("FÖY 4, sayfa 1 · Göz hizası. Süre önerisi: 12 dk.\nKural: bakan ayaktaysa, düz zeminde ayakta duran herkesin gözü ufuktadır; uzakta da yakında da. İki istisna: çocuk ve yüksekte (ya da çukurda) duran.\nStorey'nin üç resmi: ufuk başların üstünde (yüksekten bakış), baş hizasında (ayakta), bel hizasında (alçaktan). Ufuk hep bakanın gözüdür.\nKot değişince her kotun kendi boy çizgisi kurulur; ufuk değişmez.\nÜstteki çizim sizin gönderdiğiniz görsel; künyesi eklenmeli.");
head("4","Göz Hizası","Ufuk çizgisi, bakanın gözüdür.");
LBL("KURAL",M,38.5); I("u_kural",M,43,112,78,{ax:0,ay:0}); KEY([["gözler ufukta","yakında da, uzakta da"],["ayaklar farklı","yakın aşağıda, uzak yukarıda"],["çocuk altta","birinci istisna"],["yüksekte duran üstte","ikinci istisna"]],M+120,50,17,58);
LBL("BAKAN YÜKSELİR, ALÇALIR",M,128); { const g=4,cw=(W-2*g)/3; [["s_yukari","yüksekten","ufuk başların üstünde"],["s_hiza","ayakta","ufuk baş hizasında"],["s_alcak","alçaktan","ufuk bel hizasında"]].forEach((s,i)=>{ const x=M+i*(cw+g); I(s[0],x,133.5,cw,41,{ay:1}); CAP(s[1],s[2],x,177,cw); }); }
LBL("KOT DEĞİŞİRSE",M,194); I("s_kot",M,200,122,62,{ax:0,ay:0}); KEY([["ufuk aynı kalır",""],["boy o kotta ölçülür","merdiven, balkon, çukur"]],M+130,214,15,48);
T("Alttaki çizimler: "+STO,M,284,W,{fs:7,c:G});

page("FÖY 4, sayfa 2 · Boyu bulmak. Süre önerisi: 12 dk.\nBir figürün ayağından ve başından aynı kaçış noktasına iki çizgi çek: bu iki çizginin arası her uzaklıkta insan boyudur. Yana taşımak için yatay çizgi yeter.\nEn hızlı yol: ayağı koy, gözü ufka değdir, aradaki boyu çiz.\nAynı uzaklıkta: oturanın gözü 40 cm aşağıda, basamaktakinin gözü basamak kadar yukarıda.\nUzaklaştıkça çizgi, siluet, nokta.");
head("4","Boyu Bulmak","Bir kişinin boyu, herkesin boyudur.");
const EF=.94;                               // göz yüksekliği / boy
LBL("BİR FİGÜRDEN HEPSİNE",M,38.5);
{ const hz=58,H0=72,vx=M+118,x0=M+24; L(M,hz,PW-M,hz,{lw:1}); const pos=(n,x)=>({H:H0/n,gy:hz+H0*EF/n,x}); const near=pos(1,x0); L(x0,near.gy,vx,hz,GHOST); L(x0,near.gy-near.H,vx,hz,GHOST);
  const A=[["p_onsepet_d",3.6,null],["p_annecocuk_d",2.5,M+168],["p_dayan_d",2.5,null],["p_sepet_d",1.65,null],["p_arka_d",1.65,M+145]]; A.forEach(q=>{ const p=pos(q[1],0); const xx=q[2]??(vx+(x0-vx)/q[1]); if(q[2]) { L(vx+(x0-vx)/q[1],p.gy,q[2],p.gy,GHOST); } FIG(q[0],xx,p.gy,p.H); });
  FIG("p_sirt_d",x0,near.gy,near.H); DOT(vx,hz,.7); T("ufuk",PW-M-20,hz-5,20,{fs:8.5,b:1,al:"right"}); T("ayağı koy, gözü ufka değdir",M+48,near.gy-4,80,{fs:9,b:1}); }
LBL("AYNI UZAKLIKTA",M,136); { const s=30,gy=199,hz=gy-1.6*s; L(M,gy,PW-M,gy,{lw:1}); L(M,hz,PW-M,hz,{lw:1}); T("ufuk",PW-M-20,hz-5,20,{fs:8.5,b:1,al:"right"}); FIG("p_sirt_d",M+18,gy,1.6*s/EF); FIG("l_masa",M+56,gy,1.33*s); FIG("p_annecocuk_d",M+98,gy,1.6*s/EF); R(M+120,gy-.45*s,38,.45*s,{lw:1,fill:"FFFFFF"}); FIG("p_onsepet_d",M+138,gy-.45*s,1.6*s/EF);
  [["ayakta","gözü ufukta",18],["oturan","gözü ufkun altında",56],["çocuk","ufkun çok altında",98],["basamakta","ufkun üstünde",139]].forEach(q=>CAP(q[0],q[1],M+q[2]-20,201.5,40)); }
LBL("UZAKLAŞTIKÇA SADELEŞİR",M,217); { const gy=270; FIG("p_sepet",M+30,gy,46); FIG("p_sepet_sil",M+88,gy,22); FIG("p_yan_sil",M+97,gy,22); [0,2.6,6].forEach(d=>LD(M+142+d,gy,8,.9)); L(M,gy,PW-M,gy,{c:Lt}); [["yakın","çizgi, giysi, gölge",30],["orta","siluet",92],["uzak","çizgi ve nokta",145]].forEach(q=>CAP(q[0],q[1],M+q[2]-25,gy+2,50)); }
CRED([PYNE,LUTZ].join(" · "),285);

page("FÖY 4, alıştırma 1 · Ufuk şeridi. Süre önerisi: 25 dk.\nHer şeritte bakanın göz yüksekliği farklı, ilk figür hazır. Noktalar ayakların yeri; boyu ufuk belirler:\nayakta 1,6 m: gözler ufukta · otururken 1,2 m: ufuk göğüste · merdivenden 3,2 m: ayaktan ufka uzaklık, göz yüksekliğinin iki katı · yerden 0,5 m: ufuk dizde.\nSunumdaki 'göz yüksekliği değişirse' slaytının alıştırması.");
head("4","Ufuk Şeridi","Noktalar ayakların yeri. Boyu ufuk söyler.",1);
[["ayakta bakıyor","göz 1,6 m · gözler ufukta",1.6,8,24],["oturarak bakıyor","göz 1,2 m · ufuk göğüste",1.2,17,23.5],["merdivenden bakıyor","göz 3,2 m · başlar ufkun altında",3.2,5,13],["yerden bakıyor","göz 0,5 m · ufuk dizde",.5,34,21]].forEach((q,i)=>{ const y=45.5+i*60,h=50,hz=y+q[3]; T(q[0],M,y-6,50,{fs:9.5,b:1}); T(q[1],M+42,y-5.6,80,{fs:8.5,c:G}); R(M,y,W,h,{lw:1}); L(M,hz,PW-M,hz,{lw:.75,c:G});
  const s=q[4]; FIG(["p_sirt","p_onsepet","p_sepet","p_dayan"][i]+"_d",M+17,hz+q[2]*s,1.6*s/EF); [[42,.72],[66,.45],[88,.85],[112,.3],[132,.55],[158,.95]].forEach(p=>DOT(M+p[0],hz+q[2]*s*p[1],.6)); });
CRED(PYNE,285.5);

page("FÖY 4, alıştırma 2 · Mekâna yerleştir. Süre önerisi: 30 dk.\nPerspektif hesapla kuruldu: salon 8 m geniş, 4,5 m yüksek; karolar 1 m; göz 1,6 m, bakan salonun ön kenarından 4 m geride; bank 45 cm; arkadaki platform 45 cm.\nÖnce planda yerleri işaretlesinler, sonra aynı karoya perspektifte ayağı koysunlar. Örnek siluet ölçü için.\nBakılacaklar: gözler ufukta mı, oturanlar aşağıda mı, platformdakiler yukarıda mı?");
head("4","Mekâna Yerleştir","Önce planda işaretle, sonra aynı karoda çiz.",1);
function clip(x1,y1,x2,y2,r){ let t0=0,t1=1; const dx=x2-x1,dy=y2-y1; for(const [p,q] of [[-dx,x1-r[0]],[dx,r[2]-x1],[-dy,y1-r[1]],[dy,r[3]-y1]]){ if(Math.abs(p)<1e-9){ if(q<0) return null; } else { const t=q/p; if(p<0){ if(t>t1) return null; if(t>t0) t0=t; } else { if(t<t0) return null; if(t<t1) t1=t; } } } return [x1+t0*dx,y1+t0*dy,x1+t1*dx,y1+t1*dy]; }
function CAM(cx,hz,f,eye,r){ const p=(x,y,z)=>[cx+f*x/z,hz-f*(y-eye)/z]; return {p,s:z=>f/z,l:(a,b,o)=>{ const A=p(...a),B=p(...b),c=clip(A[0],A[1],B[0],B[1],r); if(c) L(c[0],c[1],c[2],c[3],o); }}; }
{ const y0=40,h=118,f=106,hz=y0+74; R(M,y0,W,h,{lw:1}); const C=CAM(PW/2,hz,f,1.6,[M,y0,PW-M,y0+h]), Z0=3.6,Z1=14,H=4.5,X=4; const g={c:Lt,lw:.5},k={lw:.75};
  for(let x=-X;x<=X;x++) C.l([x,0,Z0],[x,0,12],g); for(let z=5;z<=12;z++) C.l([-X,0,z],[X,0,z],g);
  C.l([-X,0,Z0],[-X,0,12],k); C.l([X,0,Z0],[X,0,12],k); C.l([-X,H,Z0],[-X,H,Z1],k); C.l([X,H,Z0],[X,H,Z1],k); [[-X,X]].forEach(()=>{ C.l([-X,H,Z1],[X,H,Z1],k); C.l([-X,.45,Z1],[X,.45,Z1],k); C.l([-X,.45,Z1],[-X,H,Z1],k); C.l([X,.45,Z1],[X,H,Z1],k); });
  /* platform */ C.l([-X,.45,12],[X,.45,12],k); C.l([-X,0,12],[X,0,12],k); C.l([-X,.45,12],[-X,.45,Z1],k); C.l([X,.45,12],[X,.45,Z1],k); 
  /* arka açıklık */ C.l([-1.5,.45,Z1],[-1.5,2.9,Z1],k); C.l([1.5,.45,Z1],[1.5,2.9,Z1],k); C.l([-1.5,2.9,Z1],[1.5,2.9,Z1],k);
  /* sol duvarda kapı */ [[7,8.2]].forEach(d=>{ C.l([-X,0,d[0]],[-X,2.2,d[0]],k); C.l([-X,0,d[1]],[-X,2.2,d[1]],k); C.l([-X,2.2,d[0]],[-X,2.2,d[1]],k); });
  /* bank sağ */ const b=[3.1,3.6,6,9.5]; const bp=(x,y,z)=>C.p(x,y,z); PG([bp(b[0],.45,b[2]),bp(b[1],.45,b[2]),bp(b[1],.45,b[3]),bp(b[0],.45,b[3])],{fill:"FFFFFF"}); PG([bp(b[0],0,b[2]),bp(b[0],.45,b[2]),bp(b[0],.45,b[3]),bp(b[0],0,b[3])],{fill:"ECEEF0"}); PG([bp(b[0],0,b[2]),bp(b[1],0,b[2]),bp(b[1],.45,b[2]),bp(b[0],.45,b[2])],{fill:"FFFFFF"});
  L(M,hz,PW-M,hz,GHOST); T("ufuk",M+2,hz-4.4,14,{fs:8,c:G}); const q=C.p(-2.5,0,5.5); FIG("p_sirt_sil",q[0],q[1],1.7*C.s(5.5),{op:.3}); }
LBL("PLAN  1:100",M,165); { const s=10,x=M+13,y=171,w=100,h=80; R(x,y,w,h,{lw:2}); for(let i=1;i<8;i++) L(x+i*s,y,x+i*s,y+h,{c:Lt,lw:.5}); for(let i=1;i<8;i++) L(x,y+i*s,x+w,y+i*s,{c:Lt,lw:.5}); R(x+80,y,20,h,{lw:1,fill:"ECEEF0"}); T("platform",x+81,y+2,18,{fs:7,c:G}); R(x+20,y+h-9,35,5,{lw:1,fill:"FFFFFF"}); T("bank",x+21,y+h-8.4,14,{fs:7,c:G}); L(x+30,y,x+42,y,{c:"FFFFFF",lw:2.5}); T("kapı",x+31,y+1.5,12,{fs:7,c:G});
  PG([[x-5,y+38],[x-5,y+42],[x-1.6,y+40]],{fill:K,lw:.25}); T("bakış",x-12,y+43,12,{fs:7,c:G}); PLAN("ayakta",x+15,y+15,s,Math.PI*1.5,{lw:.4});
  KEY([["10 kişi","tek dil"],["2 ikili, 1 üçlü","konuşuyor, bakıyor"],["2 oturan","bankta"],["1 kişi platformda",""]],M+124,177,16,54); }
CRED(PYNE);
/* ================= 5 · İNSAN GRUBU ================= */
page("FÖY 5, sayfa 1 · İnsan grubu. Süre önerisi: 12 dk.\nGrubu tek kütle gibi çiz: önce dış siluet, sonra başların yeri, sonra bir iki iç çizgi. Boylar karışsın, biri sırtını dönsün, araya küçük boşluk koy.\nMesafeler: Edward T. Hall'un ölçüleri yaklaşık: samimi 0,45 m'ye, kişisel 1,2 m'ye, sosyal 3,6 m'ye kadar. Kültüre göre değişir; planda insanların ilişkisini aradaki boşluk anlatır.");
head("5","İnsan Grubu","Grup, tek tek insan değil, tek bir kütledir.");
LBL("KÜME",M,38.5); { const ks=[["g_iki","ikili","yan yana"],["g_ucadam","üçlü","biri sırtını döner"],["g_goster","konuşan","kol yön gösterir"],["g_anne","aile","boylar karışır"]], c=W/4; ks.forEach((k,i)=>{ FIT(k[0],M+c*i+2,90,c-4,46); CAP(k[1],k[2],M+c*i,92.5,c); }); }
LBL("ÇİZİM, SİLUET, İŞARET",M,109); { FIG("g_bank",M+32,155,35); FIG("g_bank_sil",M+102,155,35); const gy=155; [[146,24],[151,33],[158,27],[161.5,27],[169,26]].forEach(q=>LD(M+q[0],gy,q[1]*.6,1)); L(M+142,gy,M+174,gy,{c:Lt}); L(M+155,gy-6,M+173,gy-6,{lw:1}); [["çizim","yakın",36],["siluet","orta uzaklık",104],["işaret","uzak, küçük ölçek",158]].forEach(q=>CAP(q[0],q[1],M+q[2]-25,157.5,50)); }
LBL("KURAL",M,174); { const c=W/4; [["üst üste bindir","birbirini örtsünler"],["boyları karıştır","oturan, çocuk, uzun"],["birbirine çevir","sırt da görünsün"],["boşluk bırak","aradan mekân görünsün"]].forEach((q,i)=>CAP(q[0],q[1],M+c*i,180,c-2,"left")); }
LBL("MESAFE",M,197); T("planda, 1:50",M+20,197.1,40,{fs:8.5,c:G}); { const s=20; [["samimi","0,45 m",.45,M+20],["kişisel","1,2 m",1.2,M+62],["sosyal","3,6 m",3.6,M+134]].forEach(q=>{ const x=q[3],y=215; const d=q[2]*s/2; PLAN("ayakta",x-d,y,s,-Math.PI/2,{lw:.5}); PLAN("ayakta",x+d,y,s,Math.PI/2,{lw:.5}); L(x-d,y+9,x+d,y+9,{c:G,lw:.5}); [-1,1].forEach(z=>L(x+z*d,y+7.8,x+z*d,y+10.2,{c:G,lw:.5})); CAP(q[0],q[1]+" kadar",x-22,y+13,44); });
  [[M+32,257],[M+88,257],[M+146,257]].forEach((q,i)=>{ if(i===0) for(let k=0;k<7;k++) PLAN("ayakta",q[0]-26+k*9.5,q[1],14,-Math.PI/2,{lw:.4}); if(i===1) for(let k=0;k<6;k++){ const a=k/6*6.283; PLAN("ayakta",q[0]+11*Math.cos(a),q[1]+11*Math.sin(a)*.95,14,a+Math.PI/2,{lw:.4}); } if(i===2) for(let k=0;k<8;k++) PLAN("yuruyen",q[0]-28+k*7.7,q[1]+[0,5,-4,3,-6,1,6,-2][k],14,k%3===1?Math.PI/2:-Math.PI/2,{lw:.4}); });
  CAP("kuyruk","",M+7,273,50); CAP("halka","",M+63,273,50); CAP("akış","",M+121,273,50); }
CRED(PYNE,285);

page("FÖY 5, alıştırma 1 · Grubu tamamla. Süre önerisi: 25 dk.\nÜst: yanına, arkasına ya da önüne birini ekle; ilişki kursunlar. Orta: siluetin içine en az çizgiyle insanları ayır. Alt: kümeyi önce dış siluetle kur.");
head("5","Grubu Tamamla","Kimse yalnız kalmasın.",1);
{ const g=4,cw=(W-3*g)/4; LBL("YANINA BİRİNİ EKLE",M,38.5); ["p_sirt","p_sepet","p_yan","p_otur"].forEach((k,i)=>{ const x=M+i*(cw+g); box(x,44,cw,68); FIG(k,x+(i===3?17:12),107,i===3?42:54); L(x+3,107,x+cw-3,107,{c:Lt,lw:.5}); });
  LBL("SİLUETİN İÇİNİ ÇİZ",M,118); const c3=(W-2*g)/3; ["g_goster","g_yerde","g_anne"].forEach((k,i)=>{ const x=M+i*(c3+g); box(x,123.5,c3,66); FIT(k+"_sil",x+3,185,c3-6,56,{op:.2}); });
  LBL("KÜMEYİ KUR",M,195.5); ["ikili, konuşuyor","dört kişi, biri oturuyor","bekleyenler"].forEach((t,i)=>{ const x=M+i*(c3+g); box(x,201,c3,74); T(t,x,277,c3,{fs:9,b:1,al:"center"}); L(x+3,269,x+c3-3,269,{c:Lt,lw:.5}); }); }
CRED(PYNE);

page("FÖY 5, alıştırma 2 · Kalabalık. Süre önerisi: 30 dk.\nPerspektif: önde iki üç çizili insan, ortada siluet kümeleri, geride çizgi ve nokta. Başlar ufukta kalır, kalabalık ufuk boyunca bir şerit olur.\nMeydan 1:200: insan 2–2,5 mm nokta. Kalabalık eşit dağılmaz: kenarda, gölgede, oturulacak yerde toplanır; ortadan akar.\nMeydan planı bu föy için kurgulandı.");
head("5","Kalabalık","Yakında insan, uzakta nokta.",1);
LBL("PERSPEKTİFTE",M,38.5); { const y=44,h=90,hz=y+28; R(M,y,W,h,{lw:1}); L(M,hz,PW-M,hz,{c:G}); [-3.2,-1.4,0,1.4,3.2].forEach(k=>{ const c=clip(PW/2,hz,PW/2+k*60,y+h,[M,y,PW-M,y+h]); L(...c,{c:Lt,lw:.5}); }); [.12,.22,.4,.72].forEach(k=>L(M,hz+k*62,PW-M,hz+k*62,{c:Lt,lw:.5}));
  FIG("p_kova_d",M+24,hz+50,50/EF); FIG("p_onsepet_sil",M+66,hz+17,17/EF); FIG("p_sirt_sil",M+72,hz+17.6,17.6/EF); [[104,5],[106.5,5.2],[110,4.8],[113,5.4],[121,5]].forEach(q=>LD(M+q[0],hz+q[1],q[1]/EF,.8));
  T("yakın: 3 kişi, çizili     orta: 3 küme, siluet     uzak: 20 kişi, çizgi ve nokta",M,136,W,{fs:9}); }
LBL("MEYDANDA  1:200",M,147); { const x=M,y=153,w=W,h=104; R(x,y,w,h,{lw:.75,c:Lt}); const B=(a,b,c,d,t)=>{ R(x+a,y+b,c,d,{lw:1.75,fill:"ECEEF0"}); if(t) T(t,x+a+2,y+b+2,c-3,{fs:8,c:G}); }; B(0,0,70,20,"kafe"); B(84,0,94,14,"kütüphane"); B(0,72,24,32,"dükkân"); B(150,60,28,44,"müze");
  E(x+92,y+52,13,13,{lw:1}); E(x+92,y+52,9.5,9.5,{lw:.5,c:G}); T("havuz",x+82,y+50.4,20,{fs:7.5,c:G,al:"center"}); [8,20,32,44,56].forEach(d=>{ E(x+d,y+27,1.9,1.9,{lw:.6}); E(x+d+5,y+34,1.9,1.9,{lw:.6}); }); R(x+58,y+88,44,2.5,{lw:.75}); T("bank",x+58,y+91.5,20,{fs:7.5,c:G}); R(x+112,y+88,18,4,{lw:.75}); T("durak",x+112,y+93,20,{fs:7.5,c:G});
  L(x+127,y+14,x+127,y+14,{}); T("kapı",x+122,y+8.5,14,{fs:7,c:G}); L(x+122,y+14,x+132,y+14,{c:"FFFFFF",lw:2.5}); [[36,60],[40,57],[43,61]].forEach(q=>DOT(x+q[0],y+q[1],1.1));
  L(x,y+h+4,x+25,y+h+4,{lw:1.5}); L(x+25,y+h+4,x+50,y+h+4,{lw:1.5,c:Lt}); [0,25,50].forEach(q=>L(x+q,y+h+2.8,x+q,y+h+5.2,{lw:.75})); T("0",x-1,y+h+6,6,{fs:8,c:G}); T("5",x+24,y+h+6,6,{fs:8,c:G}); T("10 m",x+47,y+h+6,12,{fs:8,c:G});
  T("kafede 14 · kapıda kuyruk 8 · havuz çevresinde 10",x+70,y+h+2.5,w-70,{fs:9,al:"right"}); T("durakta 5 · müzeye doğru akış 15",x+70,y+h+7.5,w-70,{fs:9,al:"right"}); }
CRED(PYNE,281);

/* ================= 6 · MİMARIN İNSANI ================= */
page("FÖY 6, sayfa 1 · Mimarın insanı. Süre önerisi: 10 dk.\nAynı figürün altı dili: ayrıntı azaldıkça ölçek ve duruş kalır. Bir çizimde tek dil kullanılır.\nMimarların figürleri imza gibidir. Meredith ve Sample'ın 'An Unfinished Encyclopedia of Scale Figures without Architecture' kitabı (MIT Press) yaklaşık 250 tasarımcının binden fazla insan figürünü topluyor; derse götürmek için iyi bir kaynak.\nSon üç kural Ching'in Architectural Graphics önerileriyle uyumlu: figür mekânın ölçeğine ve etkinliğine uysun, önemli yeri örtmesin, dikkati çalmasın.\nMimar figürleri sizin gönderdiğiniz görseller; künyeleri eklenmeli.");
head("6","Mimarın İnsanı","Ölçek ve yaşam kalır, kişilik gider.");
LBL("AYNI FİGÜR, ALTI DİL",M,38.5); { const c=W/6,gy=108,H=62; ["p_sirt","p_sirt_kon","p_sirt_sil"].forEach((k,i)=>FIG(k,M+c*(i+.5),gy,H)); FIG("p_sirt_sil",M+c*3.5,gy,H,{op:.3}); { const x=M+c*4.5,h=H; PG([[x-6.5,gy-h*.80],[x+6.5,gy-h*.80],[x+4.2,gy-h*.36],[x+2.6,gy],[x-2.6,gy],[x-4.2,gy-h*.36]],{fill:"FFFFFF",lw:1}); E(x,gy-h*.90,3.4,4.3,{fill:"FFFFFF",lw:1}); } LD(M+c*5.5,gy,H,2.25);
  [["çizim","1:20"],["kontur","1:20 · 1:50"],["siluet","1:50 · 1:100"],["gri","arkada kalan"],["biçim","1:50 · 1:100"],["işaret","1:200"]].forEach((q,i)=>CAP(q[0],q[1],M+c*i,110.5,c)); }
LBL("DÖRT MİMAR",M,128); { const c=W/4; [["u_corbusier","Le Corbusier","ölçü"],["u_gehry","Frank Gehry","karalama"],["u_foster","Norman Foster","tarama"],["u_piano","Renzo Piano","leke"]].forEach((q,i)=>{ FIT(q[0],M+c*i+3,216,c-6,80); CAP(q[1],q[2],M+c*i,219,c); }); }
LBL("ÇİZERKEN",M,238); { const c=W/3; [["tek dil seç","aynı çizimde karıştırma"],["ölçeğe uy","küçüldükçe sadeleştir"],["mekânı örtme","köşeyi, kapıyı açık bırak"],["mekâna uygun olsun","ne yapıyorlar?"],["ayak yere bassın","gölge ya da zemin çizgisi"],["binadan açık çiz","dikkat mekânda kalsın"]].forEach((q,i)=>CAP(q[0],q[1],M+c*(i%3),245+Math.floor(i/3)*15,c-3,"left")); }
T("Üst sıradaki figür: "+PYNE,M,284,W,{fs:7,c:G});

page("FÖY 6, alıştırma 1 · Kendi ölçek figürün. Süre önerisi: 25 dk, ödev de olabilir.\nHer öğrenci dönem boyunca kullanacağı kendi figür dilini bulur. Alt bölümde seçtiği dili üç ölçekte sıra hâlinde tekrarlar; hız ve tutarlılık çalışması.\nFinal projesinde bu figürü kullanabilirler.");
head("6","Kendi Ölçek Figürün","Dene, birini seç, imzan olsun.",1);
{ const x0=M+17,g=3,cw=(W-17-4*g)/5,h=48; ["çizim","kontur","siluet","biçim","işaret"].forEach((t,i)=>T(t,x0+i*(cw+g),39,cw,{fs:9,b:1,al:"center"})); ["ayakta","yürüyen","oturan"].forEach((t,j)=>{ const y=44.5+j*(h+3); T(t,M,y+h/2-2,17,{fs:9,b:1}); for(let i=0;i<5;i++){ const x=x0+i*(cw+g); box(x,y,cw,h); L(x+3,y+h-4,x+cw-3,y+h-4,{c:Lt,lw:.5}); } });
  RULE(200); LBL("SEÇTİĞİN DİLİ TEKRARLA",M,204.5); [["1:50",35,250],["1:100",17.5,270],["1:200",8.75,282]].forEach(q=>{ T(q[0],M,q[2]-4.4,15,{fs:9.5,b:1}); L(M+17,q[2],PW-M,q[2],{lw:.75}); L(M+17,q[2]-q[1],PW-M,q[2]-q[1],GHOST); }); }

page("FÖY 6, son alıştırma · Boş mekân, yaşayan mekân. Süre önerisi: 40 dk ya da ödev.\nBütün föylerin toplamı: ufuk, grup, uzaklık, tek dil. Perspektif hesapla kuruldu: göz 1,6 m, karolar 2 m, kolonlar 4 m aralıklı ve 4 m yüksek, basamaklar 15 cm.\nÖnce mekânda ne olduğuna karar versinler (pazar, bekleme, konser öncesi). Alttaki dört soruyu bitirince kendileri yanıtlar.\nMekân bu föy için kurgulandı; Barselona Pavyonu ödevine hazırlık olarak kullanılabilir.");
head("6","Boş Mekân, Yaşayan Mekân","Burada ne oluyor? İnsanlarla anlat.",1);
{ const y0=40,h=150,f=150,hz=y0+88,cx=M+84,F=[M,y0,PW-M,y0+h]; const C=CAM(cx,hz,f,1.6,F); const g={c:Lt,lw:.5},k={lw:.75};
  const pc=(pts)=>{ const E4=[[0,F[0],1],[0,F[2],-1],[1,F[1],1],[1,F[3],-1]]; let o=pts; for(const [ax,v,sg] of E4){ const i=o; o=[]; for(let n=0;n<i.length;n++){ const A=i[n],B=i[(n+1)%i.length],da=(A[ax]-v)*sg,db=(B[ax]-v)*sg; if(da>=0) o.push(A); if(da*db<0){ const t=da/(da-db); o.push([A[0]+t*(B[0]-A[0]),A[1]+t*(B[1]-A[1])]); } } if(!o.length) return null; } return o; };
  const P4=(a,o)=>{ const q=pc(a.map(v=>C.p(...v))); if(q&&q.length>2) PG(q,o); };
  for(let x=-2;x<=4;x+=2) C.l([x,0,3.4],[x,0,26],g); [4,6,8,10,12,14,18,22,26].forEach(z=>C.l([-3.6,0,z],[4.2,0,z],g));
  const zb=26; P4([[-16,.0,zb],[8,0,zb],[8,8,zb],[-16,8,zb]],{fill:"FFFFFF",lw:.75}); C.l([-16,4,zb],[8,4,zb],k); for(let i=0;i<8;i++){ const x=-14.4+i*2.8; P4([[x,0,zb],[x+1.5,0,zb],[x+1.5,2.8,zb],[x,2.8,zb]],{lw:.5}); P4([[x,4.9,zb],[x+1.5,4.9,zb],[x+1.5,7,zb],[x,7,zb]],{lw:.5}); }
  /* sağda sundurma */ C.l([4.2,4,5],[4.2,4,25],k); C.l([4.2,4.5,5],[4.2,4.5,25],k); C.l([8,0,8],[8,0,25],k); C.l([8,4,8],[8,4,25],k); C.l([4.2,4,25],[8,4,25],k);
  for(const z of [24,20,16,12,8]) P4([[4,0,z],[4.4,0,z],[4.4,4,z],[4,4,z]],{fill:"FFFFFF",lw:.75});
  /* solda ağaçlı teras: zemin, sonra ağaçlar, sonra basamaklar */ const st=(i)=>[-3.6-i*.42,.15*(i+1)], Z=[8,22];
  P4([[st(3)[0],.6,Z[0]],[-30,.6,Z[0]],[-30,.6,Z[1]],[st(3)[0],.6,Z[1]]],{fill:"FFFFFF",lw:.6});
  [[-6.6,19,7.5]].forEach(t=>{ const q=C.p(t[0],.6,t[1]), S=t[2]*C.s(t[1])/(418/453), w=S*360/453; const X=q[0]-w*183/360; if(X>=F[0]-.5) P.el.push({k:"i",key:"u_agac_d",x:X,y:q[1]-S*438/453,w,h:S,op:1}); });
  for(let i=3;i>=0;i--){ const [x,y]=st(i),x2=i===3?-30:st(i+1)[0]; if(i<3) P4([[x,y,Z[0]],[x2,y,Z[0]],[x2,y,Z[1]],[x,y,Z[1]]],{fill:"FFFFFF",lw:.6}); P4([[x,y-.15,Z[0]],[x,y,Z[0]],[x,y,Z[1]],[x,y-.15,Z[1]]],{fill:"ECEEF0",lw:.6}); P4([[x,0,Z[0]],[x2,0,Z[0]],[x2,y,Z[0]],[x,y,Z[0]]],{fill:"FFFFFF",lw:.6}); }
  R(M,y0,W,h,{lw:1}); L(M,hz,PW-M,hz,GHOST); T("ufuk",M+2,hz-4.4,14,{fs:8,c:G}); const q=C.p(1.3,0,8); FIG("p_sirt_sil",q[0],q[1],1.7*C.s(8),{op:.3});
}
LBL("EN AZ",M,196); [["12","kişi"],["3","grup"],["2","oturan"],["1","çocuk"]].forEach((q,i)=>{ T(q[0],M+i*30,202,12,{fs:16,b:1}); T(q[1],M+i*30+(q[0].length>1?9:5),204.2,20,{fs:9.5}); });
LBL("BİTİNCE BAK",M,217); [["gözler ufukta mı?"],["ayaklar yerde mi?"],["uzaktakiler sade mi?"],["mekân görünüyor mu?"]].forEach((q,i)=>{ const x=M+(i%2)*92,y=224+Math.floor(i/2)*9; R(x,y,4,4,{lw:.75}); T(q[0],x+7,y-.2,70,{fs:10}); });
T("burada ne oluyor?",M,247,30,{fs:8.5,c:G}); L(M+30,250.5,PW-M,250.5,{c:G,lw:.5}); L(M,260,PW-M,260,{c:G,lw:.5});
T("Siluet: "+PYNE,M,284,W,{fs:7,c:G});

/* ================= ÇIKTI ================= */
const mm=v=>v/25.4;
function toPptx(){
  const p=new pptxgen(); p.defineLayout({name:"A4P",width:mm(PW),height:mm(PH)}); p.layout="A4P"; p.title="İnsan Föyleri"; p.author="IMC321 Serbest Çizim Teknikleri";
  for(const pg of pages){ const s=p.addSlide(); s.background={color:"FFFFFF"};
    for(const e of pg.el){
      const ln=(o)=>({color:o.c,width:o.lw,dashType:o.dash?"sysDash":"solid"});
      if(e.k==="t") s.addText(e.t,{isTextBox:true,margin:0,x:mm(e.x),y:mm(e.y),w:mm(e.w),h:mm(e.h),fontFace:F,fontSize:e.fs,bold:!!e.b,color:e.c,align:e.al,valign:"top",charSpacing:e.sp||0});
      if(e.k==="i") s.addImage({path:path.join(IMG,e.key+".png"),x:mm(e.x),y:mm(e.y),w:mm(e.w),h:mm(e.h),altText:e.key,transparency:e.op<1?Math.round(100-e.op*100):0});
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
      else if(e.k==="i"){ fl(); h+=`<img src="file://${path.resolve(IMG,e.key+".png")}" style="left:${e.x}mm;top:${e.y}mm;width:${e.w}mm;height:${e.h}mm${e.op<1?`;opacity:${e.op}`:""}">`; }
      else { fl(); h+=`<div class="t" data-w="${e.w}" style="left:${e.x}mm;top:${e.y}mm;width:${e.w}mm;font-size:${e.fs}pt;color:#${e.c};text-align:${e.al};${e.b?"font-weight:700;":""}${e.sp?`letter-spacing:${e.sp}pt;`:""}">${esc(e.t)}</div>`; }
    } fl(); return `<section>${h}</section>`; }).join("");
  fs.writeFileSync(path.join(OUT,NAME+".html"),`<!doctype html><html lang="tr"><meta charset="utf-8"><title>İnsan Föyleri</title><style>@page{size:210mm 297mm;margin:0}*{margin:0;box-sizing:border-box}section{position:relative;width:210mm;height:297mm;overflow:hidden;page-break-after:always;background:#fff}section>*{position:absolute}svg{left:0;top:0;width:210mm;height:297mm}.t{font-family:Arial,"Liberation Sans",sans-serif;line-height:1.2;white-space:pre}</style>${body}</html>`);
}
(async()=>{ toHtml(); await toPptx();
  const {chromium}=require("playwright"); const b=await chromium.launch(); const g=await b.newPage(); await g.goto("file://"+path.resolve(OUT,NAME+".html")); await g.waitForLoadState("networkidle");
  const bad=await g.evaluate(()=>[...document.querySelectorAll(".t")].filter(d=>{ const r=document.createRange(); r.selectNodeContents(d); const a=r.getBoundingClientRect(),b=d.getBoundingClientRect(); return a.width>b.width+1; }).map(d=>d.textContent.slice(0,60)));
  console.log("genişliğini aşan metin:",bad.length?bad:"yok");
  await g.pdf({path:path.join(OUT,NAME+".pdf"),preferCSSPageSize:true,printBackground:true}); await b.close(); console.log("sayfa:",pages.length);
})();
