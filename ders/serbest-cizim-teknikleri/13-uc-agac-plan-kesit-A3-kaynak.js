const pptxgen = require("pptxgenjs");
const p = new pptxgen();
const mm = v => v/25.4;
p.defineLayout({ name:"A3P", width:mm(297), height:mm(420) });
p.layout = "A3P";
p.author = "IMC321 Serbest Çizim Teknikleri";
p.title  = "Üç Ağaç: Plan ve Kesit — Alıştırma Föyü";

const INK="1A1A1A", GREY="707070", F="Arial";
const s = p.addSlide(); s.background={color:"FFFFFF"};

/* ---- yardımcılar (hepsi mm) ---- */
function rect(x,y,w,h){ s.addShape(p.ShapeType.rect,
  {x:mm(x),y:mm(y),w:mm(w),h:mm(h),fill:{type:"none"},line:{color:INK,width:1}}); }
function hline(x1,x2,y,lw,c,dash){ s.addShape(p.ShapeType.line,
  {x:mm(x1),y:mm(y),w:mm(x2-x1),h:0,line:{color:c||INK,width:lw||1,dashType:dash||"solid"}}); }
function vline(x,y1,y2,lw,c,dash){ s.addShape(p.ShapeType.line,
  {x:mm(x),y:mm(y1),w:0,h:mm(y2-y1),line:{color:c||INK,width:lw||1,dashType:dash||"solid"}}); }
function ring(cx,cy,r){ s.addShape(p.ShapeType.ellipse,
  {x:mm(cx-r),y:mm(cy-r),w:mm(2*r),h:mm(2*r),fill:{type:"none"},line:{color:INK,width:0.75}}); }
function txt(t,x,y,w,h,o){ s.addText(t,Object.assign({isTextBox:true,margin:0,
  x:mm(x),y:mm(y),w:mm(w),h:mm(h),fontFace:F,fontSize:9.5,color:INK},o)); }
function label(t,x,y,w){ txt(t,x+3.6,y+3,w-7.2,5,{bold:true,charSpacing:0.8}); }

/* ---- ızgara ---- */
const PAD=21, W=297-2*PAD, CW=75, GAP=15;
const X=[PAD, PAD+CW+GAP, PAD+2*(CW+GAP)];
const SY=80, SH=140, GROUND=SY+SH-10;          // kesit kutusu · zemin çizgisi
const PY=SY+SH+GAP, PH=75;                      // plan kutusu

/* ---------------- BAŞLIK ---------------- */
txt("IMC321  ·  SERBEST ÇİZİM TEKNİKLERİ  ·  12. HAFTA  ·  17 ARALIK 2026",PAD,21,W,5,{fontSize:9,charSpacing:1,color:GREY});
txt("Üç Ağaç: Plan ve Kesit",PAD,28.5,W,10,{fontSize:20,bold:true});
txt("Üç farklı taç biçimini aynı sütunda önce kesitte, sonra planda çiz. Taç biçimleri sabit, ağaç türü serbest: örnekler yalnızca öneri. Plan ile kesit aynı ağacın iki görüntüsü olmalı.",
    PAD,42,W,11,{fontSize:10,lineSpacing:14});
hline(PAD,PAD+W,57,1);

/* ---------------- ÜÇ SÜTUN ---------------- */
const T=[["1","YAYVAN TAÇ","örn. zeytin, badem","~6 m yükseklik  ·  ~6 m taç"],
         ["2","SÜTUN","örn. servi, kavak","~12 m yükseklik  ·  ~2,5 m taç"],
         ["3","KONİK","örn. ladin, çam","~10 m yükseklik  ·  ~5 m taç"]];
T.forEach((t,i)=>{
  const x=X[i], cx=x+CW/2;
  txt(t[0]+"  "+t[1],x,61,CW,5,{bold:true,charSpacing:0.8});
  txt(t[2],x,67,CW,4,{fontSize:8.5,color:GREY});
  txt(t[3],x,71.5,CW,4,{fontSize:8.5,color:GREY});

  /* kesit */
  rect(x,SY,CW,SH);
  label("KESİT  1:100",x,SY,CW);
  hline(x,x+CW,GROUND,1);                       // zemin çizgisi
  vline(cx,SY,SY+4,0.75,GREY);                  // eksen işareti (üst)
  vline(cx,GROUND,GROUND+4,0.75,GREY);          // eksen işareti (zemin)
  /* ölçek figürü: 1,75 m = 17,5 mm */
  const fx=x+8;
  vline(fx,GROUND-15.3,GROUND,1);
  ring(fx,GROUND-16.4,1.1);
  txt("1,75 m",fx-5,GROUND+2,12,3.5,{fontSize:7,color:GREY});

  /* hizalama ekseni */
  vline(cx,SY+SH,PY,0.75,GREY,"dash");

  /* plan */
  rect(x,PY,CW,PH);
  label("PLAN  1:100",x,PY,CW);
  vline(cx,PY,PY+4,0.75,GREY);
  vline(cx,PY+PH-4,PY+PH,0.75,GREY);
});

/* ---------------- ALT BLOK ---------------- */
hline(PAD,PAD+W,322,1);
txt("NASIL ÇİZİLİR",PAD,328,W,5,{bold:true,charSpacing:0.8});
[
 "Kesitte ağaç genellikle kesilmez; gövde, dallanma ve taç kütlesi silüet olarak çizilir.",
 "Planda ağaç iki şeydir: taç dış çizgisi ve gövde noktası. Gölgeyi her iki çizimde aynı yönden ver.",
 "Taç genişliği ve gövde ekseni iki çizimde aynı kalsın; kesikli çizgi seni hizalar.",
 "Üç ağacı aynı çizgiyle çizme: karaktere göre iz seç — sürekli kontur, dolaşık tarama, noktalama."
].forEach((a,i)=>{
  txt("—",PAD,335+i*6.8,5,5,{color:GREY});
  txt(a,PAD+6,335+i*6.8,W-6,5);
});

/* ölçek çubuğu */
txt("ÖLÇEK  1:100",PAD,372,60,5,{bold:true,charSpacing:0.8});
hline(PAD,PAD+50,382,1);
[0,25,50].forEach(d=>vline(PAD+d,379.5,382,1));
[["0",0],["2,5",25],["5 m",50]].forEach(l=>txt(l[0],PAD+l[1]-6,383.6,12,4,{fontSize:7.5,color:GREY,align:"center"}));

/* kontrol */
txt("KONTROL",X[1],372,60,5,{bold:true,charSpacing:0.8});
txt("Gözünü kıs: üç ağaç birbirinden ayırt ediliyor mu? Plan ile kesit aynı ağaca ait görünüyor mu?",X[1],378,PAD+W-X[1],5);

p.writeFile({fileName:"/home/user/sanat-ve-mekan/ders/serbest-cizim-teknikleri/13-uc-agac-plan-kesit-A3.pptx"})
 .then(f=>console.log("yazıldı:",f));
