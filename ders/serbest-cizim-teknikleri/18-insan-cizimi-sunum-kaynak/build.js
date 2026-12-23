/* İnsan föyleri: tek kaynaktan PPTX (düzenlenebilir) + HTML→PDF (baskı). Ölçüler mm, A4 dikey. */
const fs=require("fs"), path=require("path"), pptxgen=require("pptxgenjs");
const IMG=process.env.IMG||path.join(__dirname,"gorseller"), OUT=process.argv[2]||".", NAME="18-insan-cizimi-sunum";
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
/* ---------- yardımcılar ---------- */
const BL="2A6289", Hx={c:BL,lw:2.25}, DASHB={c:BL,lw:1.75,dash:1}, SOL=.22;
const SOZ=(t,alt,o={})=>{ const y=o.y??15, x=o.x??M; (Array.isArray(t)?t:[t]).forEach((s,i)=>T(s,x,y+i*14.5,o.w??200,{fs:o.fs??34,b:1})); if(alt) (Array.isArray(alt)?alt:[alt]).forEach((s,i)=>T(s,x,y+(Array.isArray(t)?t.length:1)*14.5+1.5+i*9,o.w??200,{fs:20,c:G})); };
const YAZ=(t,x,y,w,o={})=>T(t,x,y,w,{fs:20,b:1,al:"center",...o});
const RES=(k,x,y,w,h,op)=>P.el.push({k:"i",key:k,x,y,w,h,op:op??1});
/* gözü eyeY'de, ayağı footY'de olacak biçimde yerleştir (x: gövde ekseni) */
const KISI=(k,x,eyeY,footY,op,sil)=>{ const d=D[k], s=(footY-eyeY)/(d.foot-d.eye); RES(k+(sil?"_sil":""),x-d.cx*s,eyeY-d.eye*s,d.w*s,d.h*s,op); };
const UFUK=(y,t,o={})=>{ L(o.x0??0,y,o.x1??PW,y,Hx); if(t) T(t,o.tx??(PW-M-70),y-9,70,{fs:18,b:1,c:BL,al:o.al??"right"}); };
const BOYCEK=(k,cx,gy,H,op)=>{ const s=H/D[k].h; RES(k,cx-D[k].w*s/2,gy-H,D[k].w*s,H,op); return s; };
const LDOT=(x,eye,foot)=>{ const H=(foot-eye)/.93; L(x,foot,x,foot-H*.84,{lw:1.75}); E(x,foot-H*.92,H*.075,H*.085,{fill:K,lw:.25}); };
const AYAK=(x,y)=>E(x,y,1.5,1.5,{fill:BL,c:BL,lw:.25});
const KUNYE="\nFigürler sizin gönderdiğiniz ufuk çizimlerinden ayrıldı; çizeri bilinmiyor, paylaşmadan önce künye ekleyin.";

/* 1 */ page("Kapak. Derse maketle ya da tahtada tek çizgilik bir insanla başlayabilirsiniz.\nSıra: oran (2–4), kuruluş (5–6), ufuk kuralı (7–10), boyu bulmak (11–16), bakanın yüksekliği (17–20), hatalar ve kullanım (21–24), özet (25)."+KUNYE);
{ const d=D.s_grup,h=158,w=h*d.w/d.h,x=150,y=18; RES("s_grup",x,y,w,h); T("İnsan",M,62,120,{fs:60,b:1}); T("Çizmek",M,86,120,{fs:60,b:1}); T("oran · ufuk · boy",M,116,120,{fs:22,c:G}); }

/* oran figürü */
const ORAN=(cx,y0,H)=>{ const d=D.oran,s=H/(d.foot-d.top); RES("oran",cx-d.cx*s,y0-d.top*s,d.w*s,d.h*s); return H/8; };
/* 2 */ page("En işe yarayan tek ölçü: kasık, boyun tam yarısıdır. Öğrenciler bacağı hep kısa çizer. Kâğıda önce tepe ve taban, sonra tam ortası konur.\nFigür: C. H. Weigall, 1852 (kılavuz çizgileri temizlendi).");
SOZ("Yarısı: kasık.",["önce tepe ve taban,","sonra tam orta"],{w:130}); { const u=ORAN(218,13,164); [0,8].forEach(i=>L(172,13+i*u,264,13+i*u,{c:Lt,lw:1.25})); L(158,13+4*u,278,13+4*u,{c:BL,lw:3}); T("½",283,13+4*u-8,20,{fs:34,b:1,c:BL}); }
/* 3 */ page("Baş ölçü birimidir. Çizimde boy 8 başa bölünür, gerçekte insan 7–7,5 baştır; 8 baş figürü biraz uzatır ama bölmesi kolaydır.\nSırayla okuyun: 1 çene, 2 göğüs, 3 göbek ve dirsek, 4 kasık, 5 parmak ucu, 6 diz altı, 7 baldır, 8 taban.\nDirsek belde, parmak ucu uyluk ortasında: kolları kısa çizmesinler.");
SOZ("Boy: 8 baş.","gerçekte 7–7,5",{w:130}); { const u=ORAN(218,13,164); ["","çene","göğüs","göbek · dirsek","kasık","parmak ucu","diz altı","baldır","taban"].forEach((t,i)=>{ const y=13+i*u; L(172,y,264,y,i===4?{c:BL,lw:2.5}:{c:Lt,lw:1.25}); if(i){ T(String(i),268,y-3.9,8,{fs:20,b:1,c:i===4?BL:K}); T(t,277,y-3.6,58,{fs:18,c:i===4?BL:K,b:i===4}); } }); E(218,13+u/2,12.5,u/2,{c:BL,lw:2}); }
/* 4 */ page("Gönderdiğiniz eskizlerdeki insanlar gerçekçi değildir: baş küçülür, bacak uzar. Aynı boyda soldaki 8 baş, sağdaki yaklaşık 18 baş.\nBu bir hata değil, mimari eskiz dilidir. Ama önce 8 başı öğrensinler, sonra bilerek bozsunlar.\nMavi elips başın boyudur."+KUNYE);
SOZ("Eskizde baş küçülür.","bacak uzar",{w:180}); { const H=132,gy=172; const y0=gy-H; const u=ORAN(150,y0,H); E(150,y0+u/2,10,u/2,{c:BL,lw:2}); const d=D.adam,s=H/(d.foot-6); RES("adam",238-d.cx*s,gy-d.foot*s,d.w*s,d.h*s); const hb=H/18; E(238.5,y0+hb/2+.6,4.6,hb/2+.8,{c:BL,lw:2}); L(110,gy,290,gy,{c:Lt,lw:1.25}); YAZ("8 baş",120,175,60); YAZ("≈ 18 baş",208,175,60); }
/* 5 */ page("Dört adım, tahtada birlikte: 1) baş ve hareket çizgisi, 2) gövde, el, ayak, 3) kol ve bacağa kalınlık, 4) giysi. Mimaride çoğu zaman 3. adımda durulur.\nHer adımı yaklaşık 20 saniyede çizdirin.\nÇizimler: E. G. Lutz, 1915.");
SOZ("Dört adım."); { const gy=158,H=112; [["l_a1","çizgi"],["l_a2","gövde"],["l_a3","hacim"],["l_a4","giysi"]].forEach((q,i)=>{ const cx=56+i*75.5; BOYCEK(q[0],cx,gy,H); T(String(i+1),cx-30,163,60,{fs:24,b:1,c:BL,al:"center"}); YAZ(q[1],cx-30,173,60); }); }
/* 6 */ page("Boyun çukurundan dik bir çizgi indirin. Kütle çizginin iki yanında eşitse insan durur; kütle bir yana kayarsa hareket başlar.\nSınıfta deneyin: bir öğrenci tek ayağa geçsin, çizgi hangi ayağa düşüyor?\nÇizimler: E. G. Lutz, 1915, Leonardo'nun iki eskizinden (Rubens'in kopyası).");
SOZ("Ağırlık çizgisi",["boyun çukurundan","dik iner"],{w:120}); { const gy=166,H=142; [["l_agirlik1",172,"duruyor"],["l_agirlik2",262,"kütle kayıyor"]].forEach(q=>{ const d=D[q[0]],s=BOYCEK(q[0],q[1],gy,H),x=q[1]-d.w*s/2+(d.x+.5)*s; const y0=gy-H+(q[0]==="l_agirlik1"?.142:.122)*H; L(x,y0,x,gy+2,{c:BL,lw:Math.max(4.6,d.lw*s/.3528+.8)}); YAZ(q[2],q[1]-40,172,80); }); }
/* 7 */ page("Ufuk çizgisi, çizenin göz yüksekliğidir. Ayakta duran herkesin gözü bu çizgiye değer. Ayaklar farklı yerde, gözler aynı yerde.\nÖğrenciye sorun: en uzaktaki kim? Nereden anladınız? (Ayağı en yukarıda olan.)"+KUNYE);
{ const d=D.s_yuruyen,h=154,w=h*d.w/d.h,s=h/d.h,x=PW-M-w,y=22; UFUK(y+d.hz*s); RES("s_yuruyen",x,y,w,h); T("Ufuk çizgisi:",M,58,130,{fs:34,b:1}); T("çizenin gözü.",M,72.5,130,{fs:34,b:1}); T("başlar aynı yerde",M,93,120,{fs:20,c:G}); T("ayaklar farklı yerde",M,102,120,{fs:20,c:G}); }
/* 8-10 */
const SAHNE=(a,b,c)=>{ const d=D.s_kural,h=172,w=h*d.w/d.h,s=h/d.h,x=PW-M+4-w,y=9; UFUK(y+d.hz*s); [["s_kural",a],["s_cocuk",b],["s_dansci",c]].forEach(q=>{ if(q[1]) RES(q[0],x,y,w,h,q[1]); }); };
page("Kural: düz zeminde ayakta duran herkesin gözü ufuktadır. Yakında, ortada, uzakta fark etmez. Uzaktakinin yalnızca ayağı yukarı çıkar."+KUNYE); SAHNE(1,0,0); T("Bütün gözler",M,62,120,{fs:34,b:1}); T("ufukta.",M,76.5,120,{fs:34,b:1}); T("yakın, orta, uzak",M,97,110,{fs:20,c:G});
page("Birinci istisna: çocuk. Boyu kısa olduğu için gözü ufkun altında kalır. Oturan insan da aynı kurala girer."+KUNYE); SAHNE(SOL,1,0); T("Çocuk",M,62,120,{fs:34,b:1}); T("ufkun altında.",M,76.5,120,{fs:34,b:1}); T("birinci istisna",M,97,110,{fs:20,c:G});
page("İkinci istisna: yüksekte duran. Basamak, sahne, balkon: gözü ufkun üstüne çıkar. Çukurda duranın gözü ise altta kalır."+KUNYE); SAHNE(SOL,0,1); T("Yüksekte duran",M,62,120,{fs:34,b:1}); T("ufkun üstünde.",M,76.5,120,{fs:34,b:1}); T("ikinci istisna",M,97,110,{fs:20,c:G});

/* 11-14 · boyu bulmak */
const hz=60, X0=60, F0=174, VX=232; const yer=(n)=>[VX-(VX-X0)/n, hz+(F0-hz)/n];
const BUL=(adim,soz,no,not)=>{ page(not); T(String(no),M,15,12,{fs:34,b:1,c:BL}); T(soz,M+13,15,260,{fs:34,b:1});
  if(adim>=2) L(X0,F0,VX,hz,DASHB); if(adim>=4) [[1.75,296],[2.9,270]].forEach(q=>{ const p=yer(q[0]); L(p[0],p[1],q[1],p[1],DASHB); });
  UFUK(hz,"ufuk"); if(adim>=2) E(VX,hz,1.6,1.6,{fill:BL,c:BL,lw:.25});
  if(adim>=3){ [[4.6,"elveren"],[2.9,"kadin"],[1.75,"sapkali"]].forEach(q=>{ const p=yer(q[0]); KISI(q[1],p[0],hz,p[1]); }); }
  if(adim>=4){ let p=yer(2.9); KISI("sapkali",270,hz,p[1]); p=yer(1.75); KISI("kadin",296,hz,p[1]); }
  KISI("adam",X0,hz,F0); };
BUL(1,"Bir kişi çiz, gözü ufukta.",1,"Tahtada aynı anda çizin. Önce ufuk, sonra gözü ufka değen bir kişi. Bu kişi artık sahnenin ölçüsüdür."+KUNYE);
BUL(2,"Ayağından ufka bir çizgi çek.",2,"Ayaktan ufukta herhangi bir noktaya çizgi. O nokta kaçış noktasıdır."+KUNYE);
BUL(3,"Çizgi ile ufuk arası: insan boyu.",3,"Bu çizginin üstünde nereye ayak koyarsanız koyun, ufka kadar olan yükseklik insan boyudur."+KUNYE);
BUL(4,"Yana taşı.",4,"Aynı uzaklıktaki herkes aynı boydadır: yatay çizgiyle yana taşıyın. Kaçış çizgisinde olmayan insanların boyu böyle bulunur."+KUNYE);
/* 15-16 · soru, cevap */
const NOK=[["elveren",196,82],["kadin",300,90],["sapkali",112,99],["elveren",246,118],["kadin",56,150],["adam",160,172]];
page("Soru slaytı: noktalar ayakların yeri. Öğrenciler defterine ufku ve noktaları geçirsin, 2 dakikada altı insanı yerleştirsin. Sonra sıradaki slayt."); SOZ("Boyları ne kadar?"); UFUK(hz,"ufuk"); NOK.forEach(q=>AYAK(q[1],q[2]));
page("Cevap. En kısa yol: ayağı koy, gözü ufka değdir, aradaki boyu çiz. Kaçış çizgisi çekmeye bile gerek yok."+KUNYE); SOZ("Ayağı koy, gözü ufka değdir."); UFUK(hz,"ufuk"); NOK.forEach(q=>{ KISI(q[0],q[1],hz,q[2]); AYAK(q[1],q[2]); });

/* 17-20 · bakanın yüksekliği */
const GOZ=(e,y,soz,etk,not)=>{ page(not); SOZ(soz,null,{w:300}); const f=200; const G4=[[-5.2,15,"kadin",1],[4.5,15,"sapkali",1],[1.4,9,"elveren",0],[-.9,6.2,"kadin",0],[2.35,5,"sapkali",0],[-2.35,4,"adam",0]]; UFUK(y,etk);
  G4.forEach(q=>{ const s=f/q[1]; KISI(q[2],174+q[0]*s,y+(e-1.6)*s,y+e*s,1,q[3]); }); };
const GN="\nDört slayt aynı insanlar, aynı yerler; yalnızca bakanın yüksekliği değişiyor. Art arda geçin.";
GOZ(1.6,78,"Ayaktayım: gözler ufukta.","göz 1,6 m","Ayakta bakıyorum: ufuk herkesin gözünden geçer."+GN+KUNYE);
GOZ(1.2,100,"Oturuyorum: ufuk göğüste.","göz 1,2 m","Oturarak bakıyorum: ufuk aşağı iner, herkesi göğsünden keser. Yakındaki de uzaktaki de aynı yerden."+GN+KUNYE);
GOZ(.5,140,"Yerdeyim: ufuk dizde.","göz 0,5 m","Yerden bakıyorum: ufuk dizde, insanlar anıtlaşır. Yakındaki çok yükselir."+GN+KUNYE);
GOZ(2.6,46,"Yüksekteyim: herkes ufkun altında.","göz 2,6 m","Bir metre yüksekte, sahnede ya da basamakta duruyorum: herkesin başı ufkun altında kalıyor ve başlar artık aynı çizgide değil; uzaktakiler yukarıda, yakındakiler aşağıda. (Çizimlerde bakış açısı basitleştirildi: yüksekten bakınca başların üstü de biraz görünür.)"+GN+KUNYE);

/* 21 · yanlış doğru */
page("En sık hata: uzaktaki küçülür ama ayağı yerinden kalkmaz; baş ufkun altına düşer ve yetişkin, çocuk gibi görünür.\nDoğrusu: küçülürken ayak yukarı çıkar, göz ufukta kalır. İki tarafta boylar aynı, yalnızca yerleri farklı."+KUNYE);
{ const h=66,g=158,P3=[["elveren",4.4,142,314],["kadin",2,100,272],["adam",1,44,214]]; SOZ("Uzaktaki küçülür, gözü ufukta kalır.",null,{w:300}); L(PW/2,46,PW/2,PH-10,{c:Lt,lw:1.25}); L(M,h,PW/2-8,h,{c:BL,lw:1.75,dash:1}); L(PW/2+8,h,PW-M,h,Hx);
  P3.forEach(q=>{ const b=(g-h)/q[1]; KISI(q[0],q[2],g-b,g); KISI(q[0],q[3],h,h+b); }); YAZ("yanlış",M,168,PW/2-M-8,{fs:24}); YAZ("doğru",PW/2+8,168,PW/2-M-8,{fs:24,c:BL}); }
/* 22 · aynı uzaklıkta */
page("Dördü de bize aynı uzaklıkta, zeminleri ortak. Ayaktakinin gözü ufukta, oturanınki yaklaşık 40 cm aşağıda, çocuğunki daha aşağıda, basamaktakinin gözü basamak kadar yukarıda.\nOturanın boyu ayaktakinin dörtte üçü kadardır.\nOturan figür: E. G. Lutz, 1915."+KUNYE);
{ const s=54,gy=160,h=gy-1.6*s; SOZ("Aynı uzaklık, farklı göz hizası.",null,{w:290}); UFUK(h,"ufuk",{tx:M,al:"left"}); L(0,gy,PW,gy,{lw:1.5}); KISI("kadin",62,h,gy); BOYCEK("l_masa",138,gy,1.33*s); KISI("cocuk",212,gy-.98*s,gy); const b=.55*s; R(258,gy-b,50,b,{lw:1.5,fill:"FFFFFF"}); KISI("adam",280,h-b,gy-b);
  [["ayakta",62],["oturan",138],["çocuk",212],["basamakta",283]].forEach(q=>YAZ(q[0],q[1]-35,168,70)); }
/* 23 · sadeleşme */
page("Uzaklık yalnızca boyu değil, ayrıntıyı da azaltır. Yakında çizgi ve giysi, ortada siluet, uzakta çizgi ve nokta. Hepsinin başı ufukta."+KUNYE);
{ const h=62; SOZ("Uzaklaştıkça sadeleşir."); UFUK(h); KISI("adam",66,h,162); KISI("sapkali",168,h,112,1,1); KISI("kadin",183,h,113,1,1); [[266,79],[272,79.5],[284,77],[289,77.4],[300,79]].forEach(q=>LDOT(q[0],h,q[1])); [["çizgi",66],["siluet",176],["çizgi ve nokta",283]].forEach(q=>YAZ(q[0],q[1]-40,170,80)); }
/* 24 · grup */
page("Grup çizerken tek tek insan değil, tek bir kütle düşünün: önce dış siluet, sonra başlar, sonra iç çizgiler. İnsanlar birbirini örtsün, uzaklıkları farklı olsun; başlar yine ufukta."+KUNYE);
{ const d=D.s_grup,h=148,w=h*d.w/d.h,s=h/d.h,x=150,y=32; UFUK(y+d.hz*s); RES("s_grup",x,y,w,h); T("Grup:",M,62,120,{fs:34,b:1}); T("tek kütle.",M,76.5,120,{fs:34,b:1}); T("birbirini örtsünler",M,97,110,{fs:20,c:G}); }
/* 25 */ page("Özet. Öğrenciler defterine yazsın. Buradan föylere geçebilirsiniz: insan föylerinin 15–18. sayfaları aynı konunun alıştırması."+KUNYE);
{ const h=56; UFUK(h); KISI("adam",272,h,176); T("Ayağı koy.",M,76,180,{fs:44,b:1}); T("Gözü ufka değdir.",M,98,180,{fs:44,b:1}); T("Aradaki boyu çiz.",M,120,180,{fs:44,b:1}); }

/* ================= ÇIKTI ================= */
const mm=v=>v/25.4;
function toPptx(){
  const p=new pptxgen(); p.defineLayout({name:"GEN",width:mm(PW),height:mm(PH)}); p.layout="GEN"; p.title="İnsan Çizmek"; p.author="IMC321 Serbest Çizim Teknikleri";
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
  fs.writeFileSync(path.join(OUT,NAME+".html"),`<!doctype html><html lang="tr"><meta charset="utf-8"><title>İnsan Çizmek</title><style>@page{size:${PW}mm ${PH}mm;margin:0}*{margin:0;box-sizing:border-box}section{position:relative;width:${PW}mm;height:${PH}mm;overflow:hidden;page-break-after:always;background:#fff}section>*{position:absolute}img{max-width:none}svg{left:0;top:0;width:${PW}mm;height:${PH}mm}.t{font-family:Arial,"Liberation Sans",sans-serif;line-height:1.2;white-space:pre}</style>${body}</html>`);
}
(async()=>{ toHtml(); await toPptx();
  const {chromium}=require("playwright"); const b=await chromium.launch(); const g=await b.newPage(); await g.goto("file://"+path.resolve(OUT,NAME+".html")); await g.waitForLoadState("networkidle");
  const bad=await g.evaluate(()=>[...document.querySelectorAll(".t")].filter(d=>{ const r=document.createRange(); r.selectNodeContents(d); const a=r.getBoundingClientRect(),b=d.getBoundingClientRect(); return a.width>b.width+1; }).map(d=>d.textContent.slice(0,60)));
  console.log("genişliğini aşan metin:",bad.length?bad:"yok");
  await g.pdf({path:path.join(OUT,NAME+".pdf"),preferCSSPageSize:true,printBackground:true}); await b.close(); console.log("sayfa:",pages.length);
})();
