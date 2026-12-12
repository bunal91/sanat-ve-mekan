const Lb=require("./lib.js");
const {p,C,M,F,L,PL,E,R,TXT,NOTE,BODY,LINEDOT,CROWN,LOBES,crownShape,TRUNK,TREE,SKELETON,SHADEHATCH,GRASS,GRAVEL,WATER,PAVING,SHADOWELL,
       LIST,light,dark,head,divider,FRAME,CAPTION,mkRnd,rad}=Lb;
const SS=()=>Lb.getS();

/* ---------- mimar çizimi slaytları (görsel yer tutuculu) ---------- */
function archOne(tag,name,work,keys,src,url,label,notes){
  light();
  FRAME(M,0.9,7.7,5.6,label,{tag});
  CAPTION(8.95,1.1,3.6,name,work,keys,src,url);
  NOTE(notes);
}
function archTwo(a,b,notes){
  light();
  [a,b].forEach((q,i)=>{
    const x=M+i*5.85;
    FRAME(x,0.9,5.5,3.4,q.label,{tag:q.tag});
    TXT(q.name,x,4.55,5.5,0.45,{fontSize:24,bold:true});
    TXT(q.work,x,5.05,5.5,0.6,{fontSize:14,color:C.GREY,lineSpacing:19});
    TXT(q.keys,x,5.7,5.5,0.9,{fontSize:17,lineSpacing:24});
    SS().addText([{text:q.src,options:{hyperlink:{url:q.url,tooltip:q.url},color:C.BLUE,fontSize:11}}],
      {isTextBox:true,margin:0,x,y:6.75,w:5.5,h:0.3,fontFace:F,valign:"top"});
  });
  NOTE(notes);
}
const CRED="Görseli kaynak sayfasından kendiniz yerleştirin (telif nedeniyle dosyaya gömülmedi). Slayt altındaki bağlantı kaynak sayfasına gider.\n";

function mimarInsan(){
  light(); head("Mimarlar insanı nasıl çizer?","");
  LIST([["1","Siza","gündelik gözlem"],["2","Le Corbusier","ölçü"],["3","Lina Bo Bardi","yaşam"],["4","Scarpa · Niemeyer","beden"],["5","Mies · Smithson","kolaj"]],M,2.25,0.92,30,10.8);
  NOTE("Beş tür: gözlem, ölçü, yaşam, beden, kolaj. Her biri için bir görsel göstereceğim.");
}
function insanSiza(){
  archOne("PERSPEKTİF","Álvaro Siza","SAAL Bouça avlu perspektifi, 1972",
    "tek kalınlık\ngölgesiz\ngözlemden — hafızadan","drawingmatter.org · SAAL Bouça","https://drawingmatter.org/alvaro-siza-saal-bouca-housing-porto/",
    "görsel: Siza, Bouça avlusu",
    CRED+"Kaynak: Drawing Matter (SAAL Bouça); defterler için CCA: https://www.cca.qc.ca/en/archives/447183/alvaro-siza-fonds/465800/sketchbooks\nBouça perspektifinde sağ altta sandalyede oturan bir figür var; kaynağa göre Siza daha koyu mürekkeple eklemiş olabilir.\nCCA'ya göre Mimarlık Fakültesi defterlerinde çizgi kalınlığı değişmiyor, neredeyse gölge ve renk yok. Figürler geçen insanlardan ya da hafızadan.");
}
function insanLC(){
  archOne("ÖLÇÜ","Le Corbusier","Modulor · 1,83 m ve 2,26 m",
    "insan = ölçü sistemi\nfigür her çizimde yok\nölçek gerektiğinde konur","EAHN · Le Modulor'daki seyahat krokileri","https://journal.eahn.org/articles/10.16995/ah.10728/",
    "görsel: Modulor figürü",
    CRED+"Marsilya Unité arşivi üzerine bir çalışmaya göre 2.742 çizimin yalnızca 141'inde insan figürü var (kaynak: Modulor'daki beden figürü üzerine bir çalışma).\nLe Corbusier Sketchbooks, cilt 1 Internet Archive'de ödünç alınabilir: https://archive.org/details/lecorbusiersketc0001leco");
}
function insanLina(){
  archOne("PERSPEKTİF","Lina Bo Bardi","MASP meydanı, ön etüt, 1965",
    "çocuk · yaşlı · anne · çift\nfigür mekânın amacını anlatır","drawingmatter.org · MASP meydanı","https://drawingmatter.org/lina-bo-bardi-public-plaza-and-museum-of-art-sao-paolo/",
    "görsel: MASP meydanı ön etüdü",
    CRED+"Drawing Matter'a göre teras küçük figürlerle dolu, kaydıraklı ve atlıkarıncalı bir çocuk parkı var. Figürler ölçek için değil, mekânın ne için yapıldığını anlatmak için.\nSerginin sayfası: https://carnegieart.org/exhibition/lina-bo-bardi-draws/");
}
function insanBeden(){
  archTwo(
    {tag:"BEDEN",name:"Carlo Scarpa",work:"Brion çizimleri",keys:"figür her projede sürekli\nbeden ve mimari",src:"Frascari · Scarpa'nın çizimlerinde beden",url:"https://www.academia.edu/308736/The_Body_and_Architecture_In_the_Drawings_of_Carlo_Scarpa",label:"görsel: Scarpa"},
    {tag:"BEDEN",name:"Oscar Niemeyer",work:"Figure Studies, 1999 (Art Institute of Chicago)",keys:"kadın bedeni = form\nküçük insan grupları = ölçek",src:"artic.edu · Figure Studies",url:"https://www.artic.edu/artworks/178909/figure-studies",label:"görsel: Niemeyer"},
    CRED+"Scarpa: Frascari'ye göre figürler tasarım geliştirme çizimlerinde sürekli bir varlık, ağırlıkla kadın nüleri.\nNiemeyer: Architizer'e göre eskizlerinde formu kadın bedeninden süzüyor ve binalara ölçek vermek için küçük insan grupları ekliyor: https://architizer.com/blog/practice/tools/architects-sketchbooks-oscar-niemeyer/");
}
function insanKolaj(){
  archTwo(
    {tag:"KOLAJ",name:"Mies van der Rohe",work:"Küçük Bir Şehir İçin Müze, 1941–43 (MoMA)",keys:"kesilmiş görüntü · silüet\nkolaj perspektif",src:"moma.org · iç perspektif",url:"https://www.moma.org/collection/works/757",label:"görsel: Mies kolajı"},
    {tag:"KOLAJ",name:"Alison ve Peter Smithson",work:"Golden Lane kolajı, 1952",keys:"hazır insan: sahne kurar\nhavada sokak",src:"drawingmatter.org · Smithson kolajları",url:"https://drawingmatter.org/alison-and-peter-smithsons-collages-as-reinventing-established-reality/",label:"görsel: Golden Lane"},
    CRED+"Mies: MoMA kaydı kesilmiş fotoğraf ve reprodüksiyonları anıyor; figürlerin içeriğini sayfaya bakarak teyit edin. Bir kaynak Mies'in gerçek insan yerine silüet, karalama ya da heykel görüntüsü kullandığını savunuyor.\nSmithson'lar: 1952 'havada sokak' kolajında Marilyn Monroe ve Joe DiMaggio.\nFinal bağlantısı: kesilmiş silüet figür, katmanlı final projesinin kendisi.");
}

/* ============ AĞAÇ ============ */
function agacIskelet(){
  light(); head("Ağaç","iskelet → kütle → ton");
  const gy=6.5, cxs=[2.9,6.7,10.5];
  ["1  iskelet","2  kütle","3  ton"].forEach((t,i)=>TXT(t,cxs[i]-1.5,2.05,3,0.4,{fontSize:22,bold:true,align:"center"}));
  cxs.forEach(cx=>L(cx-1.7,gy,cx+1.7,gy,{c:C.MID,w:1}));
  SKELETON(cxs[0],gy,1.1,0,6,21,{w0:8});
  TREE("yayvan",cxs[1],gy,3.3,2.5,1.2,"sil",C.INK,null,3,0.2);
  TREE("yayvan",cxs[2],gy,3.3,2.5,1.2,"out",C.INK,C.WHITE,3,0.2);
  SHADEHATCH(cxs[2],gy-1.2-1.25,1.65*0.9,1.25*0.9,26,C.INK,0.75);
  SHADOWELL(cxs[2]+1.0,gy,1.3,0.1,C.LIGHT);
  ["her dal ikiye ayrılır · incelir","taç = tek kütle","ışık yönü sabit: gölge aşağıda"].forEach((t,i)=>TXT(t,cxs[i]-1.7,gy+0.18,3.4,0.3,{fontSize:13,color:C.GREY,align:"center"}));
  NOTE("Ağacı üç adımda çiz: iskelet (gövde, dallanma), kütle (silüet), ton (gölge tarama).\nDallanma kuralı: her dal ikiye ayrılır, incelir; gövde yere genişleyerek basar.\nTaç bir küredir: ışık, ara ton, gölge — geçen haftaki küre.");
}
function planTree(kind,cx,cy,r){
  const dot=()=>E(cx,cy,r*0.075,r*0.075,{fill:C.INK,w:0});
  if(kind==="kontur"){ CROWN(LOBES(cx,cy,r*0.9,r*0.9,12,0.28,5,0.1),"out",C.INK,1.25); dot(); }
  if(kind==="daire"){ E(cx,cy,r,r,{c:C.INK,w:1.5}); dot(); }
  if(kind==="dallar"){
    E(cx,cy,r,r,{c:C.MID,w:0.75});
    const rnd=mkRnd(13);
    for(let i=0;i<6;i++){
      const a=i/6*Math.PI*2+0.3, x1=cx+Math.cos(a)*r*0.5, y1=cy+Math.sin(a)*r*0.5;
      L(cx,cy,x1,y1,{w:1.75});
      [-0.5,0.5].forEach(d=>{ const b=a+d+(rnd()-0.5)*0.2; L(x1,y1,x1+Math.cos(b)*r*0.42,y1+Math.sin(b)*r*0.42,{w:1}); });
    }
    dot();
  }
  if(kind==="doku"){
    CROWN(LOBES(cx,cy,r*0.9,r*0.9,12,0.28,5,0.1),"out",C.INK,1.25);
    const rnd=mkRnd(4);
    for(let i=0;i<30;i++){ const a=rnd()*Math.PI*2, d=Math.sqrt(rnd())*r*0.72; E(cx+Math.cos(a)*d,cy+Math.sin(a)*d,0.075,0.055,{c:C.INK,w:0.75}); }
    dot();
  }
  if(kind==="golge"){
    CROWN(LOBES(cx+r*0.3,cy+r*0.24,r*0.9,r*0.9,12,0.28,5,0.1),"sil",C.LIGHT);
    CROWN(LOBES(cx,cy,r*0.9,r*0.9,12,0.28,5,0.1),"out",C.INK,1.25); dot();
  }
  if(kind==="mevcut"){
    E(cx,cy,r,r,{c:C.INK,w:1.5});
    L(cx-r*0.55,cy-r*0.55,cx+r*0.55,cy+r*0.55,{w:1.5}); L(cx-r*0.55,cy+r*0.55,cx+r*0.55,cy-r*0.55,{w:1.5});
  }
}
function agacPlan(){
  light(); head("Planda ağaç","");
  const y=3.5, r=0.72;
  [["kontur","taç + gövde"],["daire","daire"],["dallar","dallar"],["doku","doku"],["golge","gölge"],["mevcut","mevcut ağaç"]].forEach((t,i)=>{
    const cx=1.9+i*2.0; planTree(t[0],cx,y,r);
    TXT(t[1],cx-1,y+r+0.28,2,0.3,{fontSize:15,color:C.GREY,align:"center"});
  });
  TXT("plan = taç dış çizgisi + gövde noktası",M,5.55,11.5,0.6,{fontSize:30,bold:true});
  TXT("taç çapı gerçek taç genişliği kadardır: 6 m → 1:100'de 6 cm",M,6.25,11.5,0.4,{fontSize:18,color:C.GREY});
  NOTE("Planda ağaç üstten görülür: taç dış çizgisi ve gövde noktası.\nAltı gösterim: taç ve gövde, soyut daire, dallar (çıplak ağaç), doku, gölgeli, mevcut ağaç sembolü (daire ve çarpı).\nÇap = taç genişliği; ölçekle orantılı.");
}
function agacKesit(){
  light(); head("Kesitte ağaç","kesilmez: silüettir.");
  const gy=6.1, xs=[2.1,5.0,7.9,10.8];
  xs.forEach(x=>L(x-1.2,gy,x+1.2,gy,{c:C.MID,w:1}));
  TREE("yayvan",xs[0],gy,2.3,1.9,1.5,"out",C.INK,C.WHITE,3,0.1);
  TREE("yayvan",xs[1],gy,2.3,1.9,1.5,"sil",C.INK,null,3,0.1);
  TREE("yayvan",xs[2],gy,2.3,1.9,1.5,"out",C.INK,C.WHITE,3,0.1); SKELETON(xs[2],gy-1.25,0.55,0,4,17,{w0:3});
  L(xs[3],gy,xs[3],gy-1.9,{w:2.5}); E(xs[3],gy-2.55,0.85,0.85,{c:C.INK,w:1.5});
  ["kontur","siluet","dallı","soyut"].forEach((t,i)=>TXT(t,xs[i]-1,gy+0.15,2,0.3,{fontSize:15,color:C.GREY,align:"center"}));
  NOTE("Kesitte ağaç binanın arkasında ya da yanında, kesit düzleminin dışında görünüş olarak çizilir: silüet.\nDört gösterim: kontur, siluet, dallı (gövde ve dallar görünür), soyut (daire ve çizgi).");
}
function agacPersp(){
  light(); head("Perspektifte ağaç","gövde yere basar · taç ışıkla biçimlenir · uzak: küçük, açık.");
  const hz=4.6, vpx=8.4;
  L(0.9,hz,12.4,hz,{c:C.BLUE,w:2}); TXT("ufuk çizgisi",9.4,hz+0.45,3,0.3,{fontSize:14,bold:true,color:C.BLUE,align:"right"});
  [{x:10.7,f:4.85,s:7,c:C.MID},{x:9.0,f:5.0,s:5,c:C.MID},{x:6.0,f:5.5,s:4,c:C.INK},{x:3.0,f:6.55,s:3,c:C.INK}].forEach(t=>{
    const Ht=2.0*(t.f-hz), W=Ht*0.62, Hc=Ht*0.68, tr=Ht*0.32;
    L(t.x,t.f,vpx,hz,{c:C.LIGHT,w:0.75,dash:"dash"});
    SHADOWELL(t.x+Ht*0.2,t.f,Ht*0.3,Ht*0.04,C.LIGHT);
    TREE("kure",t.x,t.f,W,Hc,tr,"out",t.c,C.WHITE,t.s,Math.max(0.03,W*0.05),t.c===C.INK?1.25:0.75);
    if(t.f>6) SHADEHATCH(t.x,t.f-tr-Hc/2,W/2*0.9,Hc/2*0.9,22,C.INK,0.75);
  });
  NOTE("Perspektifte ağaç: tepe ufkun üstünde, gövde yere basıyor. Uzaklaştıkça küçülür, çizgi ve ton açılır.\nGölge hep aynı yöne düşer. Yakın ağaçta tarama, uzakta yalnızca kontur.");
}
function agacUc(){
  light(); head("Aynı ağaç, üç görüntü","kesit · plan · perspektif");
  const cx=3.7, gy=4.3, W=2.2;
  L(cx-1.8,gy,cx+1.8,gy,{c:C.MID,w:1});
  TREE("yayvan",cx,gy,W,1.5,0.8,"out",C.INK,C.WHITE,3,0.1);
  const py=5.85, pr=1.1;
  CROWN(LOBES(cx,py,pr*0.9,pr*0.9,12,0.28,3,0.1),"out",C.INK,1.25); E(cx,py,0.07,0.07,{fill:C.INK,w:0});
  [cx-W/2,cx+W/2].forEach(x=>L(x,2.75,x,py,{c:C.BLUE,w:1,dash:"dash"})); L(cx,gy,cx,py,{c:C.BLUE,w:1,dash:"dash"});
  TXT("kesit",0.9,2.75,1.5,0.3,{fontSize:14,bold:true,color:C.BLUE}); TXT("plan",0.9,py-0.15,1.5,0.3,{fontSize:14,bold:true,color:C.BLUE});
  // perspektif
  const hz=4.35, px=9.7, f=6.2;
  L(7.0,hz,12.4,hz,{c:C.BLUE,w:1.5}); TXT("perspektif",7.0,2.05,3,0.3,{fontSize:14,bold:true,color:C.BLUE});
  SHADOWELL(px+0.7,f,1.0,0.1,C.LIGHT);
  TREE("kure",px,f,2.3,1.9,1.3,"out",C.INK,C.WHITE,3,0.1,1.25);
  SHADEHATCH(px,f-1.3-0.95,2.3/2*0.9,1.9/2*0.9,22,C.INK,0.75);
  NOTE("Aynı ağacın üç görüntüsü. Kesitteki taç genişliği plandaki taç çapına eşit; kesikli çizgiler izdüşümü gösteriyor.\nBugünkü alıştırma föyü (Üç Ağaç: Plan ve Kesit) bu ilişkiyi çalıştırıyor.");
}
function agacTac(){
  light(); head("Taç biçimleri","");
  const gy=6.0, xs=[1.9,3.95,6.0,8.05,10.1,12.0];
  L(0.9,gy,12.4,gy,{w:1});
  TREE("yayvan",xs[0],gy,1.9,1.4,1.0,"sil",C.INK,null,3,0.14);
  TREE("kure",xs[1],gy,1.4,1.4,1.0,"sil",C.INK,null,9,0.12);
  TREE("sutun",xs[2],gy,0.65,2.7,0.6,"sil",C.INK,null,5,0.1);
  TREE("konik",xs[3],gy,1.3,2.6,0.5,"sil",C.INK,null,4,0.1);
  TREE("semsiye",xs[4],gy,1.95,0.85,1.7,"sil",C.INK,null,2,0.12);
  SKELETON(xs[5]-0.1,gy,0.62,0,6,21,{w0:4});
  [["yayvan","çınar"],["küre","akçaağaç"],["sütun","kavak · servi"],["konik","ladin"],["şemsiye","fıstık çamı"],["çıplak","kış"]].forEach((t,i)=>{
    TXT(t[0],xs[i]-1,gy+0.15,2,0.3,{fontSize:16,bold:true,align:"center"}); TXT(t[1],xs[i]-1,gy+0.5,2,0.3,{fontSize:13,color:C.GREY,align:"center"});
  });
  NOTE("Altı taç biçimi: yayvan, küre, sütun, konik, şemsiye, çıplak (kış).\nÖrnek türler yaklaşık; öğrenci kendi gözlemleyeceği türü seçsin, biçimi tanısın. Ağacı türüyle değil biçimiyle çiziyoruz.");
}
function agacSoyut(){
  light(); head("Soyut ağaç","kesit ve plan aynı soyutlama düzeyinde.");
  const gy=4.55, py=5.95, xs=[2.4,4.7,7.0,9.3,11.6];
  L(0.9,5.25,12.4,5.25,{c:C.LIGHT,w:1});
  TXT("kesit",0.9,3.2,1.2,0.3,{fontSize:13,bold:true,color:C.BLUE}); TXT("plan",0.9,py-0.15,1.2,0.3,{fontSize:13,bold:true,color:C.BLUE});
  TREE("yayvan",xs[0],gy,1.4,1.0,1.0,"out",C.INK,C.WHITE,3,0.07); CROWN(LOBES(xs[0],py,0.45,0.45,12,0.28,3,0.1),"out",C.INK,1.25); E(xs[0],py,0.04,0.04,{fill:C.INK,w:0});
  TREE("yayvan",xs[1],gy,1.4,1.0,1.0,"sil",C.INK,null,3,0.07); CROWN(LOBES(xs[1],py,0.45,0.45,12,0.28,3,0.1),"sil",C.INK);
  L(xs[2],gy,xs[2],gy-1.1,{w:2.5}); E(xs[2],gy-1.55,0.5,0.5,{c:C.INK,w:1.5}); E(xs[2],py,0.5,0.5,{c:C.INK,w:1.5}); E(xs[2],py,0.04,0.04,{fill:C.INK,w:0});
  L(xs[3],gy,xs[3],gy-1.1,{w:2.5}); E(xs[3],gy-1.55,0.5,0.5,{fill:C.INK,w:0}); E(xs[3],py,0.5,0.5,{fill:C.INK,w:0});
  L(xs[4],gy,xs[4],gy-2.0,{w:2}); E(xs[4],gy-2.08,0.08,0.08,{fill:C.INK,w:0}); E(xs[4],py,0.07,0.07,{fill:C.INK,w:0});
  ["ayrıntılı","siluet","daire","dolu","nokta"].forEach((t,i)=>TXT(t,xs[i]-1,6.6,2,0.3,{fontSize:15,color:C.GREY,align:"center"}));
  NOTE("Beş soyutlama düzeyi: ayrıntılı kontur → siluet → daire ve çizgi → dolu daire → çizgi ve nokta.\nAynı çizimde tek düzey kullan; plan ve kesitte aynı düzeyde kal. Mimari çizimlerde en yaygın olanı sondaki iki düzey.");
}
function agacOlcek(){
  light(); head("Ağaç, insan, yapı","aynı çizgide · 1:200");
  const k=0.30, gy=6.0; L(0.9,gy,12.4,gy,{w:1.25});
  R(1.2,gy-10*k,8*k,10*k,{w:2}); L(1.2,gy-3.3*k,1.2+8*k,gy-3.3*k,{c:C.MID,w:0.75}); L(1.2,gy-6.6*k,1.2+8*k,gy-6.6*k,{c:C.MID,w:0.75});
  BODY("stand",4.5,gy,1.75*k,"sil");
  TREE("yayvan",6.3,gy,6*k,4*k,2*k,"out",C.INK,C.WHITE,3,0.05,1.25);
  TREE("sutun",8.5,gy,2.5*k,9.5*k,2.5*k,"out",C.INK,C.WHITE,5,0.05,1.25);
  TREE("konik",10.6,gy,5*k,8*k,2*k,"out",C.INK,C.WHITE,4,0.05,1.25);
  [["3 kat · 10 m",2.4],["insan 1,75 m",4.5],["6 m",6.3],["12 m",8.5],["10 m",10.6]].forEach(t=>TXT(t[0],t[1]-0.9,gy+0.12,1.8,0.3,{fontSize:13,color:C.GREY,align:"center"}));
  const by=gy+0.78;
  L(1.2,by,2.7,by,{w:1.5}); L(2.7,by,4.2,by,{c:C.MID,w:1.5});
  [1.2,2.7,4.2].forEach(x=>L(x,by-0.07,x,by+0.07,{w:1.25}));
  TXT("0",1.1,by+0.1,0.3,0.25,{fontSize:12,color:C.GREY}); TXT("5",2.6,by+0.1,0.3,0.25,{fontSize:12,color:C.GREY}); TXT("10 m",4.0,by+0.1,0.8,0.25,{fontSize:12,color:C.GREY});
  NOTE("1:200'de bir yapı, bir insan ve üç ağaç. İnsan 0,5 cm; üç katlı yapı 5 cm; ağaçlar 3–6 cm.\nÖlçek çubuğu 0–5–10 m. Ağaç boyutları yaklaşık değerlerdir.");
}
function agacZemin(){
  light(); head("Zemin ve gölge","çevre = zemin + gölge + doku");
  const w=3.5,h=1.9, xs=[0.9,4.75,8.6], ys=[2.1,4.55];
  const P=(i)=>({x:xs[i%3],y:ys[Math.floor(i/3)]});
  for(let i=0;i<6;i++){ const q=P(i); R(q.x,q.y,w,h,{c:C.LIGHT,w:1}); }
  let q=P(0); GRASS(q.x+0.1,q.y+0.1,w-0.2,h-0.2,5);
  q=P(1); GRAVEL(q.x+0.1,q.y+0.1,w-0.2,h-0.2,7);
  q=P(2); WATER(q.x+0.1,q.y+0.15,w-0.2,h-0.3,3);
  q=P(3); PAVING(q.x+0.5,q.y+0.45,w-1.0,h-0.55);
  q=P(4); { const g=q.y+1.55; L(q.x+0.1,g,q.x+w-0.1,g,{c:C.MID,w:1}); TREE("kure",q.x+0.8,g,0.8,0.8,0.55,"sil",C.INK,null,5,0.05);
    for(let i=0;i<13;i++){ const x=q.x+0.95+i*0.17; L(x,g,x+0.3,g-0.2,{w:0.75}); } }
  q=P(5); { const g=q.y+1.6; L(q.x+0.1,g,q.x+w-0.1,g,{c:C.MID,w:1});
    [[0.9,0.9,0.7,3],[1.95,0.7,0.55,7],[2.75,0.8,0.62,9]].forEach(a=>CROWN(LOBES(q.x+a[0],g-a[2]*0.5,a[1]/2,a[2]/2,9,0.32,a[3],0.12),"out",C.INK,1)); }
  ["çim · kısa vuruş","çakıl · nokta","su · yatay çizgi","döşeme · perspektifte daralır","gölge · tarama","çalı · lobların birleşimi"].forEach((t,i)=>{
    const a=P(i); TXT(t,a.x,a.y+h+0.1,w,0.3,{fontSize:14,color:C.GREY});
  });
  NOTE("Zemin dokuları: çim kısa vuruş kümeleri (van Gogh'un kümeleri), çakıl nokta, su yatay çizgi, döşeme perspektifte daralır.\nGölge ağacı ve insanı yere bağlar; ışık yönü her çizimde aynı olmalı.");
}
function agacPratik(){
  light(); head("Ağaç çizme pratikleri","");
  LIST([["1","iskelet – silüet – ton","aynı ağaç üç kez"],["2","pencereden çıplak ağaç","dallanmayı çiz"],["3","30 saniyelik ağaç","yalnızca kütle"],
        ["4","plan ve kesit eşleştir","aynı ağaç, iki görüntü"],["5","soyutlama merdiveni","ayrıntılıdan noktaya beş adım"],["6","yaprak kütlesi","dolaşık tarama, noktalama"]],M,2.15,0.78,26,10.8);
  NOTE("Pratikler:\n1) Aynı ağacı üç kez: iskelet, silüet, ton.\n2) Pencereden çıplak ağaç: kışın dallanma yapısı görünür.\n3) 30 sn: yalnızca kütle.\n4) Plan ve kesit eşleştir.\n5) Beş soyutlama düzeyi.\n6) Yaprak kütlesi için geçen haftaki taramalar (dolaşık tarama, noktalama).");
}

/* ---------- mimar ağaç çizimleri ---------- */
function mimarAgac(){
  light(); head("Mimarlar ağacı nasıl çizer?","");
  LIST([["1","Mahony · Wright","çerçeveyi kıran ağaç"],["2","Asplund · Lewerentz","plan: her çam tek tek"],["3","Burle Marx","plan: bitki = leke"],["4","Rudolph","mürekkep perspektif, kesit"],["5","Le Corbusier","ağaç sahanın parçası"]],M,2.15,0.85,28,10.8);
  TXT("ayrıca: Siza (okaliptüs), Barragán (jakaranda): ağaç tasarımı belirler.",M,6.55,11.5,0.4,{fontSize:18,color:C.GREY});
  NOTE("Siza'nın Boa Nova Çay Evi: yakındaki rododendron ve dev okaliptüs tasarım yaklaşımını etkilemiş (söyleşi). Barragán Casa Gilardi'yi sahadaki büyük jakarandanın çevresinde kurmuş.\nAğaç süs değil, tasarım girdisi.");
}
function agacMahony(){
  archOne("PERSPEKTİF","Mahony · Wright","Wasmuth Portfolio, 1910–11",
    "çerçeveyi kıran ağaç\nyaprak yaprak ↔ üçgen ve kare","Frank Lloyd Wright Vakfı · Marion Mahony","https://franklloydwright.org/a-powerful-brand-marion-mahony/",
    "görsel: Wasmuth perspektifi",
    CRED+"Vakfa göre Mahony yaprakları ve çim saplarını tek tek, binayla aynı keskinlikte ve aynı düzlemde çiziyor; Japon baskılarından gelen bir ayrıntı: ağaçlar resim çerçevesini kırıyor.\nBir yorumcuya göre Wright, Wasmuth yeniden çiziminde yaprak kütlesini küçük üçgen ve karelere indirmiş (ArchiTech Gallery). Etkinin Mahony'den mi Wright'tan mı geldiği tartışmalı.\nFinal bağlantısı: çerçeveyi kıran ağaç = katman.");
}
function agacAsplund(){
  archOne("PLAN","Asplund · Lewerentz","Skogskyrkogården (Woodland Cemetery)",
    "plan: çamlar tek tek\npeyzaj anıtsallığı taşır","MoMA · plan ve kesit, 1937","https://www.moma.org/collection/works/148",
    "görsel: Skogskyrkogården planı",
    CRED+"1915 yarışma planında her çam tek tek işlenmiş. MoMA'da ayrıca kapel perspektif krokisi (c. 1918–20): https://www.moma.org/collection/works/319\nMoMA yorumuna göre tasarımcılar anıtsallığı yapıya değil peyzaja bırakmış.");
}
function agacBurle(){
  archOne("PLAN","Roberto Burle Marx","Duque de Caxias Meydanı planı, 1948",
    "bitki türü = leke\nplan = soyut resim\nkodlama = lejant","MoMA · Duque de Caxias Meydanı","https://www.moma.org/collection/works/127",
    "görsel: Burle Marx planı",
    CRED+"Peyzaj mimarı ve ressam, mimar değil. Planları guaşla yapılmış; her bitki türü ayrı kodlanmış. İlk bitki çizimlerini Berlin'de yapmış.\nTremaine plajevi planı: https://www.moma.org/collection/works/78\nZentrum Paul Klee'de 17 Ekim 2026 – 7 Şubat 2027 arasında sergisi var (Modernismo tropical).\nBağlantı: 2. haftadaki lejant fikri.");
}
function agacRudolph(){
  archOne("KESİT · PERSPEKTİF","Paul Rudolph","ofisin perspektifli kesiti, 1964",
    "mürekkep\nölçekli figür ve bitki","Library of Congress · perspektifli kesit","https://www.loc.gov/item/2010648344",
    "görsel: Rudolph kesit perspektifi",
    CRED+"Met'in 'Materialized Space' sergisine göre çizimleri gevşek eskizler değil, ölçekli figür, bitki örtüsü ve ince işçilikle bitirilmiş. Kaynaklar ağaç çizim yöntemini anlatmıyor, sonuca bakın.\nBir de ev perspektifi: https://www.loc.gov/item/2004675224");
}
function agacLC(){
  archOne("KROKİ","Le Corbusier","Album Punjab, 1951",
    "ağaç sahanın parçası\nkır yolunu ağaçlarıyla koru","Drawing Matter · Album Punjab","https://drawingmatter.org/le-corbusier-album-punjab-1951/",
    "görsel: Album Punjab",
    CRED+"B. V. Doshi'nin aktardığına göre Chandigarh'da sahada ilk işi Himalayaları, çıplak araziyi ve birkaç mango ağacını çizmek olmuş. Album Punjab notlarında 'kır yolunu ağaçlarıyla ve genişliğiyle koru' deniyor.\nAğaç çizimine eski ilgisi: 1906 civarı çam dalları (The Open Hand): https://mitp-arch.mitpress.mit.edu/pub/beroqpb8");
}

module.exports={mimarInsan,insanSiza,insanLC,insanLina,insanBeden,insanKolaj,agacIskelet,agacPlan,agacKesit,agacPersp,agacUc,agacTac,agacSoyut,agacOlcek,agacZemin,agacPratik,
  mimarAgac,agacMahony,agacAsplund,agacBurle,agacRudolph,agacLC};
