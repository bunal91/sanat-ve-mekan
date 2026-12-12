const Lb=require("./lib.js");
const {p,C,M,L,PL,E,R,POLY,TXT,NOTE,POSE,cap,ell,BODY,BODYP,LINEDOT,PIKTO,PLANPERSON,CROWN,crownShape,TRUNK,TREE,LIST,
       DIM,HDIM,SHADOWELL,light,dark,head,divider,mkRnd,rad}=Lb;

/* ============ 1 · KAPAK ============ */
function cover(){
  dark();
  TXT("İnsan ve Ağaç",M,2.2,8,1.2,{fontSize:66,bold:true,color:C.WHITE});
  TXT("mimari çizimde ölçek, yaşam ve çevre",M,3.55,8,0.5,{fontSize:22,color:C.MID});
  TXT("IMC321  ·  Serbest Çizim Teknikleri",M,6.75,8,0.3,{fontSize:12,color:C.GREY});
  const gy=6.2; L(8.2,gy,12.5,gy,{c:C.GREY,w:1});
  TREE("konik",8.75,gy,1.2,2.1,0.5,"out",C.WHITE,C.INK,4);
  BODY("stand",9.85,gy,1.9,"sil",C.WHITE);
  TREE("yayvan",11.0,gy,1.7,1.2,1.1,"out",C.WHITE,C.INK,3);
  BODY("walk",12.0,gy,1.5,"sil",C.WHITE);
  NOTE("Açılış. Bugünün tek cümlesi: mekân boştur, insan ve ağaç onu yaşatır.\nİzlence: 12. hafta · Mimari Gösterimler (insan, ağaç, bitki, donatı, zemin).");
}

/* ============ 2 · BOŞ / YAŞAYAN ============ */
function planSketch(x,y,pop){
  const w=2.7,h=1.9;
  R(x+0.2,y+0.2,w,h,{w:2.5});
  R(x+1.25,y+0.17,0.6,0.07,{fill:C.WHITE,w:0});
  L(x+1.55,y+0.2,x+1.55,y+1.15,{w:2.5});
  if(pop){
    R(x+0.5,y+1.15,0.75,0.42,{w:1});
    [[0.42,1.0],[0.9,1.0],[0.42,1.72],[0.9,1.72]].forEach(q=>E(x+q[0],y+q[1],0.08,0.08,{fill:C.INK,w:0}));
    E(x+2.25,y+0.75,0.07,0.07,{fill:C.INK,w:0}); E(x+2.55,y+1.5,0.07,0.07,{fill:C.INK,w:0});
    E(x+2.45,y+1.05,0.07,0.07,{fill:C.INK,w:0});
    TREE("kure",x+3.55,y+0.95,0.55,0.55,0,"out",C.INK,C.WHITE,5,0.02,1); E(x+3.55,y+0.95,0.04,0.04,{fill:C.INK,w:0});
    TREE("kure",x+3.55,y+1.85,0.42,0.42,0,"out",C.INK,C.WHITE,8,0.02,1); E(x+3.55,y+1.85,0.035,0.035,{fill:C.INK,w:0});
  }
}
function statement(){
  light();
  TXT("Mekân boştur.",M,2.0,7,1.0,{fontSize:54,bold:true});
  TXT("İnsan ve ağaç\\nonu yaşatır.".replace("\\n","\n"),M,3.15,7.2,2.0,{fontSize:54,bold:true,color:C.GREY,lineSpacing:62});
  L(M,5.85,6.9,5.85,{w:1});
  TXT("ölçek   ·   yaşam   ·   çevre",M,6.0,7,0.4,{fontSize:22,color:C.GREY});
  planSketch(8.1,1.25,false); TXT("boş",8.3,3.5,3,0.3,{fontSize:14,color:C.GREY});
  planSketch(8.1,4.1,true);   TXT("yaşayan",8.3,6.35,3,0.3,{fontSize:14,color:C.GREY});
  NOTE("Aynı plan iki kez: üstte boş, altta insan ve ağaçla.\nBugün sorulacak soru: bu mekân ne için? Kim kullanıyor? Neresi gölge, neresi açık?");
}

/* ============ 4 · İNSAN ÖLÇEKTİR ============ */
function olcek(){
  light(); head("İnsan ölçektir","her mekân insanla okunur.");
  const k=1.9, gy=6.3; L(0.9,gy,12.4,gy,{w:1.25});
  // kapı
  R(1.3,gy-2.1*k,1.8,2.1*k,{w:2}); R(1.5,gy-2.1*k+0.2,1.4,2.1*k-0.4,{w:0.75,c:C.MID}); E(2.85,gy-1.0*k,0.05,0.05,{fill:C.INK,w:0});
  // insan
  BODY("stand",4.6,gy,1.75*k,"sil");
  // masa
  R(5.6,gy-0.75*k,1.9,0.07,{fill:C.INK,w:0}); L(5.72,gy-0.75*k,5.72,gy,{w:2}); L(7.38,gy-0.75*k,7.38,gy,{w:2});
  // sandalye
  R(8.3,gy-0.45*k,0.9,0.05,{fill:C.INK,w:0}); L(8.36,gy-0.45*k,8.36,gy,{w:2}); L(9.14,gy-0.45*k,9.14,gy,{w:2}); L(8.36,gy-0.45*k,8.36,gy-0.9*k,{w:3});
  // tırabzan
  [10.05,10.95,11.85].forEach(x=>L(x,gy-0.9*k,x,gy,{w:2})); L(10.05,gy-0.9*k,11.85,gy-0.9*k,{w:3});
  DIM(1.05,gy-2.1*k,gy,"2,10 m",{top:true});
  DIM(3.7,gy-1.75*k,gy,"1,75 m",{top:true});
  DIM(5.35,gy-0.75*k,gy,"0,75",{top:true});
  DIM(8.0,gy-0.45*k,gy,"0,45",{top:true});
  DIM(9.75,gy-0.9*k,gy,"0,90",{top:true});
  [["kapı",2.2],["insan",4.6],["masa",6.55],["sandalye",8.75],["tırabzan",10.95]].forEach(t=>TXT(t[0],t[1]-0.8,gy+0.12,1.6,0.3,{fontSize:14,color:C.GREY,align:"center"}));
  NOTE("Ölçek anahtarı: 1,75 m. Kapı 2,10 · masa 0,75 · oturma yüksekliği 0,45 · tırabzan 0,90 m (tipik değerler).\nLe Corbusier'nin Modulor'u 1,83 m ve kolu kalkık 2,26 m üzerine kuruludur.\nSoru: bu odada insan olmasaydı nasıl okurdunuz?");
}

/* ============ 5 · ORAN ============ */
function oran(){
  light(); head("Oran","7,5 baş boyu");
  const H=4.5, cx=3.3, baseY=6.95, top=baseY-H, u=H/7.5;
  BODY("stand",cx,baseY,H,"out");
  for(let k=0;k<=7;k++){ const y=top+k*u; L(cx-1.55,y,cx+1.55,y,{c:C.MID,w:0.75}); if(k>=1) TXT(String(k),cx-2.25,y-0.12,0.5,0.25,{fontSize:12,color:C.GREY,align:"right"}); }
  L(cx-1.55,baseY,cx+1.55,baseY,{c:C.MID,w:0.75}); TXT("7,5",cx-2.25,baseY-0.12,0.5,0.25,{fontSize:12,color:C.GREY,align:"right"});
  const yc=top+3.75*u; L(cx-1.75,yc,cx+1.75,yc,{c:C.BLUE,w:1.75}); TXT("yarı boy",cx+1.85,yc-0.14,1.6,0.3,{fontSize:13,bold:true,color:C.BLUE});
  TXT("yetişkin ≈ 1,75 m",7.6,2.45,5,0.45,{fontSize:20,color:C.GREY});
  [["kasık","yarı boyda"],["dirsek","bel hizasında"],["parmak uçları","uyluk ortasında"],["omuz","≈ 2 baş eni"]].forEach((t,i)=>{
    const y=3.35+i*0.85;
    S_text(t[0],t[1],7.6,y);
  });
  NOTE("Yetişkin yaklaşık 7–7,5 baş boyu. Kasık tam yarı boyda. Dirsek bel hizasında, parmak uçları uyluk ortasında.\nÇizerken önce yarı boyu işaretle, sonra baş boyunu bölerek devam et.");
}
function S_text(a,b,x,y){
  Lb.getS().addText([{text:a,options:{bold:true,color:C.INK}},{text:"   "+b,options:{color:C.GREY}}],
    {isTextBox:true,margin:0,x,y,w:5.4,h:0.5,fontFace:Lb.F,fontSize:24,valign:"top"});
}

/* ============ 6 · ÜÇ KÜTLE ============ */
function kutle(){
  light(); head("Üç kütle","jest → kütle → uzuvlar");
  const H=3.9, baseY=6.85, cxs=[2.6,6.65,10.7], labels=["1  jest","2  kütle","3  uzuvlar"];
  const line=[[0.03,0.07],[0.02,0.2],[0.0,0.35],[-0.025,0.5],[-0.065,0.7],[-0.078,0.96]];
  const pt=(cx,q)=>[cx+q[0]*H, baseY-H+q[1]*H];
  const masses=[ ell([0.028,0.068],0.05,0.07), cap([0.04,0.225],[0.01,0.33],0.165), cap([-0.01,0.40],[-0.045,0.475],0.15) ];
  cxs.forEach((cx,i)=>{
    TXT(labels[i],cx-1.4,2.05,2.8,0.4,{fontSize:22,bold:true,align:"center"});
    L(cx-1.4,baseY,cx+1.4,baseY,{c:C.MID,w:1});
    if(i===0) PL(line.map(q=>pt(cx,q)),{c:C.BLUE,w:3.5});
    if(i===1){ BODYP(masses,cx,baseY,H,"out"); PL(line.map(q=>pt(cx,q)),{c:C.BLUE,w:2}); }
    if(i===2){ BODY("gest",cx,baseY,H,"out"); PL(line.map(q=>pt(cx,q)),{c:C.BLUE,w:1.5,dash:"dash"}); }
  });
  NOTE("Önce jest çizgisi (Nicolaïdes, 6. hafta). Sonra üç kütle: baş, göğüs, pelvis — ağırlık hangi bacakta? Sonra uzuvlar silindir (4. haftadaki hacim).\nDetay yok: yüz, parmak, giysi yok.");
}

/* ============ 7 · AYRINTI ÖLÇEKLE AZALIR ============ */
function merdiven(){
  light(); head("Ayrıntı ölçekle azalır","ölçek küçüldükçe insan işarete dönüşür.");
  const gy=6.1; L(0.9,gy,12.4,gy,{w:1});
  BODY("stand",2.4,gy,3.5,"out");
  BODY("stand",5.2,gy,1.4,"sil");
  PIKTO(7.5,gy,0.7,C.INK,1.75);
  LINEDOT(9.3,gy,0.35,C.INK,1.5);
  [["1:20","kontur · kıvrım",2.4],["1:50","silüet",5.2],["1:100","çubuk",7.5],["1:200","çizgi + nokta",9.3]].forEach(t=>{
    TXT(t[0],t[2]-0.9,gy+0.15,1.8,0.4,{fontSize:22,bold:true,align:"center"});
    TXT(t[1],t[2]-1.0,gy+0.58,2.0,0.3,{fontSize:14,color:C.GREY,align:"center"});
  });
  NOTE("Aynı insan, dört ölçek. Boylar gerçek oranda: 1:20'de 8,75 cm, 1:200'de 0,9 cm.\nBu hafta yaptığımız '8 · 4 · 2 · 1 cm' alıştırmasının mantığı bu.");
}

/* ============ 8 · PLANDA İNSAN ============ */
function planda(){
  light(); head("Planda insan","omuz genişliği ≈ 45 cm");
  const H=4.4, y=3.35;
  [["full","ayrıntılı",2.2],["simple","sade",4.9],["circle","daire",7.6],["dot","nokta",10.3]].forEach(t=>{
    PLANPERSON(t[2],y,H,t[0]);
    TXT(t[1],t[2]-1,y+0.95,2,0.3,{fontSize:15,color:C.GREY,align:"center"});
  });
  HDIM(y-0.78,7.6-H*0.13,7.6+H*0.13,"45 cm",{fs:13});
  // kompozisyonlar
  const y2=5.75;
  R(1.55,y2-0.22,0.9,0.44,{w:1}); [[1.25,y2-0.34],[2.75,y2-0.34],[1.25,y2+0.34],[2.75,y2+0.34]].forEach(q=>PLANPERSON(q[0],q[1],1.55,"circle"));
  TXT("masada dört kişi",0.9,y2+0.75,3.2,0.3,{fontSize:13,color:C.GREY,align:"center"});
  for(let i=0;i<6;i++) E(5.6+i*0.5,y2,0.08,0.08,{fill:C.INK,w:0});
  L(8.35,y2,8.7,y2,{c:C.BLUE,w:1.5}); L(8.7,y2,8.58,y2-0.07,{c:C.BLUE,w:1.5}); L(8.7,y2,8.58,y2+0.07,{c:C.BLUE,w:1.5});
  TXT("yürüyen sıra",5.0,y2+0.75,4,0.3,{fontSize:13,color:C.GREY,align:"center"});
  const rnd=mkRnd(9); for(let i=0;i<9;i++) E(10.1+rnd()*1.7,y2-0.4+rnd()*0.8,0.08,0.08,{fill:C.INK,w:0});
  TXT("grup",10.0,y2+0.75,2.0,0.3,{fontSize:13,color:C.GREY,align:"center"});
  NOTE("Planda insan üstten görülür: omuz elipsi ve baş. Soyutlandıkça daire, sonra nokta olur.\nDaire çapı = omuz genişliği ≈ 45 cm; ölçek 1:50'de 9 mm, 1:100'de 4,5 mm.\nKalabalık, tek tek insan değil nokta yoğunluğudur.");
}

/* ============ 9 · KESİTTE İNSAN ============ */
function kesitte(){
  light(); head("Kesitte insan","kesilmez — silüet olur, yere basar, tavanla ölçek kurar.");
  const k=1.45, gy=6.55, x0=1.0, x1=10.2, top=gy-3.0*k-0.25;
  R(x0,top,x1-x0,0.25,{fill:C.INK,w:0}); R(x0,gy,x1-x0,0.25,{fill:C.INK,w:0}); R(x0,top,0.25,gy+0.25-top,{fill:C.INK,w:0});
  BODY("stand",3.3,gy,1.75*k,"sil");
  // masa + oturan
  R(6.3,gy-0.75*k,1.2,0.06,{fill:C.INK,w:0}); L(6.4,gy-0.75*k,6.4,gy,{w:2}); L(7.4,gy-0.75*k,7.4,gy,{w:2});
  R(5.45,gy-0.45*k,0.7,0.05,{fill:C.INK,w:0}); L(5.5,gy-0.45*k,5.5,gy,{w:2}); L(5.5,gy-0.45*k,5.5,gy-0.9*k,{w:2.5});
  BODY("sit",5.62,gy,1.75*k,"sil");
  BODY("walk",8.9,gy,1.75*k,"sil");
  DIM(10.55,gy-3.0*k,gy,"3,00 m",{fs:13});
  DIM(1.85,gy-1.75*k,gy,"1,75 m",{top:true,fs:12});
  NOTE("Kesitte insan kesilmez; kesit düzleminin içinde ya da arkasında silüet olarak çizilir.\nÜç poz: ayakta, otururken, yürürken. Hepsi yere basar; oturan insanın göz hizası ayaktakinden aşağıda.\nSilüet dolu olabilir (siyah) ya da kontur.");
}

/* ============ 10 · UFUK ÇİZGİSİ ============ */
function ufuk(){
  light(); head("Ufuk çizgisi","ayaktakilerin gözü hep ufukta; oturanın ve çocuğun gözü altında.");
  const hz=3.85, vpx=6.7;
  L(0.9,hz,12.4,hz,{c:C.BLUE,w:2}); TXT("ufuk çizgisi = göz hizası",0.9,hz-0.42,4,0.3,{fontSize:14,bold:true,color:C.BLUE});
  E(vpx,hz,0.06,0.06,{fill:C.BLUE,w:0});
  const eye=0.938;
  const per=(x,foot,pose,line)=>{
    const H=(foot-hz)/eye;
    if(line) L(x,foot,vpx,hz,{c:C.LIGHT,w:0.75,dash:"dash"});
    BODY(pose,x,foot,H,"sil");
  };
  per(2.3,6.7,"stand",true); per(4.9,5.6,"stand",true); per(7.6,4.75,"stand",true); per(9.2,4.35,"stand",false);
  // oturan (yakın sağ) ve çocuk
  const fs=6.2, Hs=(fs-hz)/eye;
  R(10.3,fs-0.45*(Hs/1.75),0.75,0.05,{fill:C.INK,w:0}); L(10.35,fs-0.45*(Hs/1.75),10.35,fs,{w:1.5}); L(10.35,fs-0.45*(Hs/1.75),10.35,fs-0.9*(Hs/1.75),{w:2});
  BODY("sit",10.45,fs,Hs,"sil");
  const fc=5.3, Hc=((fc-hz)/eye)*1.1/1.75;
  BODY("stand",12.0,fc,Hc,"sil");
  NOTE("Ufuk çizgisi = çizenin gözü. Ayakta duran herkesin gözü bu çizgiden geçer: yakındaki de uzaktaki de.\nAyaklar yere basar, yakın olanın ayağı aşağıda, uzağın yukarıda; başlar aynı çizgide.\nOturanın ve çocuğun gözü ufkun altında.\n7. haftadaki göz hizası konusunun doğrudan uygulaması.");
}

/* ============ 11 · YAKIN – UZAK ============ */
function yakin(){
  light(); head("Yakın – uzak","");
  const hz=3.95; L(0.9,hz,9.2,hz,{c:C.BLUE,w:1,dash:"dash"});
  // uzak
  TREE("kure",7.3,4.45,0.5,0.5,0.15,"out",C.MID,C.WHITE,5,0.02,0.75); TREE("yayvan",8.9,4.45,0.55,0.4,0.15,"out",C.MID,C.WHITE,3,0.02,0.75);
  BODY("stand",8.2,4.45,0.5,"sil",C.MID);
  // orta
  TREE("konik",5.0,5.35,0.9,1.4,0.35,"sil",C.INK,null,4,0.05);
  BODY("stand",6.15,5.35,1.4,"sil");
  // yakın
  TREE("yayvan",1.9,6.7,2.1,1.7,1.5,"out",C.INK,C.WHITE,3,0.1,2);
  BODY("stand",3.95,6.7,3.0,"out",C.INK,2);
  [["yakın","büyük · ayrıntılı · koyu · aşağıda",6.7],["orta","silüet",5.35],["uzak","küçük · sade · açık · yukarıda",4.45]].forEach((t,i)=>{
    TXT(t[0],9.9,2.9+i*1.15,2.6,0.5,{fontSize:26,bold:true,color:i===2?C.MID:C.INK});
    TXT(t[1],9.9,3.35+i*1.15,2.8,0.7,{fontSize:15,color:C.GREY,lineSpacing:20});
  });
  NOTE("Üç plan: yakın, orta, uzak. Uzaklaştıkça: küçülür, sadeleşir, açılır (çizgi ve ton), ufka yaklaşır.\nBu üç plan finaldeki katman mantığının provası.\nUzaktaki figür: çizgi ve nokta.");
}

/* ============ 12 · DİKKAT ============ */
function dikkat(){
  light(); head("Neye dikkat?","");
  const gy=5.9;
  L(0.9,gy,5.9,gy,{w:1.25});
  BODY("stand",2.2,gy-0.32,2.7,"sil");
  TXT("gölgesiz = havada",0.9,gy+0.15,3.2,0.3,{fontSize:15,color:C.GREY,align:"center"});
  SHADOWELL(4.95,gy+0.0,0.95,0.09,C.LIGHT); BODY("stand",4.2,gy,2.7,"sil");
  TXT("gölge = yerde",3.3,gy+0.15,3.2,0.3,{fontSize:15,color:C.GREY,align:"center"});
  LIST([["1","ufuk çizgisini unutma",""],["2","gölgesiz figür havada durur",""],["3","figür binayı bastırmasın",""],["4","hepsi aynı poz olmasın",""]],6.9,2.4,1.0,24,5.6);
  NOTE("Dört hata: (1) hepsi aynı boy, ufuk unutulmuş; (2) gölge yok; (3) figür çizgisi bina çizgisinden ağır; (4) herkes aynı pozda, yüzü bize dönük.\nGölge: ışık yönü her çizimde aynı olmalı.");
}

/* ============ 13 · SOYUT İNSAN ============ */
function soyutInsan(){
  light(); head("Soyutlama","mimar insanı soyutlar: ölçek ve ritim kalır, kişilik gider.");
  const gy=5.9, H=2.6;
  L(0.9,gy,12.4,gy,{w:1});
  const xs=[1.9,3.95,6.0,8.05,10.1,12.0];
  BODY("stand",xs[0],gy,H,"out"); BODY("stand",xs[1],gy,H,"sil"); BODY("stand",xs[2],gy,H,"sil",C.MID);
  BODY("stand",xs[3],gy,H,"stick"); PIKTO(xs[4],gy,H,C.INK,2); LINEDOT(xs[5],gy,H,C.INK,2);
  ["kontur","siluet","gri","çubuk","pikto","çizgi + nokta"].forEach((t,i)=>TXT(t,xs[i]-0.95,gy+0.15,1.9,0.3,{fontSize:15,color:C.GREY,align:"center"}));
  NOTE("Altı soyutlama düzeyi. Aynı çizimde tek bir düzey kullan: karıştırma.\nSolda ayrıntılı, sağda soyut. Bilgi azalır, ölçek ve ritim kalır.");
}

/* ============ 14 · PRATİK ============ */
function pratikInsan(){
  light(); head("İnsan çizme pratikleri","");
  LIST([["1","30 saniyelik jest","arkadaşın poz verir"],["2","5 çizgili insan","5 → 3 → 1"],["3","aynı figür dört boyda","8 · 4 · 2 · 1 cm"],
        ["4","kantin, koridor, lobi","2 dakikada bir kişi"],["5","kalabalık","çizgi ve nokta"],["6","aynı insan, altı soyutlama","kontur → nokta"]],M,2.15,0.78,26,10.8);
  NOTE("Pratikler:\n1) Arkadaş poz verir, 30 sn jest çizgisi + üç kütle.\n2) 5 çizgi, sonra 3, sonra 1.\n3) Aynı figürü 8-4-2-1 cm'de çiz; her boyda neyi bıraktığını not et.\n4) Gerçek mekânda hızlı: 2 dk bir kişi.\n5) Kalabalık: çizgi ve nokta.\n6) Tek insan, altı soyutlama düzeyi.");
}

/* ============ 15 · 5 ÇİZGİLİ İNSAN ============ */
function bes(){
  light(); head("5 çizgili insan","az çizgiyle anlaşılan insan.");
  const H=3.3, gy=6.1, X=(cx,u)=>cx+u*H, Y=(v)=>gy-H+v*H;
  L(0.9,gy,12.4,gy,{w:1});
  // 5 çizgi
  let cx=2.6; const w=3.5;
  E(X(cx,0),Y(0.07),H*0.05,H*0.07,{w});
  L(X(cx,0),Y(0.14),X(cx,0),Y(0.5),{w}); L(X(cx,-0.12),Y(0.21),X(cx,0.12),Y(0.21),{w});
  L(X(cx,0),Y(0.5),X(cx,-0.06),Y(1),{w}); L(X(cx,0),Y(0.5),X(cx,0.06),Y(1),{w});
  // 3 çizgi
  cx=6.6;
  L(X(cx,0),Y(0.0),X(cx,0),Y(0.5),{w}); L(X(cx,-0.12),Y(0.21),X(cx,0.12),Y(0.21),{w}); PL([[X(cx,-0.065),Y(1)],[X(cx,0),Y(0.5)],[X(cx,0.065),Y(1)]],{w});
  // 1 çizgi
  cx=10.6;
  const pts=[[-0.06,1.0],[-0.07,0.74],[-0.085,0.52],[-0.08,0.40],[-0.13,0.50],[-0.125,0.36],[-0.105,0.19],[-0.05,0.145],[-0.045,0.12],[-0.05,0.07],[-0.035,0.015],[0,0],
             [0.035,0.015],[0.05,0.07],[0.045,0.12],[0.05,0.145],[0.105,0.19],[0.125,0.36],[0.13,0.50],[0.08,0.40],[0.085,0.52],[0.07,0.74],[0.06,1.0],
             [0.02,1.0],[0.025,0.74],[0.0,0.52],[-0.025,0.74],[-0.02,1.0],[-0.06,1.0]];
  PL(pts.map(q=>[X(cx,q[0]),Y(q[1])]),{w:3});
  [["5",2.6],["3",6.6],["1",10.6]].forEach(t=>TXT(t[0]+" çizgi",t[1]-1.2,gy+0.2,2.4,0.5,{fontSize:24,bold:true,align:"center"}));
  NOTE("Ekonomi alıştırması (Steinberg ve Matisse bandı). Aynı insanı önce 5, sonra 3, sonra tek kesintisiz çizgiyle çiz.\nTek çizgi: kalem hiç kalkmaz, kontur boyunca dolanır.");
}

module.exports={cover,statement,olcek,oran,kutle,merdiven,planda,kesitte,ufuk,yakin,dikkat,soyutInsan,pratikInsan,bes};
