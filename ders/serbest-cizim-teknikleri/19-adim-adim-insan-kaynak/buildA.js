/* İnsan föyleri: tek kaynaktan PPTX (düzenlenebilir) + HTML→PDF (baskı). Ölçüler mm, A4 dikey. */
const fs=require("fs"), path=require("path"), pptxgen=require("pptxgenjs");
const IMG=process.env.IMG||path.join(__dirname,"gorseller"), OUT=process.argv[2]||".", NAME="19-adim-adim-insan-A4";
const D=JSON.parse(fs.readFileSync(path.join(IMG,"dims.json"),"utf8"));
const K="1A1A1A", G="707070", Lt="B9BEC4", F="Arial", PW=210, PH=297, M=16, W=PW-2*M;
const pages=[]; let P;
const page=(note)=>{ P={el:[],note}; pages.push(P); };
const T=(t,x,y,w,o={})=>P.el.push({k:"t",t,x,y,w,h:o.h||(o.fs||9)*0.3528*1.3,fs:9,c:K,al:"left",...o});
const I=(key,x,y,w,h,o={})=>{ const a=D[key].w,b=D[key].h; const s=Math.min(w/a,h/b), iw=a*s, ih=b*s;
  P.el.push({k:"i",key,x:x+(w-iw)*(o.ax??.5),y:y+(h-ih)*(o.ay??.5),w:iw,h:ih,op:o.op??1}); };
const L=(x1,y1,x2,y2,o={})=>P.el.push({k:"l",x1,y1,x2,y2,c:K,lw:.75,...o});
const R=(x,y,w,h,o={})=>P.el.push({k:"r",x,y,w,h,c:K,lw:.75,...o});
const E=(cx,cy,rx,ry,o={})=>P.el.push({k:"e",cx,cy,rx,ry:ry??rx,c:K,lw:.75,...o});
const LBL=(t,x,y,w)=>T(t,x,y,w||W,{fs:9,b:1,sp:.8});
const CAP=(a,b,x,y,w,al)=>{ T(a,x,y,w,{fs:10,b:1,al:al||"center"}); if(b) T(b,x,y+4.6,w,{fs:8.5,c:G,al:al||"center"}); };
const GHOST={c:Lt,lw:.75,dash:1};
function head(no,title,sub,ad){
  T("IMC321  ·  SERBEST ÇİZİM TEKNİKLERİ  ·  ADIM ADIM İNSAN "+no,M,13,W*.72,{fs:8,c:G,sp:.8});
  T(title,M,18,W*.8,{fs:20,b:1});
  T(sub,M,28,W,{fs:10,c:G});
  if(ad){ T("Ad Soyad",PW-M-62,22.4,16,{fs:8,c:G}); L(PW-M-46,25.8,PW-M,25.8,{c:G,lw:.5}); }
  L(M,34.5,PW-M,34.5,{lw:1});
}
const sun=(x,y)=>{ E(x,y,1.7,1.7,{lw:.75}); L(x+2.6,y+2.6,x+7,y+7,{lw:.75}); L(x+7,y+7,x+4.9,y+6.5,{lw:.75}); L(x+7,y+7,x+6.5,y+4.9,{lw:.75}); };
const BL="2A6289";
/* cm cinsinden çizilen görseli, (0,0) noktası (x,y) mm'ye gelecek biçimde s mm/cm ölçekle yerleştir */
const YER=(k,x,y,s,op)=>{ const d=D[k]; P.el.push({k:"i",key:k,x:x+d.x0*s,y:y-d.y1*s,w:(d.x1-d.x0)*s,h:(d.y1-d.y0)*s,op:op??1}); };
const PG=(pts,o={})=>P.el.push({k:"p",pts,c:K,lw:.75,...o});
const OVAL=(cx,cy,rx,ry,a,o)=>PG(Array.from({length:48},(_,i)=>{ const t=i/48*6.28319,X=rx*Math.cos(t),Y=ry*Math.sin(t); return [cx+X*Math.cos(a)-Y*Math.sin(a),cy+X*Math.sin(a)+Y*Math.cos(a)]; }),o);
const OK=(x,y,dx,dy,o={})=>{ const c={c:BL,lw:1.75,...o},t=Math.atan2(dy,dx),q=o.uc??3; L(x,y,x+dx,y+dy,c); [.5,-.5].forEach(e=>L(x+dx,y+dy,x+dx-q*Math.cos(t+e),y+dy-q*Math.sin(t+e),c)); };
const FA=.2, box=(x,y,w,h)=>R(x,y,w,h,{c:Lt}); const g4=4,c4=(W-3*g4)/4,CX=i=>M+i*(c4+g4)+c4/2;
const BASLIK=(ad,y)=>ad.forEach((t,i)=>T((i+1)+"  "+t,CX(i)-c4/2,y,c4,{fs:10,b:1,al:"center"}));
const NOTG="\nÇizimler bu ders için üretildi.";
const BLOK=(ad,on,y,o)=>{ LBL(ad,M,y); [0,1,2,3].forEach(i=>{ YER(on+(i+1),CX(i)+(o.kx||0)*o.s,y+4+o.h1-o.g1*o.s,o.s); box(M+i*(c4+g4),y+7+o.h1,c4,o.h2); YER(on+Math.max(1,i),CX(i)+(o.kx||0)*o.s2,y+7+o.h1+o.h2-3-o.g1*o.s2,o.s2,FA); }); };
const AD1=["elips","blok","eklem","kontur"], AD2=["omuz","baş ve yön","kol ve bacak","kontur"];
page("Süre önerisi: 20 dk. Üst sıra örnek, alt sıra öğrencinin. Silik çizgi bir önceki adım: üstünden giderek yeni adımı kurarlar. Boylar kutuda biraz küçük, oran aynı."+NOTG);
head("1","Önden ve Yandan","Üstte örnek, altta sen. Silik çizginin üstüne sıradaki adımı çiz.",1); BASLIK(AD1,38.5); BLOK("ÖNDEN","on",44,{s:.3,h1:53,h2:60,s2:.315,g1:0}); BLOK("YANDAN","yd",166,{s:.3,h1:53,h2:60,s2:.315,g1:0,kx:-6});
page("Süre önerisi: 20 dk. Yürüyende önce iki bacağın açısı, oturanda önce sandalye. Bitiren öğrenci aynı pozu ters yöne çizsin."+NOTG);
head("2","Yürüyen ve Oturan","Önce bacakların açısı, sonra gövde.",1); BASLIK(AD1,38.5); BLOK("YÜRÜYEN","yu",44,{s:.3,h1:53,h2:60,s2:.315,g1:0}); BLOK("OTURAN","ot",166,{s:.36,h1:53,h2:60,s2:.38,g1:0,kx:-19});
page("Süre önerisi: 20 dk. Üç durum da omuz elipsiyle başlar. Örnekler 1:20 gerçek ölçekte: omuz 24 mm. PDF'i %100 basın."+NOTG);
head("3","Planda İnsan","Üstten bak: önce omuz, sonra baş ve yön. Örnekler 1:20.",1); BASLIK(AD2,38.5);
[["AYAKTA","pay",44,21,30,9],["YÜRÜYEN","pyr",108,49,52,21.5],["OTURAN","por",224-3,0,0,7]].forEach((q,j)=>{ if(j===2) return; const [t,on,y,h1,h2,up]=q; LBL(t,M,y); [0,1,2,3].forEach(i=>{ YER(on+(i+1),CX(i),y+4+h1-up,.5); box(M+i*(c4+g4),y+8+h1,c4,h2); YER(on+Math.max(1,i),CX(i),y+8+h1+h2-up-(j?2:3),.5,FA); }); });
{ const y=222; LBL("OTURAN",M,y); T("örneğe bak, boş kutuya dört adımı kendin kur",M+22,y+.1,100,{fs:8.5,c:G}); [["por3",0],["por4",1]].forEach(q=>YER(q[0],CX(q[1]),y+46,.5)); box(M+2*(c4+g4),y+5.5,2*c4+g4,52); OVAL(M+3*(c4+g4)-g4/2,y+45,12.1,5.4,0,{c:Lt,dash:1}); T("3  kol ve bacak",M,y+53,c4,{fs:8.5,c:G,al:"center"}); T("4  kontur",M+c4+g4,y+53,c4,{fs:8.5,c:G,al:"center"}); }
page("Süre önerisi: 30 dk. Boş kafe planı 1:50 (2 cm = 1 m), omuz 1 cm. Örnek dolu plan sunumun 19. slaytında.\nBakılacaklar: insanlar mobilyayla aynı ölçekte mi, masadakiler birbirine dönük mü, kuyruk kasaya mı bakıyor, tekerlekli sandalye geçebiliyor mu?\nAltta: ok bakılan yönü gösterir; öğrenci baş, kol ve ayağı o yöne göre ekler."+NOTG);
head("4","Planda Yerleştir","Kafede 12 kişi var. Herkes bir şey yapıyor. 1:50",1);
{ const s=.2,x=M+(W-832*s)/2+16*s,y=41+516*s; YER("kafe_bos",x,y,s); const b=y+16*s+4; L(x-3,b,x+17,b,{lw:1.5}); L(x+17,b,x+37,b,{lw:1.5,c:Lt}); [0,20,40].forEach(q=>L(x-3+q,b-1.1,x-3+q,b+1.1,{lw:.75})); T("0",x-4,b+1.8,6,{fs:8,c:G}); T("1",x+16,b+1.8,6,{fs:8,c:G}); T("2 m",x+34,b+1.8,10,{fs:8,c:G});
  [["4","masada sohbet ediyor"],["3","kasada kuyrukta"],["1","kasada çalışıyor"],["2","pencere önünde oturuyor"],["1","kapıdan giriyor"],["1","tekerlekli sandalyede"]].forEach((q,i)=>{ const X=M+(i%3)*60,Y=162+Math.floor(i/3)*7.5; T(q[0],X,Y,6,{fs:11,b:1}); T(q[1],X+6,Y+.5,54,{fs:9}); });
  LBL("YÖNÜNÜ ÇİZ",M,181); T("ok baktığı yön. Başı, kolu ve ayağı ekle.  1:20",M+28,181.1,110,{fs:8.5,c:G}); const n=5,g=4,cw=(W-(n-1)*g)/n; [0,45,90,160,-60].forEach((a,i)=>{ const X=M+i*(cw+g),r=a*Math.PI/180,cx=X+cw/2,cy=204.5; box(X,187,cw,35); OVAL(cx,cy,12.1,5.4,r,{c:Lt,lw:1}); OK(cx+Math.sin(r)*8,cy-Math.cos(r)*8,Math.sin(r)*6,-Math.cos(r)*6,{lw:1,uc:1.8}); });
  LBL("AYNI İNSAN, DÖRT ÖLÇEK",M,229); T("ayakta, planda. Küçüldükçe sadeleştir.",M+52,229.1,90,{fs:8.5,c:G}); [["1:20",.5],["1:50",.2],["1:100",.1],["1:200",.05]].forEach((q,i)=>{ const X=M+i*(c4+g4); box(X,235,c4,36); OVAL(X+c4/2,253,Math.max(24.2*q[1],1.1),Math.max(10.8*q[1],1.1),0,{c:Lt,dash:1}); T(q[0],X,273,c4,{fs:10,b:1,al:"center"}); }); }

/* ================= ÇIKTI ================= */
const mm=v=>v/25.4;
function toPptx(){
  const p=new pptxgen(); p.defineLayout({name:"A4P",width:mm(PW),height:mm(PH)}); p.layout="A4P"; p.title="Adım Adım İnsan: öğrenci sayfaları"; p.author="IMC321 Serbest Çizim Teknikleri";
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
  fs.writeFileSync(path.join(OUT,NAME+".html"),`<!doctype html><html lang="tr"><meta charset="utf-8"><title>Adım Adım İnsan</title><style>@page{size:210mm 297mm;margin:0}*{margin:0;box-sizing:border-box}section{position:relative;width:210mm;height:297mm;overflow:hidden;page-break-after:always;background:#fff}section>*{position:absolute}svg{left:0;top:0;width:210mm;height:297mm}.t{font-family:Arial,"Liberation Sans",sans-serif;line-height:1.2;white-space:pre}</style>${body}</html>`);
}
(async()=>{ toHtml(); await toPptx();
  const {chromium}=require("playwright"); const b=await chromium.launch(); const g=await b.newPage(); await g.goto("file://"+path.resolve(OUT,NAME+".html")); await g.waitForLoadState("networkidle");
  const bad=await g.evaluate(()=>[...document.querySelectorAll(".t")].filter(d=>{ const r=document.createRange(); r.selectNodeContents(d); const a=r.getBoundingClientRect(),b=d.getBoundingClientRect(); return a.width>b.width+1; }).map(d=>d.textContent.slice(0,60)));
  console.log("genişliğini aşan metin:",bad.length?bad:"yok");
  await g.pdf({path:path.join(OUT,NAME+".pdf"),preferCSSPageSize:true,printBackground:true}); await b.close(); console.log("sayfa:",pages.length);
})();
