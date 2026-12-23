/* İnsan föyleri: tek kaynaktan PPTX (düzenlenebilir) + HTML→PDF (baskı). Ölçüler mm, A4 dikey. */
const fs=require("fs"), path=require("path"), pptxgen=require("pptxgenjs");
const IMG=process.env.IMG||path.join(__dirname,"gorseller"), OUT=process.argv[2]||".", NAME="19-adim-adim-insan-sunum";
const D=JSON.parse(fs.readFileSync(path.join(IMG,"dims.json"),"utf8"));
const K="1A1A1A", G="707070", Lt="B9BEC4", F="Arial", PW=338.667, PH=190.5, M=16, W=PW-2*M;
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
const BL="2A6289";
/* cm cinsinden çizilen görseli, (0,0) noktası (x,y) mm'ye gelecek biçimde s mm/cm ölçekle yerleştir */
const YER=(k,x,y,s,op)=>{ const d=D[k]; P.el.push({k:"i",key:k,x:x+d.x0*s,y:y-d.y1*s,w:(d.x1-d.x0)*s,h:(d.y1-d.y0)*s,op:op??1}); };
const PG=(pts,o={})=>P.el.push({k:"p",pts,c:K,lw:.75,...o});
const OVAL=(cx,cy,rx,ry,a,o)=>PG(Array.from({length:48},(_,i)=>{ const t=i/48*6.28319,X=rx*Math.cos(t),Y=ry*Math.sin(t); return [cx+X*Math.cos(a)-Y*Math.sin(a),cy+X*Math.sin(a)+Y*Math.cos(a)]; }),o);
const OK=(x,y,dx,dy,o={})=>{ const c={c:BL,lw:1.75,...o},t=Math.atan2(dy,dx),q=o.uc??3; L(x,y,x+dx,y+dy,c); [.5,-.5].forEach(e=>L(x+dx,y+dy,x+dx-q*Math.cos(t+e),y+dy-q*Math.sin(t+e),c)); };
const SOZ=(t,alt,w)=>{ T(t,M,15,w||290,{fs:34,b:1}); if(alt) T(alt,M,31,w||290,{fs:20,c:G}); };
const YAZ=(t,x,y,w,o={})=>T(t,x-w/2,y,w,{fs:20,b:1,al:"center",...o});
const AD1=["elips","blok","eklem","kontur"], AD2=["omuz","baş ve yön","kol ve bacak","kontur"];
const DORT=(on,s,gy,ad,cy=160,kay=0)=>{ [0,1,2,3].forEach(i=>{ const x=52+i*78; YER(on+(i+1),x+kay,gy,s); T(String(i+1),x-30,cy,60,{fs:22,b:1,c:BL,al:"center"}); YAZ(ad[i],x,cy+10,70); if(i<3) OK(x+34,cy+4,10,0); }); };
const URET="\nÇizimler bu ders için üretildi; örnek alınan dört adım düzeni sizin gönderdiğiniz diyagram.";
/* 1 */ page("Kapak. Birinci bölüm (2–11): önden ve yandan dört adım. İkinci bölüm (12–20): üstten bakış, planda insan."+URET);
T("Adım Adım İnsan",M,22,300,{fs:60,b:1}); T("önden · yandan · üstten",M,49,200,{fs:22,c:G}); { const gy=172,s=.56; L(0,gy,PW,gy,{c:Lt,lw:1.25}); YER("sil_on",44,gy,s); YER("sil_yd",98,gy,s); YER("sil_yu",160,gy,s); YER("sil_ot",222,gy,s); YER("g_ay",300,gy-22,s*1.5); }
/* 2 */ page("Dört adım: 1) elips: baş, gövde, bacak ve dik eksen; 2) blok: omuz geniş, bel dar, kalça; 3) eklem: yuvarlaklar, kollar ve bacaklar hacim kazanır; 4) kontur: tek temiz çizgi.\nBütün adımlar aynı boyda ve üst üste oturur. Sonraki dört slaytta her adım büyük; tahtada birlikte çizin, adım başına 1 dakika."+URET);
SOZ("Önden: dört adım."); DORT("on",.62,150,AD1);
/* 3-6 */
[["Elips",["baş, gövde, bacak","ortada dik eksen"],"Üç yumurta ve bir eksen. Bacaklar tek damla: aşağı doğru incelir. Boyun tam yarısı kasık, damla oradan biraz yukarıda başlar. Bastırmadan, hafif çizgi."],
 ["Blok",["omuz geniş, bel dar","diz ve ayak çizgisi"],"Yumurtaların üstüne düz çizgiler. Omuz en geniş yer, bel en dar yer, kalça ikisinin arası. Diz bacağın ortası. Silik çizgi bir önceki adım."],
 ["Eklem",["omuz, dirsek, bilek","kalça, diz, ayak bileği"],"Eklemler yuvarlak. Kollar ve bacaklar bu noktalardan kırılır. Poz değiştirmek isteyen öğrenci önce yuvarlakların yerini değiştirir. Dirsek belde, bilek kasık hizasında."],
 ["Kontur",["tek temiz çizgi","kılavuzu sil"],"Eklemleri birleştiren tek kontur. Mimaride burada durulur: yüz yok, kas yok. Kılavuz çizgileri silinir ya da eskiz kâğıdıyla üstünden geçilir."]].forEach((q,i)=>{ page(q[2]+URET); T(String(i+1),M,42,60,{fs:80,b:1,c:BL}); T(q[0],M,80,140,{fs:54,b:1}); q[1].forEach((t,j)=>T(t,M,108+j*10,150,{fs:22,c:G})); const s=.93,gy=177,x=232; YER("on"+(i+1),x,gy,s); if(i) YER("on"+i,x,gy,s,.22); });
/* 7-10 */
page("Yandan duran insan. Gövde dik ama düz değil: göğüs öne, bel içe, kalça arkaya. Baş boynun önünde durur.\nKulak, omuz, kalça ve ayak bileği aşağı yukarı aynı dik çizgide."+URET); SOZ("Yandan"); DORT("yd",.62,150,AD1,160,-2);
page("Yürüyen insan. Gövde birkaç derece öne eğilir. Öndeki ayak topuğa, arkadaki ayak parmak ucuna basar. Öndeki bacağın karşı kolu öne gelir.\n1. adımda önce iki bacağın açısını koyun, gerisi peşinden gelir."+URET); SOZ("Yürüyen"); DORT("yu",.62,150,AD1);
page("Oturan insan. Önce sandalyeyi çizin: oturak 45 cm. Kalça oturağa tam oturur, uyluk yatay, baldır dik. Oturan kişi ayaktakinin yaklaşık dörtte üçü."+URET); SOZ("Oturan"); DORT("ot",.68,146,AD1,160,-10);
page("Merdiven çıkan insan. Öndeki ayak bir basamak yukarıda, diz bükülü, gövde öne eğik. Kesitlerde en çok işe yarayan poz: basamak 17,5 × 29 cm, insanla birlikte ölçeği hemen anlatır."+URET); SOZ("Merdiven çıkan"); DORT("me",.58,140,AD1,160,-8);
/* 11 */ page("Dördüncü adımın içini doldurunca siluet olur. Görünüşte ve kesitte bunlar kullanılır: 1:50'de siluet, 1:100'de küçük siluet. Hepsinin ayağı aynı zemine basar."+URET);
SOZ("Siluet: görünüşte ve kesitte."); { const gy=160,s=.66; L(0,gy,268,gy,{lw:1.5}); YER("sil_on",42,gy,s); YER("sil_yd",92,gy,s); YER("sil_yu",152,gy,s); YER("sil_ot",213,gy,s); YER("sil_me",280,gy-17*0,s); [["ayakta",67],["yürüyen",155],["oturan",226],["çıkan",292]].forEach(q=>YAZ(q[0],q[1],175,60,{fs:18})); }
/* 12 */ page("Üstten bakınca boy kaybolur. Görünen: omuz, baş, ayak ucu. En geniş yer omuz, kollarla birlikte yaklaşık 50 cm.\nKesikli çizgiler önden görünüşle planı bağlıyor: genişlikler aynı, kişi bize bakıyor."+URET);
T("Planda insan",M,15,140,{fs:34,b:1}); ["boy kaybolur","omuz, baş ve yön kalır"].forEach((t,i)=>T(t,M,33+i*10,140,{fs:20,c:G})); { const s=.66,x=225,gy=126,py=158; [25.6,7.2].forEach((w,i)=>[-1,1].forEach(m=>L(x+m*w*s,i?22:46,x+m*w*s,py+(i?0:6),{c:BL,lw:1.25,dash:1}))); YER("on4",x,gy,s); YER("g_asagi",x,py,s); L(x-25.6*s,178,x+25.6*s,178,{c:BL,lw:1.75}); [-1,1].forEach(m=>L(x+m*25.6*s,176,x+m*25.6*s,180,{c:BL,lw:1.75})); T("≈ 50 cm",x+22,173.8,40,{fs:18,b:1,c:BL}); T("önden",x+40,70,40,{fs:18,c:G}); T("üstten",x+40,153,40,{fs:18,c:G}); }
/* 13-15 */
page("Ayakta duran insan, planda. 1) omuz elipsi: 48 × 22 cm; 2) baş ve baktığı yön; 3) kollar ve ayak ucu; 4) kontur.\nÇoğu planda 2. adım yeter: elips, baş ve yön."+URET); SOZ("Planda: ayakta"); DORT("pay",1.02,104,AD2);
page("Yürüyen insan, planda. Bir ayak önde, bir ayak arkada, kollar ters. Boyuna yaklaşık 95 cm yer kaplar: koridorda bir adım mesafesi."+URET); SOZ("Planda: yürüyen"); DORT("pyr",1.02,102,AD2);
page("Oturan insan, planda. Uyluklar öne uzar, dizde biter, ayak ucu dizin altından görünür. Masada otururken uyluklar masanın altında kalır, kollar üstünde."+URET); SOZ("Planda: oturan"); DORT("por",1.02,122,AD2);
/* 16 */ page("Beş durum, aynı ölçek. Yaklaşık ölçüler: ayakta 50 × 35, yürüyen 60 × 95, sandalyesiyle oturan 60 × 90, tekerlekli sandalye 75 × 120 (dönmek için 150 cm çap), yatak 90 × 200 cm. Yatan insan planda önden görünüş gibi çizilir.\nBunlar çizim için yuvarlanmış öğretim ölçüleridir; projede güncel yönetmelik ve standartlara bakılmalı."+URET);
SOZ("Ne kadar yer kaplar?"); { const s=.52,b=148; [["g_ay","ayakta","50 × 35",44,b-7],["g_yr","yürüyen","60 × 95",104,b-22],["g_ot_s","oturan","60 × 90",168,b-14],["s_teker","tekerlekli sandalye","75 × 120",236,b-22],["s_yatak","yatan","90 × 200",302,b]].forEach(q=>{ YER(q[0],q[3],q[4],s); YAZ(q[1],q[3],157,66,{fs:18}); YAZ(q[2],q[3],166,60,{fs:18,b:0,c:G}); }); T("cm",M,178,20,{fs:14,c:G}); }
/* 17 */ page("Planda insanların ilişkisini yönleri anlatır. Masada birbirine dönük, sohbette halka, kuyrukta aynı yöne bakıyor. Yalnızca nokta koyan öğrenciye sorun: bunlar ne yapıyor?"+URET);
SOZ("Yön, ilişkiyi anlatır."); [["s_masa","masada: karşılıklı",62],["s_sohbet","sohbet: halka",170],["s_kuyruk","kuyruk: aynı yön",278]].forEach(q=>{ YER(q[0],q[2],98,.58); YAZ(q[1],q[2],166,100); });
/* 18 */ page("Ölçek küçüldükçe ayrıntı azalır: 1:20'de kol ve ayak, 1:50'de omuz ve baş, 1:100'de daire ve yön çizgisi, 1:200'de nokta. Büyüklükler birbirine göre doğru oranda (ekranda gerçek ölçek değil)."+URET);
SOZ("Ölçek küçüldükçe sadeleşir."); { const y=104,F={fill:"DFE3E7",lw:1.75}; YER("g_ay",72,y,1.7); { const s=.68,x=176; OVAL(x,y,24.2*s,10.8*s,0,F); OVAL(x,y-1*s,7.7*s,10*s,0,{fill:"FFFFFF",lw:1.75}); } { const s=.34,x=246; E(x,y,22.5*s,22.5*s,{lw:1.75}); L(x,y,x,y-22.5*s,{lw:1.75}); } E(304,y,2.6,2.6,{fill:K,lw:.25});
 [["1:20","kol ve ayak",72],["1:50","omuz ve baş",176],["1:100","daire ve yön",246],["1:200","nokta",304]].forEach(q=>{ YAZ(q[0],q[2],150,60,{fs:24}); YAZ(q[1],q[2],162,62,{fs:18,b:0,c:G}); }); }
/* 19 */ page("Örnek plan: 8 × 5 m bir kafe. Masada dört kişi, kasada üç kişilik kuyruk ve çalışan, pencere önünde ikili ve tek oturan, kapıdan giren, tekerlekli sandalyeli bir kişi, koltukta bir kişi.\nSorun: Nerede sıkışma var? Tekerlekli sandalye nereden geçer? Plan bu ders için kurgulandı; öğrenci sayfalarında boş hâli var."+URET);
T("Mekânda",M,15,80,{fs:34,b:1}); ["herkes","bir şey yapıyor"].forEach((t,i)=>T(t,M,33+i*10,70,{fs:20,c:G})); YER("kafe",96,15+500*.283+4,.283);
/* 20 */ page("En sık hata: insan mobilyadan büyük çizilir ve mekân küçücük görünür. Omuz yaklaşık 50 cm, sandalye 45 cm: ikisi neredeyse aynı genişlikte olmalı. Kontrol: insan sandalyeye sığıyor mu?"+URET);
SOZ("Omuz, sandalye kadar."); [["s_yanlis","yanlış",90],["s_dogru","doğru",248]].forEach((q,i)=>{ YER(q[0],q[2],102,.46); YAZ(q[1],q[2],168,80,{fs:24,c:i?BL:K}); }); L(PW/2,46,PW/2,PH-10,{c:Lt,lw:1.25});

/* ================= ÇIKTI ================= */
const mm=v=>v/25.4;
function toPptx(){
  const p=new pptxgen(); p.defineLayout({name:"GEN",width:mm(PW),height:mm(PH)}); p.layout="GEN"; p.title="Adım Adım İnsan"; p.author="IMC321 Serbest Çizim Teknikleri";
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
  fs.writeFileSync(path.join(OUT,NAME+".html"),`<!doctype html><html lang="tr"><meta charset="utf-8"><title>Adım Adım İnsan</title><style>@page{size:${PW}mm ${PH}mm;margin:0}*{margin:0;box-sizing:border-box}section{position:relative;width:${PW}mm;height:${PH}mm;overflow:hidden;page-break-after:always;background:#fff}section>*{position:absolute}img{max-width:none}svg{left:0;top:0;width:${PW}mm;height:${PH}mm}.t{font-family:Arial,"Liberation Sans",sans-serif;line-height:1.2;white-space:pre}</style>${body}</html>`);
}
(async()=>{ toHtml(); await toPptx();
  const {chromium}=require("playwright"); const b=await chromium.launch(); const g=await b.newPage(); await g.goto("file://"+path.resolve(OUT,NAME+".html")); await g.waitForLoadState("networkidle");
  const bad=await g.evaluate(()=>[...document.querySelectorAll(".t")].filter(d=>{ const r=document.createRange(); r.selectNodeContents(d); const a=r.getBoundingClientRect(),b=d.getBoundingClientRect(); return a.width>b.width+1; }).map(d=>d.textContent.slice(0,60)));
  console.log("genişliğini aşan metin:",bad.length?bad:"yok");
  await g.pdf({path:path.join(OUT,NAME+".pdf"),preferCSSPageSize:true,printBackground:true}); await b.close(); console.log("sayfa:",pages.length);
})();
