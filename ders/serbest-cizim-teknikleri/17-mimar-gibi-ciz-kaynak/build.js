/* Mimar gibi çiz (taklit föyleri): tek kaynaktan PPTX (düzenlenebilir) + HTML→PDF (baskı). Ölçüler mm, A4 dikey. */
const fs=require("fs"), path=require("path"), pptxgen=require("pptxgenjs");
const IMG=process.env.IMG||path.join(__dirname,"gorseller"), OUT=process.argv[2]||".", NAME="17-mimar-gibi-ciz-A4";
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
  T("IMC321  ·  SERBEST ÇİZİM TEKNİKLERİ  ·  MİMAR GİBİ ÇİZ "+no,M,13,W*.72,{fs:8,c:G,sp:.8});
  T(title,M,18,W*.8,{fs:20,b:1});
  T(sub,M,28,W,{fs:10,c:G});
  if(ad){ T("Ad Soyad",PW-M-62,22.4,16,{fs:8,c:G}); L(PW-M-46,25.8,PW-M,25.8,{c:G,lw:.5}); }
  L(M,34.5,PW-M,34.5,{lw:1});
}
const sun=(x,y)=>{ E(x,y,1.7,1.7,{lw:.75}); L(x+2.6,y+2.6,x+7,y+7,{lw:.75}); L(x+7,y+7,x+4.9,y+6.5,{lw:.75}); L(x+7,y+7,x+6.5,y+4.9,{lw:.75}); };
const FIG=(k,cx,gy,H,o={})=>{ const [a,b]=D[k], w=H*a/b; P.el.push({k:"i",key:k,x:cx-w/2,y:gy-H,w,h:H,op:o.op??1}); return w; };
const FIT=(k,x,gy,w,H,o={})=>{ const [a,b]=D[k], h=Math.min(H,w*b/a); FIG(k,x+w/2,gy,h,o); return h; };
const box=(x,y,w,h)=>R(x,y,w,h,{c:Lt});
const base=(x1,x2,y)=>L(x1,y,x2,y,{c:Lt,lw:.75});

/* ================= 1 · İNSANI TAKLİT ET ================= */
page("MİMAR GİBİ ÇİZ 1 · İnsanı taklit et. Süre önerisi: 25 dk (figür başına yaklaşık 3 dk).\nÖnce 10 saniye bakın, sonra sorun: kontur mu, dolu leke mi, karalama mı? Hangi parça abartılmış, hangisi yok? Sonra aynı boyda, tek seferde çizsinler; silgi yok.\nKesikli çizgi figürün en üst noktası, düz çizgi zemin.\nİp ucu: SANAA, Murcutt ve Le Corbusier'de önce dış çizgiyi çizip sonra içini doldurun. Van Doesburg'da yalnızca yatay ve düşey çizgi var. Gehry'de çizgiler üst üste biner, hız önemli.\nFigürler sizin gönderdiğiniz görsellerden; mimar adları o görsellerdeki yazılardan alındı. Son figürün adı görselde yazmıyordu. Kaynak ve tarihleri doğrulayıp künye eklemeniz önerilir.");
head("1","Mimarın İnsanını Taklit Et","Önce bak: kontur mu, leke mi, karalama mı? Sonra aynı boyda, tek seferde çiz.",1);
{ const g=8,cw=(W-g)/2,rh=60.5,H=44; [["sanaa","SANAA","dolu siluet, uzun bacak"],["gropius","Walter Gropius","düz kontur, birkaç iç çizgi"],["murcutt","Glenn Murcutt","leke, baş ayrı"],["moller","C. F. Møller","ince kontur, tek ayrıntı"],["corbusier","Le Corbusier","dolu siluet, kol yukarıda"],["doesburg","Theo van Doesburg","yalnızca kareler"],["gehry","Frank Gehry","üst üste karalama"],["adsiz","adı bilinmiyor","tek kontur, palto"]].forEach((q,i)=>{
    const x=M+(i%2)*(cw+g), gy=85+Math.floor(i/2)*rh, w=cw*.44; const h=FIT(q[0],x,gy,w,H); CAP(q[1],q[2],x-3,gy+2,w+6);
    L(x+w+4,gy-h,x+cw,gy-h,GHOST); base(x+w+4,x+cw,gy); }); }

/* ================= 2 · DİLİ AL, POZU DEĞİŞTİR ================= */
page("MİMAR GİBİ ÇİZ 2 · İnsanın dilini yeni poza taşı. Süre önerisi: 25 dk.\nTaklitten dile geçiş: aynı çizgi mantığıyla mimarın hiç çizmediği bir pozu çizecekler. Oturan kutusundaki kısa çizgi oturağın yüksekliği.\nSoru: SANAA'nın insanı nasıl oturur? Van Doesburg yürüyeni kaç dikdörtgenle anlatır?\nBakılacaklar: çizgi kalınlığı, baş–gövde oranı ve ayrıntı miktarı örnekle aynı mı?");
head("2","Dilini Al, Pozu Değiştir","Mimarın hiç çizmediği insanı, onun çizgisiyle çiz.",1);
{ const x0=M+36,g=4,cw=(W-36-2*g)/3,h=43,gp=4; ["yürüyen","oturan","iki kişi"].forEach((t,i)=>T(t,x0+i*(cw+g),38.5,cw,{fs:9.5,b:1,al:"center"}));
  [["sanaa","SANAA"],["gropius","Walter Gropius"],["murcutt","Glenn Murcutt"],["moller","C. F. Møller"],["doesburg","Theo van Doesburg"]].forEach((q,j)=>{ const y=44+j*(h+gp),gy=y+h-4; FIT(q[0],M,gy-3.5,30,34); T(q[1],M-2,gy-1.5,34,{fs:9,b:1,al:"center"});
    for(let i=0;i<3;i++){ const x=x0+i*(cw+g); box(x,y,cw,h); base(x+3,x+cw-3,gy); if(i===1) L(x+cw*.38,gy-9,x+cw*.62,gy-9,{c:Lt,lw:1}); } }); }

/* ================= 3 · AĞACI TAKLİT ET ================= */
page("MİMAR GİBİ ÇİZ 3 · Ağacı taklit et. Süre önerisi: 35 dk (ağaç başına yaklaşık 4 dk).\nÖnce vuruşu bulsunlar: Tessenow'da dal çizgi, yaprak kısa bir kıvrım ya da nokta. Olbrich'te ağaç siyah kütle, ışık beyaz bırakılan çizikler. Baillie Scott'ta gölge tarafı dolu, ışık tarafı boş. Viollet-le-Duc'te yapraklar küme küme, dallar arada görünür. Taut'ta orman, aynı küçük işaretin tekrarı.\nGrupta ve ormanda hepsini kopyalamak gerekmez: aynı vuruşla bir parçasını çizmek yeter.\nKaynaklar (telif süresi dolmuş): H. Tessenow, Hausbau und dergleichen, 1916; J. M. Olbrich, Ideen, 1904; M. H. Baillie Scott, Houses and Gardens, 1906; E. Viollet-le-Duc, Histoire de l'habitation humaine, 1875 (onun çiziminden gravür); B. Taut, Alpine Architektur, 1919. Çevredeki yapılar ayıklandı.");
head("3","Mimarın Ağacını Taklit Et","Önce vuruşu bul: çizgi mi, nokta mı, leke mi? Sonra aynısını çiz.",1);
{ const g=8,cw=(W-g)/2,rh=60.5,H=45; const C=[["t_grup","Heinrich Tessenow","kış: dal ve kısa vuruş"],["t_genc","Heinrich Tessenow","genç ağaç: çizgi ve nokta"],["v_agac","Viollet-le-Duc","yaprak kümesi"],["s_koni","M. H. Baillie Scott","yarısı gölge, yarısı ışık"],["o_saksi","J. M. Olbrich","budanmış kutu"],["s_plan","M. H. Baillie Scott","planda: gölge bir yanda"]];
  C.forEach((q,i)=>{ const x=M+(i%2)*(cw+g), gy=85+Math.floor(i/2)*rh, w=cw*.47; FIT(q[0],x,gy,w,H); CAP(q[1],q[2],x-3,gy+2,w+6); if(q[0]==="s_plan"){ [[0,0],[1,0],[0,1],[1,1]].forEach(p=>E(x+w+13+p[0]*21,gy-30.5+p[1]*21.5,8.8,8.8,GHOST)); } else base(x+w+4,x+cw,gy); });
  const y=227; [["o_kutle","J. M. Olbrich","siyah kütle, beyaz çizikler"],["b_orman","Bruno Taut","orman: aynı küçük çam"]].forEach((q,i)=>{ const x=M+i*(cw+g); const [a,b]=D[q[0]], h=Math.min(23,(i?cw:cw*.75)*b/a); T(q[1],x,y-6,30,{fs:10,b:1}); T(q[2],x+(i?22:25),y-5.7,55,{fs:8.5,c:G}); FIG(q[0],x+cw/2,y+23.5,h); base(x,x+cw,y+52); }); }
T("Tessenow 1916 · Viollet-le-Duc 1875 · Baillie Scott 1906 · Olbrich 1904 · Taut 1919",M,284.5,W,{fs:7,c:G});

/* ================= 4 · DİLİ AL, AĞACI DEĞİŞTİR ================= */
page("MİMAR GİBİ ÇİZ 4 · Ağacın dilini yeni ağaca taşı. Süre önerisi: 30 dk.\nİkinci sütunda ağacın biçimi hep aynı (silik taç ve gövde); yalnızca vuruş değişiyor. Böylece öğrenci dilin biçimden ayrı bir karar olduğunu görür. Üçüncü sütunda aynı dille kendi ağaç grubunu kurar.\nEn altta bir mimarın insanı ile bir mimarın ağacı aynı zeminde buluşur: ikisinin dili birbirine uyuyor mu? Leke insan ile leke ağaç, kontur insan ile çizgi ağaç kolay eşleşir; zıt seçimler de tartışılabilir. İnsan boyu ağacın ölçeğini belirler.");
head("4","Dilini Al, Ağacı Değiştir","Ağaç hep aynı, yalnızca çizgisi değişiyor.",1);
{ const s=31,x1=M+38,g=4,w1=48,x2=x1+w1+g,w2=W-38-w1-g,h=33,gp=3.2; T("vuruş",M,38.5,s,{fs:9.5,b:1,al:"center"}); T("aynı ağaç",x1,38.5,w1,{fs:9.5,b:1,al:"center"}); T("üç ağaç, senin",x2,38.5,w2,{fs:9.5,b:1,al:"center"});
  [["d_tess","Tessenow"],["d_olb","Olbrich"],["s_plan1","Baillie Scott"],["d_vio","Viollet-le-Duc"],["d_taut","Taut"]].forEach((q,j)=>{ const y=44+j*(h+gp); const k=27; I(q[0],M+2,y,k,k); T(q[1],M,y+k+1.2,s,{fs:9,b:1,al:"center"}); box(x1,y,w1,h); box(x2,y,w2,h); const cx=x1+w1/2,gy=y+h-3; base(x1+3,x1+w1-3,gy); base(x2+3,x2+w2-3,gy); E(cx,y+12.5,12,9.5,GHOST); L(cx-.9,y+22,cx-1.3,gy,GHOST); L(cx+.9,y+22,cx+1.3,gy,GHOST); });
  const y=228.5; LBL("BİRLİKTE",M,y); T("bir mimarın insanı, bir mimarın ağacı, aynı zemin",M+22,y+.1,100,{fs:8.5,c:G}); box(M,y+5.5,W,42); base(M+4,PW-M-4,y+42.5); T("insan",M,y+50.5,10,{fs:8.5,c:G}); L(M+10,y+54,M+70,y+54,{c:G,lw:.5}); T("ağaç",M+90,y+50.5,10,{fs:8.5,c:G}); L(M+99,y+54,M+160,y+54,{c:G,lw:.5}); }

/* ================= ÇIKTI ================= */
const mm=v=>v/25.4;
function toPptx(){
  const p=new pptxgen(); p.defineLayout({name:"A4P",width:mm(PW),height:mm(PH)}); p.layout="A4P"; p.title="Mimar Gibi Çiz"; p.author="IMC321 Serbest Çizim Teknikleri";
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
  fs.writeFileSync(path.join(OUT,NAME+".html"),`<!doctype html><html lang="tr"><meta charset="utf-8"><title>Mimar Gibi Çiz</title><style>@page{size:210mm 297mm;margin:0}*{margin:0;box-sizing:border-box}section{position:relative;width:210mm;height:297mm;overflow:hidden;page-break-after:always;background:#fff}section>*{position:absolute}svg{left:0;top:0;width:210mm;height:297mm}.t{font-family:Arial,"Liberation Sans",sans-serif;line-height:1.2;white-space:pre}</style>${body}</html>`);
}
(async()=>{ toHtml(); await toPptx();
  const {chromium}=require("playwright"); const b=await chromium.launch(); const g=await b.newPage(); await g.goto("file://"+path.resolve(OUT,NAME+".html")); await g.waitForLoadState("networkidle");
  const bad=await g.evaluate(()=>[...document.querySelectorAll(".t")].filter(d=>{ const r=document.createRange(); r.selectNodeContents(d); const a=r.getBoundingClientRect(),b=d.getBoundingClientRect(); return a.width>b.width+1; }).map(d=>d.textContent.slice(0,60)));
  console.log("genişliğini aşan metin:",bad.length?bad:"yok");
  await g.pdf({path:path.join(OUT,NAME+".pdf"),preferCSSPageSize:true,printBackground:true}); await b.close(); console.log("sayfa:",pages.length);
})();
