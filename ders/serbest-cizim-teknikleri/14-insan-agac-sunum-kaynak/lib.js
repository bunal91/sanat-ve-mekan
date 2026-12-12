/* ---------- temel ---------- */
const pptxgen = require("pptxgenjs");
const p = new pptxgen();
p.layout = "LAYOUT_WIDE";                         // 13.333 x 7.5 in
p.author = "IMC321 Serbest Çizim Teknikleri";
p.title  = "İnsan ve Ağaç";

const C = { INK:"1A1A1A", GREY:"707070", LIGHT:"D5DAE0", MID:"A8ADB2", BLUE:"2A6289",
            WHITE:"FFFFFF", PALE:"F4F6F8", DARKGREY:"3A3F45" };
const F = "Arial";
let S = null;
const setSlide = (x) => { S = x; };
const rad = (d) => d*Math.PI/180;

/* seed'li rastgele */
function mkRnd(seed){ let a=seed>>>0; return ()=>{ a=(a*1664525+1013904223)>>>0; return a/4294967296; }; }

/* ---------- ilkel şekiller (inç) ---------- */
function L(x1,y1,x2,y2,o={}){
  S.addShape(p.ShapeType.line,{x:Math.min(x1,x2),y:Math.min(y1,y2),w:Math.abs(x2-x1),h:Math.abs(y2-y1),
    flipV:(x2-x1)*(y2-y1)<0,
    line:{color:o.c||C.INK,width:o.w||1,dashType:o.dash||"solid"}});
}
function PL(pts,o={}){ for(let i=0;i<pts.length-1;i++) L(pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],o); }
function E(cx,cy,rx,ry,o={}){
  const fill=o.fill||null, lw=o.w===undefined?1:o.w;
  S.addShape(p.ShapeType.ellipse,{x:cx-rx,y:cy-ry,w:2*rx,h:2*ry,
    fill: fill?{color:fill}:{type:"none"},
    line: lw>0?{color:o.c||C.INK,width:lw}:{color:fill||C.WHITE,width:0.01}});
}
function R(x,y,w,h,o={}){
  const fill=o.fill||null, lw=o.w===undefined?1:o.w;
  S.addShape(p.ShapeType.rect,{x,y,w,h,
    fill: fill?{color:fill}:{type:"none"},
    line: lw>0?{color:o.c||C.INK,width:lw,dashType:o.dash||"solid"}:{color:fill||C.WHITE,width:0.01}});
}
function POLY(pts,o={}){
  const xs=pts.map(q=>q[0]), ys=pts.map(q=>q[1]);
  const x0=Math.min(...xs), y0=Math.min(...ys);
  const w=Math.max(Math.max(...xs)-x0,0.001), h=Math.max(Math.max(...ys)-y0,0.001);
  const fill=o.fill||null, lw=o.w===undefined?1:o.w;
  S.addShape(p.ShapeType.custGeom,{x:x0,y:y0,w,h,
    fill: fill?{color:fill}:{type:"none"},
    line: lw>0?{color:o.c||C.INK,width:lw}:{color:fill||C.WHITE,width:0.01},
    points: pts.map((q,i)=>({x:q[0]-x0,y:q[1]-y0,moveTo:i===0})).concat([{close:true}])});
}
function TXT(t,x,y,w,h,o={}){
  S.addText(t,Object.assign({isTextBox:true,margin:0,x,y,w,h,fontFace:F,fontSize:16,color:C.INK,valign:"top"},o));
}
function NOTE(t){ if(S) S.addNotes(t); }

/* ---------- kapsül ve manken ---------- */
function CAP(a,b,t,col){
  const dx=b[0]-a[0], dy=b[1]-a[1], d=Math.hypot(dx,dy)||1e-6, nx=-dy/d*t/2, ny=dx/d*t/2;
  POLY([[a[0]+nx,a[1]+ny],[b[0]+nx,b[1]+ny],[b[0]-nx,b[1]-ny],[a[0]-nx,a[1]-ny]],{fill:col,w:0});
  E(a[0],a[1],t/2,t/2,{fill:col,w:0}); E(b[0],b[1],t/2,t/2,{fill:col,w:0});
}
const mir = (parts)=>parts.map(q=>q.k==="cap"
  ? {k:"cap",a:[-q.a[0],q.a[1]],b:[-q.b[0],q.b[1]],t:q.t}
  : {k:"ell",c:[-q.c[0],q.c[1]],rx:q.rx,ry:q.ry});
const cap=(a,b,t)=>({k:"cap",a,b,t});
const ell=(c,rx,ry)=>({k:"ell",c,rx,ry});

/* poz verileri: birim = ayakta boy (H); x merkez çizgisinden, y tepeden (0) ayağa (1) */
const POSE = {};
{
  const half=[ cap([-0.098,0.19],[-0.116,0.365],0.045), cap([-0.116,0.365],[-0.118,0.50],0.038), cap([-0.118,0.50],[-0.118,0.545],0.03),
               cap([-0.045,0.50],[-0.05,0.74],0.082), cap([-0.05,0.74],[-0.052,0.955],0.058), cap([-0.052,0.968],[-0.085,0.99],0.03) ];
  POSE.stand=[ ell([0,0.068],0.05,0.07), cap([0,0.128],[0,0.168],0.04), cap([-0.095,0.19],[0.095,0.19],0.046),
               cap([0,0.205],[0,0.455],0.152) ].concat(half, mir(half));
}
POSE.walk=[ ell([0.012,0.068],0.052,0.07), cap([0.004,0.128],[0.004,0.168],0.04),
  cap([0.0,0.205],[0.0,0.46],0.122),
  cap([0.0,0.19],[-0.045,0.365],0.045), cap([-0.045,0.365],[-0.075,0.50],0.038),
  cap([0.0,0.19],[0.055,0.365],0.04),  cap([0.055,0.365],[0.095,0.49],0.034),
  cap([0.0,0.50],[0.075,0.735],0.085), cap([0.075,0.735],[0.13,0.955],0.058), cap([0.13,0.968],[0.185,0.99],0.03),
  cap([0.0,0.50],[-0.03,0.735],0.08),  cap([-0.03,0.735],[-0.115,0.925],0.055), cap([-0.115,0.935],[-0.07,0.99],0.03) ];
POSE.sit=[ ell([0.02,0.272],0.052,0.07), cap([0.012,0.335],[0.012,0.375],0.04),
  cap([0.01,0.395],[0.0,0.685],0.122),
  cap([0.01,0.395],[0.03,0.56],0.045), cap([0.03,0.56],[0.17,0.62],0.038),
  cap([0.0,0.70],[0.24,0.70],0.085), cap([0.24,0.70],[0.24,0.945],0.058), cap([0.24,0.968],[0.30,0.985],0.03) ];
POSE.gest=[ ell([0.028,0.068],0.05,0.07), cap([0.022,0.128],[0.016,0.168],0.04), cap([-0.082,0.19],[0.112,0.172],0.046),
  cap([0.015,0.205],[-0.018,0.455],0.152),
  cap([-0.082,0.19],[-0.16,0.35],0.045), cap([-0.16,0.35],[-0.075,0.50],0.038),
  cap([0.112,0.175],[0.17,0.33],0.045),  cap([0.17,0.33],[0.20,0.49],0.038), cap([0.20,0.49],[0.205,0.53],0.03),
  cap([-0.065,0.50],[-0.075,0.74],0.082), cap([-0.075,0.74],[-0.075,0.955],0.058), cap([-0.078,0.968],[-0.11,0.99],0.03),
  cap([0.035,0.49],[0.09,0.735],0.082),  cap([0.09,0.735],[0.135,0.95],0.058), cap([0.135,0.965],[0.17,0.99],0.03) ];
POSE.reach=[ ell([0.02,0.068],0.05,0.07), cap([0.015,0.128],[0.01,0.168],0.04), cap([-0.088,0.19],[0.108,0.18],0.046),
  cap([0.01,0.205],[0.0,0.455],0.152),
  cap([-0.088,0.19],[-0.17,0.085],0.045), cap([-0.17,0.085],[-0.205,-0.03],0.038),
  cap([0.108,0.185],[0.125,0.36],0.045),  cap([0.125,0.36],[0.125,0.495],0.038),
  cap([-0.04,0.50],[-0.07,0.74],0.082), cap([-0.07,0.74],[-0.08,0.955],0.058), cap([-0.082,0.968],[-0.115,0.99],0.03),
  cap([0.05,0.50],[0.08,0.74],0.082),  cap([0.08,0.74],[0.085,0.955],0.058), cap([0.088,0.968],[0.12,0.99],0.03) ];

/* gövdeyi çiz. style: "sil" (dolu) | "out" (kontur) | "stick" (çubuk) ; col: dolgu/çizgi rengi */
function BODYP(parts,cx,baseY,H,style,col,lw){
  col=col||C.INK; lw=(lw===undefined?1.25:lw);
  const X=(u)=>cx+u*H, Y=(v)=>baseY-H+v*H;
  const thin = style==="stick" ? 0.42 : 1;
  const draw=(c,grow)=>{
    parts.forEach(q=>{
      if(q.k==="cap") CAP([X(q.a[0]),Y(q.a[1])],[X(q.b[0]),Y(q.b[1])],q.t*H*thin+grow,c);
      else E(X(q.c[0]),Y(q.c[1]),q.rx*H+grow/2,q.ry*H+grow/2,{fill:c,w:0});
    });
  };
  if(style==="out"){ const e=lw/72*2; draw(col,e); draw(C.WHITE,0); }
  else draw(col,0);
}
function BODY(pose,cx,baseY,H,style,col,lw){ BODYP(POSE[pose],cx,baseY,H,style,col,lw); }
/* soyut: çizgi + nokta (ayakta) */
function LINEDOT(cx,baseY,H,col,w){
  col=col||C.INK; w=w||2;
  L(cx,baseY,cx,baseY-H*0.86,{c:col,w});
  E(cx,baseY-H*0.93,H*0.075,H*0.075,{fill:col,w:0});
}
/* çubuk pikto: baş dolu, gövde/uzuvlar ince çizgi */
function PIKTO(cx,baseY,H,col,w){
  col=col||C.INK; w=w||2;
  const X=(u)=>cx+u*H, Y=(v)=>baseY-H+v*H;
  E(X(0),Y(0.065),H*0.06,H*0.06,{fill:col,w:0});
  L(X(0),Y(0.14),X(0),Y(0.50),{c:col,w});
  L(X(-0.11),Y(0.20),X(0.11),Y(0.20),{c:col,w});
  L(X(-0.11),Y(0.20),X(-0.12),Y(0.46),{c:col,w});
  L(X(0.11),Y(0.20),X(0.12),Y(0.46),{c:col,w});
  L(X(0),Y(0.50),X(-0.055),Y(0.99),{c:col,w});
  L(X(0),Y(0.50),X(0.055),Y(0.99),{c:col,w});
}
/* plan figürü. mode: full | simple | circle | dot */
function PLANPERSON(cx,cy,H,mode,col){
  col=col||C.INK;
  if(mode==="dot")    { E(cx,cy,H*0.045,H*0.045,{fill:col,w:0}); return; }
  if(mode==="circle") { E(cx,cy,H*0.13,H*0.13,{c:col,w:1.25}); return; }
  if(mode==="full")   { E(cx-H*0.165,cy+H*0.02,H*0.032,H*0.062,{fill:C.WHITE,c:col,w:1}); E(cx+H*0.165,cy+H*0.02,H*0.032,H*0.062,{fill:C.WHITE,c:col,w:1}); }
  E(cx,cy,H*0.13,H*0.058,{fill:C.WHITE,c:col,w:1.25});
  E(cx,cy-H*0.012,H*0.045,H*0.045,{fill:col,w:0});
}

/* ---------- ağaç ---------- */
/* taç = elips listesi; mod: sil | out (kontur) ; col rengi */
function CROWN(ells,mode,col,lw,fillIn){
  col=col||C.INK; lw=(lw===undefined?1.25:lw);
  if(mode==="sil"){ ells.forEach(e=>E(e[0],e[1],e[2],e[3],{fill:col,w:0})); return; }
  const g=lw/72;
  ells.forEach(e=>E(e[0],e[1],e[2]+g,e[3]+g,{fill:col,w:0}));
  ells.forEach(e=>E(e[0],e[1],e[2],e[3],{fill:fillIn||C.WHITE,w:0}));
}
/* lobu halkası: merkez, yarıçaplar, lob sayısı */
function LOBES(cx,cy,rx,ry,n,lr,seed,j){
  const rnd=mkRnd(seed||7), out=[[cx,cy,rx*0.92,ry*0.92]];
  for(let i=0;i<n;i++){
    const a=i/n*2*Math.PI+ (rnd()-0.5)*0.3, k=0.80+(rnd()-0.5)*(j||0.12);
    const s=lr*(0.85+rnd()*0.3);
    out.push([cx+Math.cos(a)*rx*k, cy+Math.sin(a)*ry*k, s*rx, s*ry>0?s*ry:s*rx]);
  }
  return out;
}
/* taç tipleri (yerel birim: genişlik W, yükseklik Ht; taban ağacın tepesi) */
function crownShape(type,cx,cy,W,Ht,seed){
  const rx=W/2, ry=Ht/2;
  switch(type){
    case "yayvan": return LOBES(cx,cy,rx,ry,12,0.30,seed,0.14);
    case "kure":   return LOBES(cx,cy,rx,ry,10,0.32,seed,0.10);
    case "sutun":  return LOBES(cx,cy,rx,ry,10,0.34,seed,0.10);
    case "semsiye":return LOBES(cx,cy,rx,ry,12,0.30,seed,0.12);
    case "konik": {
      const out=[], n=6, rnd=mkRnd(seed||3);
      for(let i=0;i<n;i++){
        const t=i/(n-1), yy=cy-ry+ry*2*(i+0.6)/ (n+0.3), ww=rx*(0.25+0.85*t);
        out.push([cx,yy,ww,ry*2/n*0.78]);
        out.push([cx-ww*0.55,yy+ry*0.02,ww*0.5,ry*2/n*0.6]);
        out.push([cx+ww*0.55,yy+ry*0.02,ww*0.5,ry*2/n*0.6]);
      }
      return out;
    }
  }
  return [[cx,cy,rx,ry]];
}
/* gövde: üstte dar, altta geniş + kök genişlemesi */
function TRUNK(cx,topY,baseY,wTop,wBase,col){
  col=col||C.INK;
  POLY([[cx-wTop/2,topY],[cx+wTop/2,topY],[cx+wBase/2*0.85,baseY-(baseY-topY)*0.12],[cx+wBase/2*1.5,baseY],
        [cx-wBase/2*1.5,baseY],[cx-wBase/2*0.85,baseY-(baseY-topY)*0.12]],{fill:col,w:0});
}
/* çıplak ağaç iskeleti */
function SKELETON(x,y,len,ang,depth,seed,o={}){
  const rnd=mkRnd(seed||11), col=o.c||C.INK, w0=o.w0||5, D=depth;
  (function br(x,y,len,ang,k){
    const x2=x+Math.sin(ang)*len, y2=y-Math.cos(ang)*len;
    L(x,y,x2,y2,{c:col,w:Math.max(0.6,w0*Math.pow(0.6,k))});
    if(k>=D) return;
    const n=(k<D-1&&rnd()<0.35)?3:2;
    for(let i=0;i<n;i++){
      const side=(i===0?-1:(i===1?1:0));
      const da=(0.30+0.28*rnd())*side + (n===3&&i===2?(rnd()-0.5)*0.2:0);
      br(x2,y2,len*(0.66+0.14*rnd()),ang+da,k+1);
    }
  })(x,y,len,ang,0);
}
/* elips içine kırpılmış çizgi (tarama) */
function clipEll(x1,y1,x2,y2,cx,cy,rx,ry){
  const dx=x2-x1, dy=y2-y1;
  const a=(dx*dx)/(rx*rx)+(dy*dy)/(ry*ry);
  const b=2*((x1-cx)*dx/(rx*rx)+(y1-cy)*dy/(ry*ry));
  const c=((x1-cx)**2)/(rx*rx)+((y1-cy)**2)/(ry*ry)-1;
  const disc=b*b-4*a*c; if(disc<=0) return null;
  const s=Math.sqrt(disc), t1=(-b-s)/(2*a), t2=(-b+s)/(2*a);
  const u1=Math.max(0,t1), u2=Math.min(1,t2); if(u2<=u1) return null;
  return [x1+dx*u1,y1+dy*u1,x1+dx*u2,y1+dy*u2];
}
/* taç içine gölge tarama (sağ-alt yarı) */
function SHADEHATCH(cx,cy,rx,ry,n,col,w,ang){
  col=col||C.INK; w=w||0.75;
  const span=rx+ry;
  for(let i=0;i<n;i++){
    const off=-span+ (2*span)*i/(n-1);
    const x1=cx+off-ry*1.2, y1=cy+ry*1.2, x2=cx+off+ry*1.2, y2=cy-ry*1.2;     // 45° çizgi
    const seg=clipEll(x1,y1,x2,y2,cx,cy,rx*0.95,ry*0.95); if(!seg) continue;
    /* sadece sağ-alt: çizginin ortası merkezin sağ-altında olsun */
    const mx=(seg[0]+seg[2])/2-cx, my=(seg[1]+seg[3])/2-cy;
    if(mx/rx+my/ry > -0.15) L(seg[0],seg[1],seg[2],seg[3],{c:col,w});
  }
}

/* ---------- yer dokuları ---------- */
function GRASS(x,y,w,h,seed,col){
  const rnd=mkRnd(seed||5); col=col||C.INK;
  const n=Math.floor(w*h*15);
  for(let i=0;i<n;i++){
    const gx=x+rnd()*w, gy=y+h*0.15+rnd()*h*0.85, len=0.12+rnd()*0.16, a=rad(-70+rnd()*40);
    L(gx,gy,gx+Math.cos(a)*len,gy+Math.sin(a)*len,{c:col,w:0.75});
  }
}
function GRAVEL(x,y,w,h,seed,col){
  const rnd=mkRnd(seed||5); col=col||C.INK;
  const n=Math.floor(w*h*70);
  for(let i=0;i<n;i++) E(x+rnd()*w,y+rnd()*h,0.012,0.012,{fill:col,w:0});
}
function WATER(x,y,w,h,seed,col){
  const rnd=mkRnd(seed||5); col=col||C.INK;
  const rows=Math.floor(h/0.11);
  for(let r=0;r<rows;r++){
    let cx=x+rnd()*0.3; const yy=y+(r+0.5)*h/rows;
    while(cx<x+w-0.2){ const len=0.2+rnd()*0.7; L(cx,yy,Math.min(x+w,cx+len),yy,{c:col,w:0.75}); cx+=len+0.15+rnd()*0.35; }
  }
}
function PAVING(x,y,w,h,col){
  col=col||C.INK;                                 // perspektifte daralan döşeme
  const vx=x+w/2, vy=y-h*0.9;
  for(let i=0;i<=8;i++){ const bx=x+w*i/8; L(bx,y+h,vx+(bx-vx)*0.25,y,{c:col,w:0.75}); }
  for(let j=0;j<=5;j++){ const t=j/5, yy=y+h*(1-Math.pow(t,1.6)); const k=1-0.75*Math.pow(t,1.6); L(vx-(w/2)*k,yy,vx+(w/2)*k,yy,{c:col,w:0.75}); }
}
function SHADOWELL(cx,cy,rx,ry,col){ E(cx,cy,rx,ry,{fill:col||C.LIGHT,w:0}); }

/* ---------- ölçü çizgisi (dikey) ---------- */
function DIM(x,y1,y2,label,o={}){
  const c=o.c||C.BLUE;
  L(x,y1,x,y2,{c,w:1});
  L(x-0.07,y1,x+0.07,y1,{c,w:1}); L(x-0.07,y2,x+0.07,y2,{c,w:1});
  if(label){
    if(o.top) TXT(label,x-0.6,Math.min(y1,y2)-0.34,1.2,0.28,{fontSize:o.fs||13,color:c,bold:true,align:"center"});
    else if(o.left) TXT(label,x-1.52,(y1+y2)/2-0.12,1.4,0.3,{fontSize:o.fs||12,color:c,bold:true,align:"right"});
    else TXT(label,x+0.12,(y1+y2)/2-0.12,1.4,0.3,{fontSize:o.fs||12,color:c,bold:true});
  }
}
function HDIM(y,x1,x2,label,o={}){
  const c=o.c||C.BLUE;
  L(x1,y,x2,y,{c,w:1}); L(x1,y-0.07,x1,y+0.07,{c,w:1}); L(x2,y-0.07,x2,y+0.07,{c,w:1});
  if(label) TXT(label,x1,y-0.34,x2-x1,0.28,{fontSize:o.fs||12,color:c,bold:true,align:"center"});
}


/* tam ağaç: tür, merkez, zemin, taç genişliği/yüksekliği, gövde boyu */
function TREE(type,cx,baseY,Wc,Hc,trunkH,mode,col,fillIn,seed,trunkW,lw){
  col=col||C.INK;
  const topY=baseY-trunkH-Hc, cy=topY+Hc/2, tw=trunkW||Math.max(0.04,Wc*0.045);
  TRUNK(cx,baseY-trunkH-Hc*0.2,baseY,tw,tw*2.1,col);
  CROWN(crownShape(type,cx,cy,Wc,Hc,seed),mode,col,lw||1.25,fillIn);
}
/* madde listesi: [numara, kalın metin, açıklama] */
function LIST(items,x,y,gap,fs,w){
  items.forEach((it,i)=>{
    const yy=y+i*gap;
    TXT(it[0],x,yy,0.6,0.5,{fontSize:fs,bold:true,color:C.BLUE});
    S.addText([{text:it[1],options:{bold:true,color:C.INK}},{text:it[2]?("  "+it[2]):"",options:{color:C.GREY}}],
      {isTextBox:true,margin:0,x:x+0.7,y:yy,w:(w||10.5),h:0.5,fontFace:F,fontSize:fs,valign:"top"});
  });
}

/* ---------- slayt iskeletleri ---------- */
const M=0.9;
function light(){ const s=p.addSlide(); s.background={color:C.WHITE}; setSlide(s); return s; }
function dark(){ const s=p.addSlide(); s.background={color:C.INK}; setSlide(s); return s; }
function head(t,sub){
  TXT(t,M,0.62,11.5,0.7,{fontSize:32,bold:true});
  if(sub) TXT(sub,M,1.30,11.5,0.4,{fontSize:18,color:C.GREY});
}
function divider(word,sub,notes){
  dark();
  R(M,3.05,0.7,0.06,{fill:C.BLUE,w:0});
  TXT(word,M,3.25,11.5,1.3,{fontSize:72,bold:true,color:C.WHITE});
  if(sub) TXT(sub,M,4.55,11.5,0.5,{fontSize:20,color:C.MID});
  if(notes) NOTE(notes);
}
/* görsel yer tutucu: mimar çizimi için çerçeve + künye */
function FRAME(x,y,w,h,label,o={}){
  R(x,y,w,h,{fill:C.PALE,c:C.LIGHT,w:1});
  TXT(label||"görsel",x+0.2,y+h/2-0.2,w-0.4,0.4,{fontSize:14,color:C.MID,align:"center"});
  if(o.tag) TXT(o.tag,x+0.18,y+0.14,3,0.25,{fontSize:11,bold:true,color:C.GREY,charSpacing:1.5});
}
function CAPTION(x,y,w,name,work,keys,src,url){
  TXT(name,x,y,w,0.5,{fontSize:26,bold:true});
  TXT(work,x,y+0.55,w,0.7,{fontSize:15,color:C.GREY,lineSpacing:20});
  TXT(keys,x,y+1.35,w,1.5,{fontSize:18,lineSpacing:27});
  if(src) S.addText([{text:src,options:{hyperlink:url?{url,tooltip:url}:undefined,color:C.BLUE,fontSize:11}}],
    {isTextBox:true,margin:0,x,y:y+3.0,w,h:0.5,fontFace:F,valign:"top"});
}


/* ---------- gerçek çizim örnekleri (gorseller/) ---------- */
const fs_=require("fs"), path_=require("path");
const DIMS=JSON.parse(fs_.readFileSync(path_.join(__dirname,"gorseller","dims.json"),"utf8"));
/* IMG: görseli en-boy oranını koruyarak (x,y,w,h) kutusuna sığdırır. o.align: left|center|right, o.valign: top|middle|bottom, o.border: ince çerçeve */
function IMG(key,x,y,w,h,o={}){
  const d=DIMS[key]; if(!d) throw new Error("görsel yok: "+key);
  const k=Math.min(w/d.w,h/d.h), iw=d.w*k, ih=d.h*k;
  const ix=o.align==="right"?x+w-iw:o.align==="center"?x+(w-iw)/2:x;
  const iy=o.valign==="bottom"?y+h-ih:o.valign==="middle"?y+(h-ih)/2:y;
  S.addImage({path:path_.join(__dirname,"gorseller",d.file),x:ix,y:iy,w:iw,h:ih,altText:o.alt||key});
  if(o.border) R(ix,iy,iw,ih,{c:C.LIGHT,w:0.75});
  return {x:ix,y:iy,w:iw,h:ih};
}
/* KEYS: anahtar kelime satırları (mavi çubuk + metin) */
function KEYS(items,x,y,w,gap,fs){
  items.forEach((t,i)=>{
    const yy=y+i*gap;
    R(x,yy+0.07,0.05,fs/72*1.05,{fill:C.BLUE,w:0});
    TXT(t,x+0.25,yy,w-0.25,gap,{fontSize:fs,color:C.INK,lineSpacing:fs*1.25});
  });
}
/* ETIKET: küçük mavi büyük harf etiket */
function ETIKET(t,x,y,w){ TXT(t,x,y,w||4,0.3,{fontSize:12,bold:true,color:C.BLUE,charSpacing:2}); }

module.exports = { IMG,KEYS,ETIKET, p,C,F,M,setSlide,rad,mkRnd,L,PL,E,R,POLY,TXT,NOTE,CAP,cap,ell,mir,POSE,BODYP,BODY,LINEDOT,PIKTO,PLANPERSON,
  CROWN,LOBES,crownShape,TRUNK,SKELETON,clipEll,SHADEHATCH,GRASS,GRAVEL,WATER,PAVING,SHADOWELL,DIM,HDIM,TREE,LIST,
  light,dark,head,divider,FRAME,CAPTION,getS:()=>S };
