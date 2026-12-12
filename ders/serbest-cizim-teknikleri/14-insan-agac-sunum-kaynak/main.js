const Lb=require("./lib.js"); const A=require("./slides_a.js"); const B=require("./slides_b.js"); const Cc=require("./slides_c.js"); const D=require("./slides_d.js");
/* İNSAN */
A.cover(); A.statement(); Lb.divider("İnsan","");
A.olcek(); A.oran(); A.kutle(); A.merdiven(); A.planda(); A.kesitte();
D.ufukYuruyen(); D.ufukKural(); D.gozYuksekligi();
A.yakin(); A.dikkat(); A.soyutInsan(); A.pratikInsan(); D.ufukSeridi(); A.bes();
D.mimarInsanYeni(); D.dortFigur(); B.insanSiza(); B.insanLina(); B.insanBeden(); B.insanKolaj();
/* AĞAÇ */
Lb.divider("Ağaç","");
D.agacAdimlar(); D.agacIsik(); D.agacNotlar(); D.agacPlanGercek(); D.agacKesitGercek(); D.agacInsanGercek(); D.agacHizaGercek();
B.agacPersp(); B.agacTac(); B.agacSoyut(); B.agacOlcek(); B.agacZemin(); B.agacPratik();
B.mimarAgac(); B.agacMahony(); B.agacAsplund(); B.agacBurle(); B.agacRudolph(); B.agacLC();
/* ÖDEV */
Lb.divider("Ödev","Barselona Pavyonu");
Cc.barselona(); Cc.yapacaksin(); Cc.taslak(); Cc.bakacagim(); Cc.kapanis();
const out=process.argv[2]||"deck.pptx";
Lb.p.writeFile({fileName:out}).then(()=>console.log("yazıldı:",out));
