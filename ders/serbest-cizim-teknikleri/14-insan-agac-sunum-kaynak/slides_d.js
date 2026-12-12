/* Gerçek çizim örnekleri kullanan slaytlar (gorseller/ klasöründeki görseller) */
const Lb=require("./lib.js");
const {C,M,F,R,L,TXT,NOTE,LIST,light,head,IMG,KEYS,ETIKET}=Lb;

const KUNYE="\nGörsel öğretim örneğidir; çizeri ve kaynağı (künye) eklenmeli. Slaytta ayrıca yazılı künye yok; sunumu paylaşmadan önce dipnot ya da kaynak slaytı ekleyin.";

/* ---------- İNSAN · ufuk çizgisi (3 slayt) ---------- */
function ufukYuruyen(){
  light(); head("Ufuk çizgisi","ayaktakilerin gözü hep aynı çizgide.");
  IMG("ufuk_yuruyen",M,1.95,8.1,5.0,{valign:"middle"});
  KEYS(["ufuk = göz hizası","yakın da uzak da","başlar aynı çizgide","ayaklar farklı"],9.5,2.55,2.9,0.95,22);
  NOTE("Ufuk çizgisi = çizenin gözünün yüksekliği. Ayakta duran herkesin gözü bu çizgiden geçer: yakındaki de uzaktaki de. Başlar aynı çizgide dizilir; ayaklar yakında aşağıda, uzakta yukarıda.\nGörseldeki İngilizce yazı: 'EYE LINE / HORIZON LINE — tüm göz çizgileri göz hizasında; tüm eskizler göz hizasından çizilmiş'."+KUNYE);
}
function ufukKural(){
  light(); head("Ufuk kuralı","bir kural, iki istisna.");
  IMG("ufuk_kural",M,1.95,7.6,5.0,{valign:"middle"});
  const x=8.95;
  ETIKET("KURAL",x,2.2); TXT("tüm gözler ufuk çizgisinde",x,2.55,3.5,0.9,{fontSize:24,bold:true,lineSpacing:30});
  TXT("yakın · orta · uzak fark etmez",x,3.5,3.5,0.4,{fontSize:15,color:C.GREY});
  R(x,4.15,3.4,0.01,{fill:C.LIGHT,c:C.LIGHT,w:0.5});
  ETIKET("İKİ İSTİSNA",x,4.4);
  KEYS(["küçük insan (çocuk)","yüksekte duran ya da çukurdaki"],x,4.8,3.5,0.85,19);
  NOTE("Kural: kadrajda ayakta duran herkesin gözü ufuk çizgisindedir — ön planda da, orta planda da, arka planda da.\nİki istisna: (1) özne küçük bir insandır (çocuk vb.): gözü ufkun altında kalır; (2) özne yüksek bir nesnenin üstündedir ya da bir çukurdadır: gözü ufkun üstünde ya da altında kalır.\nGörselde ortadaki kaide üstündeki figürün başı ufkun çok üstünde; sağ altta çocuk ufkun altında."+KUNYE);
}
function gozYuksekligi(){
  light(); head("Göz yüksekliği değişirse","ufuk çizgisi ve insanlar birlikte kayar.");
  const r=IMG("goz_yuk_a",M,1.9,5.0,5.15,{valign:"middle",border:true});
  const x=6.7;
  [["yukarıdan bakış","ufuk yukarıda · insanlar ufkun altında"],["göz hizası","başlar ufukta"],["oturarak","ayaktakiler ufkun üstüne çıkar"],["alçaktan","ufuk ayak hizasına iner"]].forEach((t,i)=>{
    const y=2.2+i*1.15;
    TXT(t[0],x,y,5.6,0.45,{fontSize:24,bold:true});
    TXT(t[1],x,y+0.5,5.6,0.4,{fontSize:16,color:C.GREY});
  });
  NOTE("Her satırda solda bakan kişi (üstte: yüksekten, sonra göz hizası, sonra oturarak, en altta 'Yoda view' = çok alçak bakış), sağda iki çizgi: üstte ufuk çizgisi, altta zemin çizgisi.\nGöz alçaldıkça ufuk zemine iner ve aynı insanlar ufkun üstüne çıkar; göz yükseldikçe ufuk yukarı çıkar ve insanlar ufkun altında kalır.\nAlıştırma: aynı insan grubunu dört satırda dört farklı göz yüksekliğinden çiz."+KUNYE);
}
function ufukSeridi(){
  light(); head("Alıştırma: ufuk şeridi","dört satır, dört göz yüksekliği.");
  IMG("goz_yuk_b",8.2,1.65,4.2,5.4,{align:"right",valign:"middle",border:true});
  KEYS(["her satıra iki çizgi: ufuk ve zemin","insanları çizgiler arasına yerleştir","satır satır göz yüksekliğini değiştir","kalem kalkmasın · 5 dakika"],M,2.25,6.8,1.05,22);
  NOTE("Kâğıdı dört şeride böl. Her şeritte üstte ufuk çizgisi (HL), altta zemin çizgisi (GL). Soldaki göz, ufuk ve zemin arasındaki mesafeyi belirler. Aynı insanları her şeritte yeniden çiz; sadece ufukla ilişkileri değişir.\nGörsel bir çizim videosundan alınmış kare: 'People from diff. heights' — 'looking down', 'eye-level', 'sitting down', 'Yoda view'."+KUNYE);
}

/* ---------- İNSAN · mimarlar ---------- */
function mimarInsanYeni(){
  light(); head("Mimarlar insanı nasıl çizer?","");
  LIST([["1","Le Corbusier","ölçü"],["2","Gehry · Foster · Piano","imza çizgi"],["3","Siza","gündelik gözlem"],["4","Lina Bo Bardi","yaşam"],["5","Scarpa · Niemeyer","beden"],["6","Mies · Smithson","kolaj"]],M,2.1,0.82,26,10.8);
  NOTE("Altı tür: ölçü (Le Corbusier), imza çizgi (Gehry, Foster, Piano), gözlem (Siza), yaşam (Lina Bo Bardi), beden (Scarpa, Niemeyer), kolaj (Mies, Smithson). Önce dört figürü yan yana göstereceğim, sonra diğerlerini.");
}
function dortFigur(){
  light(); head("İnsanı tek çizgiye indirmek","");
  const cols=[["fig_corbusier","Le Corbusier","Modulor · ölçü"],["fig_gehry","Frank Gehry","karalama çizgisi"],["fig_foster","Norman Foster","tarama · silüet"],["fig_piano","Renzo Piano","leke"]];
  const cw=2.75, gap=0.17, y0=1.75, ih=4.0;
  cols.forEach((c,i)=>{
    const x=M+i*(cw+gap);
    IMG(c[0],x,y0,cw,ih,{align:"center",valign:"bottom"});
    L(x+0.2,y0+ih+0.1,x+cw-0.2,y0+ih+0.1,{c:C.LIGHT,w:0.75});
    TXT(c[1],x,y0+ih+0.3,cw,0.4,{fontSize:20,bold:true,align:"center"});
    TXT(c[2],x,y0+ih+0.75,cw,0.3,{fontSize:14,color:C.GREY,align:"center"});
  });
  NOTE("Dört mimar, dört farklı insan: Le Corbusier'nin Modulor'u ölçü sisteminin kendisi (1,83 m ve 2,26 m); Gehry insanı bir karalama çizgisiyle kuruyor; Foster hızlı taramayla bir silüet kuruyor; Piano insanı bir leke kadar sadeleştiriyor.\nHepsinde ortak olan: yüz ve ayrıntı yok, ölçek ve duruş var.\nLe Corbusier hakkında: Marsilya Unité arşivi üzerine bir çalışmaya göre 2.742 çizimin yalnızca 141'inde insan figürü var (EAHN). Figür her çizimde yok, ölçek gerektiğinde konuyor.\nHer görselin altındaki isimler görsele ait yazılardan alındı; orijinal çizimlerin tarih ve kaynağını eklemeniz önerilir."+KUNYE);
}

/* ---------- AĞAÇ ---------- */
function agacAdimlar(){
  light(); head("Ağaç nasıl çizilir?","gövde · taç · gölge alanı · tarama");
  const cw=2.75, gap=0.17, y0=1.95;
  const st=[["agac_adim1","1  gövde","yaprak kadar önemli"],["agac_adim2","2  taç","düzensiz, eşit değil"],["agac_adim3","3  gölge alanları","önce işaretle"],["agac_adim4","4  tarama","yalnızca işaretli yere"]];
  st.forEach((s,i)=>{
    const x=M+i*(cw+gap);
    IMG(s[0],x,y0,cw,3.45,{align:"center",valign:"middle"});
    TXT(s[1],x,y0+3.6,cw,0.45,{fontSize:20,bold:true,align:"center"});
    TXT(s[2],x,y0+4.1,cw,0.35,{fontSize:14,color:C.GREY,align:"center"});
  });
  NOTE("Dört adım: (1) gövdeyi çiz — en az yaprak kadar önemli; (2) tacı çiz — kenar düzensiz, eşit olmasın; (3) derinlik ve gölge alanlarını işaretle; (4) yalnızca işaretli yerleri tara.\nYanda ölçek için küçük bir insan figürü var.\nGörselde İngilizce adım yazıları var: 'Sketch a trunk — it is as important as foliage', 'Sketch foliage (mind it should not be even)', 'Mark the areas for depth and shadows', 'Do hatch on the marked area, it's simple!'."+KUNYE);
}
function agacIsik(){
  light(); head("Taç bir küredir","ışık · ara ton · gölge");
  IMG("agac_isik",M,1.65,4.0,5.4,{valign:"middle",border:true});
  KEYS(["önce küreyi boya","ışık yönünü seç","aynı ışık tacın üstünde","sonra yaprak dokusu"],6.3,2.45,6.0,1.0,22);
  NOTE("Üstte küre: ışık, ara ton, gölge. Ortada aynı küre taç olarak bölünüyor; aşağıda koyu tonlar tek tek yaprak kümelerine dönüşüyor.\nGeçen haftaki küre alıştırması ağaç tacına uygulanıyor.\nGörsel tek renk mürekkep (mavi) ile yapılmış; sizin çalışmanızda siyah mürekkep de olur."+KUNYE);
}
function agacNotlar(){
  light(); head("Taç = küre kümesi","ön taç · arka taç · aydınlık · karanlık");
  IMG("agac_notlar",M,1.7,6.3,5.3,{valign:"middle"});
  KEYS(["her taç birkaç küre","ön küre önde · arka küre arkada","ışık tarafı açık","gölge tarafı koyu"],7.75,2.45,4.7,1.05,21);
  NOTE("Bir ağaç tacı tek küre değil, küre kümesidir: ön taç ve arka taç ayrı kütleler, her birinin aydınlık ve karanlık tarafı var.\nGörseldeki notlar Vietnamca: 'tán trước' = ön taç, 'tán sau' = arka taç, 'sáng' = aydınlık, 'tối' = karanlık, 'nét' = çizgi. Öğrenci notlarının dilini göstermek yerine bunları Türkçe okuyun."+KUNYE);
}
function agacPlanGercek(){
  light(); head("Planda ağaç","taç dış çizgisi + gövde noktası");
  IMG("agac_plan_simge",M,1.8,4.55,4.0,{valign:"top",border:true});
  IMG("agac_plan_suluboya",5.8,1.8,3.7,4.0,{valign:"top",border:true});
  KEYS(["sade daire","dal ve doku","leke ve gölge"],10.0,2.4,2.6,1.05,20);
  TXT("taç çapı = gerçek taç genişliği: 6 m → 1:100'de 6 cm",M,6.2,11.5,0.4,{fontSize:18,color:C.GREY});
  NOTE("Planda ağaç üstten görülür. Solda çok sayıda plan ağaç sembolü: çizgi, dal, doku, gölge, boyalı. Ortada suluboya ile tamamlanmış altı plan ağaç: dal yapısı ve yaprak kütlesi.\nSoyutlama arttıkça: dal + doku → daire + nokta.\nÇap = taç genişliği; ölçekle orantılı: 6 m taç 1:100'de 6 cm."+KUNYE);
}
function agacKesitGercek(){
  light(); head("Kesitte ağaç","kesilmez: silüettir.");
  IMG("agac_kesit",M,1.95,7.7,5.0,{valign:"middle"});
  KEYS(["silüet + tarama","taç biçimi = tür","tek zemin çizgisi"],9.5,2.6,2.9,1.05,21);
  NOTE("Kesitte ağaç kesilmez; kesit düzleminin dışında görünüş olarak çizilir. Görselde sekiz ağaç: her birinde taç biçimi farklı (yayvan, küre, sütun, konik), gölge tarafı taramayla, gövde tek çizgiyle.\nTaç biçimini türe göre değil biçimine göre çiziyoruz."+KUNYE);
}
function agacInsanGercek(){
  light(); head("Ağaç ve insan","aynı zeminde, aynı çizimde.");
  IMG("agac_insan",M,1.8,4.3,5.2,{valign:"middle"});
  KEYS(["insan = ölçek","ağacın dibi = zemin çizgisi","tek çizgi kalınlığı"],6.5,2.5,5.8,1.05,22);
  NOTE("Mürekkep eskiz: uzun ağaçlar ve altlarında siyah insan silüetleri. İnsan figürü ağacın boyunu ve tacın genişliğini anlamlı kılar. Üstteki ağaç grubunda üç insan, alttaki tek ağaçta üç insan var; ikisi de aynı zemin çizgisine oturuyor.\nBu iki figür ölçek duygusu veriyor: ağaç ne kadar büyük?"+KUNYE);
}
function agacHizaGercek(){
  light(); head("Aynı ağaç: kesit ve plan","taç genişliği iki çizimde aynı.");
  IMG("agac_hiza",M,1.8,7.0,5.2,{valign:"middle"});
  KEYS(["kesit üstte · plan altta","dikey hizala","tür adı ve sayı: lejant"],8.5,2.5,3.9,1.1,21);
  NOTE("Renkli bir peyzaj çizimi: üstte kesit/görünüş, altta plan. Her ağacın taç genişliği iki çizimde aynı dikey hizada. Altta bitki adları (Fraxinus excelsior, Malus, Populus, Quercus vb.) dikey olarak yazılmış; üstteki küçük sayılar tür/adet kodu.\nBugünkü alıştırma föyü (Üç Ağaç: Plan ve Kesit) bu ilişkiyi çalıştırıyor."+KUNYE);
}

module.exports={ufukYuruyen,ufukKural,gozYuksekligi,ufukSeridi,mimarInsanYeni,dortFigur,agacAdimlar,agacIsik,agacNotlar,agacPlanGercek,agacKesitGercek,agacInsanGercek,agacHizaGercek};
