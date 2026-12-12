const Lb=require("./lib.js");
const {p,C,M,F,L,PL,E,R,TXT,NOTE,BODY,CROWN,LOBES,TREE,LIST,light,dark,head,divider,FRAME,mkRnd}=Lb;
const SS=()=>Lb.getS();

function barselona(){
  light();
  TXT("Barselona Pavyonu",M,1.9,11.5,1.1,{fontSize:58,bold:true});
  TXT("yaşayan bir mekâna çevir.",M,3.1,11.5,0.8,{fontSize:36,color:C.GREY});
  L(M,4.5,12.4,4.5,{w:1});
  [["plan · kesit · perspektif",M,4.5],["siyah-beyaz",5.6,3.0],["insan + ağaç",9.2,3.2]].forEach(t=>TXT(t[0],t[1],4.75,t[2],0.5,{fontSize:24}));
  TXT("Mies van der Rohe · 1929",M,6.6,6,0.3,{fontSize:14,color:C.GREY});
  NOTE("Ödev: Barselona Pavyonu'nun plan, kesit ve perspektifi siyah-beyaz olarak verilecek. Öğrenci insan ve ağaçla mekânı yaşatacak.\nKaynak çizimleri güvenilir bir yayından ya da kendi çizdiğiniz sade çizgi çizimlerinden hazırlayın.");
}
function yapacaksin(){
  light(); head("Ne yapacaksın?","");
  LIST([["1","üç çizimi al","plan · kesit · perspektif"],["2","plan","ağaç ve insanı yerleştir: nerede, kaç tane?"],
        ["3","kesit","ölçek figürü, ağaç silüeti, zemin"],["4","perspektif","ufuk çizgisi, yakın–uzak, gölge"],
        ["5","bir soyutlama düzeyi seç","üç çizimde tutarlı kal"]],M,2.15,0.95,26,10.8);
  NOTE("Beş adım. Soyutlama düzeyini öğrenci seçer ama üç çizimde aynı kalır (kontur, siluet, daire ve çizgi, nokta).\nPlan: insan ve ağaçlar mekânı nasıl kullanıyor? Kesit: ölçek ve zemin. Perspektif: ufuk, yakın–uzak, gölge.");
}
function taslak(){
  light(); head("Ödev taslağı","A3 yatay · tek pafta");
  const k=0.0155, X0=M, Y0=1.95, W=420*k, H=297*k;
  R(X0,Y0,W,H,{w:1.5});
  FRAME(X0+15*k,Y0+15*k,390*k,125*k,"plan",{tag:"PLAN"});
  FRAME(X0+15*k,Y0+150*k,190*k,132*k,"kesit",{tag:"KESİT"});
  FRAME(X0+215*k,Y0+150*k,190*k,132*k,"perspektif",{tag:"PERSPEKTİF"});
  const lines=["A3 yatay","siyah-beyaz","fineliner + kurşun","üç çizim, tek pafta","teslim: fiziksel + ders platformu","tarih: duyurulacak"];
  lines.forEach((t,i)=>TXT(t,8.1,2.1+i*0.62,4.4,0.5,{fontSize:20,color:i===0?C.INK:C.GREY,bold:i===0}));
  NOTE("Ödev taslağı: tek A3 yatay pafta, üç çerçeve: üstte plan (geniş), altta kesit ve perspektif. Çerçevelerin içine Barselona Pavyonu'nun siyah-beyaz çizimleri yerleştirilecek.\nTeslim: hem fiziksel olarak derse getirilir hem ders platformuna yüklenir (izlence 7.3). Teslim tarihi platformda duyurulacak.");
}
function bakacagim(){
  light(); head("Neye bakacağım?","");
  LIST([["1","ölçek ve oran",""],["2","ufuk çizgisi, yakın–uzak",""],["3","soyutlama tutarlılığı",""],["4","mekânı yaşatma","nerede, neden?"]],M,2.35,0.95,30,10.8);
  NOTE("Ölçütler izlencedeki on ölçütten seçildi: kuruluş ve oran, tekniğin yerinde kullanımı, kavramsal karar ve anlatı, dosya düzeni ve sunum niteliği.");
}
function kapanis(){
  dark();
  TXT("Mekânı yaşat.",M,2.2,8,1.2,{fontSize:66,bold:true,color:C.WHITE});
  TXT("gelecek hafta: katmanlı temsil ve kuru boya",M,3.6,9,0.5,{fontSize:22,color:C.MID});
  TXT("kalem ve defterini getir",M,4.2,9,0.5,{fontSize:22,color:C.MID});
  const gy=6.2; L(8.2,gy,12.5,gy,{c:C.GREY,w:1});
  TREE("yayvan",8.8,gy,1.7,1.2,1.1,"out",C.WHITE,C.INK,3);
  BODY("stand",10.0,gy,1.9,"sil",C.WHITE);
  TREE("konik",11.1,gy,1.2,2.1,0.5,"out",C.WHITE,C.INK,4);
  BODY("walk",12.1,gy,1.5,"sil",C.WHITE);
  NOTE("Kapanış. Gelecek hafta (13.): katmanlı temsil ve kuru boya; final projesinin tanıtılması. Bugünkü ağaç ve insan çizimleri finaldeki katmanların ham maddesi.");
}
module.exports={barselona,yapacaksin,taslak,bakacagim,kapanis};
