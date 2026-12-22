
"use strict";
const PALETTES = {"colorstar": [["White No Clear", "#fefefe"], ["C01 White", "#ffffff"], ["C02 Light Grey", "#b9b9b9"], ["C03 Mid Grey", "#8c8e90"], ["C04 Dark Grey", "#454b52"], ["C05 Anthracite", "#292c30"], ["C06 Black", "#000000"], ["C07 Cool Anthracite", "#222e40"], ["C08 Cool Grey", "#707b87"], ["C09 Orange", "#e85110"], ["C10 Light Orange", "#d46d1e"], ["C11 Gold", "#c68929"], ["C12 Yellow", "#ffc300"], ["C13 Lemon", "#f1e83a"], ["C14 Limegreen", "#9cbd42"], ["C15 Dark Green", "#264028"], ["C16 Olive", "#5c6514"], ["C17 Grass Green", "#3e660c"], ["C18 Glen Green", "#325933"], ["C19 Forest Green", "#3b522d"], ["C20 Turquoise", "#26624a"], ["C21 Sea Blue", "#3d7b87"], ["C22 Cobalt Blue", "#254b77"], ["C23 Marine Blue", "#114c5c"], ["C24 Lagoon Blue", "#b3c9e3"], ["C25 Sky Blue", "#8bb9de"], ["C26 Light Blue", "#6889d3"], ["C27 Mid Blue", "#1d35a7"], ["C28 Royal Blue", "#172d75"], ["C29 Navy", "#1b2b4a"], ["C30 Deep Blue", "#081838"], ["C30(b)Dark Navy, only for old", "#0d1545"], ["C31 Purple", "#290970"], ["C32 Dark Purple", "#3e1258"], ["C33 Burgundy", "#94193e"], ["C34 Wine", "#6e2c30"], ["C35 Dark Fuchsia", "#c01d5f"], ["C36 Fuchsia", "#f2057f"], ["C37 Hot Pink", "#ed74ab"], ["C38 Bright Red", "#cc140a"], ["C39 Red", "#e00000"], ["C40 Ruby", "#b51b1b"], ["C41 Brick Red", "#6c252d"], ["C42 Chocolate", "#3e2020"], ["C43 Walnut", "#4f2d12"], ["C44 Brown", "#89542c"], ["C45 Sandalwood", "#a67953"], ["C46 Taupe", "#463a2a"], ["C47 Light Beige", "#f0cea7"], ["C48 Violet", "#906fc8"], ["C49 Peach", "#f0ae9f"], ["C50 Soft Orange", "#ebb759"], ["C51 Pink", "#f0a1c5"], ["C52 Raspberry", "#cc8a8a"], ["C53 Coral", "#d67a89"], ["C54 Salmon", "#fcad92"], ["C55 Light Yellow", "#faf1ad"], ["C56 Cactus", "#8d9352"], ["C57 Mint", "#9bccbd"], ["C58 Bright gold", "#c4914d"], ["C58 (b) Moss old", "#9cab80"], ["C59 Azure", "#6798b3"], ["C60 Lavender", "#7777ad"], ["C61 Charcoal", "#1c1918"], ["C62 Dark Ash", "#474747"], ["C63 Grey Ash", "#7a7a7a"], ["C64 Light Ash", "#c2c2c2"], ["C65 Warm Grey", "#857264"], ["C66 Light Green", "#66a135"]], "colorstar_hd": [["A01 Light Yellow", "#faf1ad"], ["A02 Lemon", "#f1e83a"], ["A03 Chartreuse", "#d6c331"], ["A04 Amber", "#c49106"], ["A05 Yellow", "#ffc300"], ["A06 Gold", "#c46900"], ["A07 Bright Gold", "#c68929"], ["A08 Soft Orange", "#ebb759"], ["A09 Grapefruit", "#ee482e"], ["A10 Light Orange", "#d46d1e"], ["B01 Orange", "#e85110"], ["B02 Red", "#e00000"], ["B03 Bright Red", "#cc140a"], ["B04 Carmine Red", "#af0000"], ["B05 Ruby", "#b5201b"], ["B06 Cardinal Red", "#9b2a34"], ["B07 Burgundy", "#94193e"], ["B08 Wine", "#6e2c30"], ["B09 Brick Red", "#791e00"], ["B10 Maroon", "#3e0000"], ["C01 Peach", "#f0ae9f"], ["C02 Salmon", "#fcad92"], ["C03 Raspberry", "#cc8a8a"], ["C04 Coral", "#d67a89"], ["C05 Pink", "#f0a1c5"], ["C06 Baby Pink", "#ff7682"], ["C07 Blush Pink", "#ff6382"], ["C08 Hot Pink", "#ed74ab"], ["C09 Fuchsia", "#f2057f"], ["C10 Dark Fuchsia", "#c01d5f"], ["D01 Violet", "#906fc8"], ["D02 Lavender", "#7777ad"], ["D03 Lilac Purple", "#7251aa"], ["D04 Amethyst", "#59598f"], ["D05 Royal Purple", "#3d2782"], ["D06 Persian Blue", "#18125c"], ["D07 Purple", "#290970"], ["D08 Dusty Mauve", "#6e395a"], ["D09 Verbena", "#5a2546"], ["D10 Dark Purple", "#3e1233"], ["E01 Lagoon Blue", "#b3c9e3"], ["E02 Sky Blue", "#8bb9de"], ["E03 Light Blue", "#6889d3"], ["E04 Azure", "#6798b3"], ["E05 Denium Blue", "#4c6699"], ["E06 Mid Blue", "#3149bb"], ["E07 Royal Blue", "#172d75"], ["E08 Cobalt Blue", "#254b77"], ["E09 Marine Blue", "#114c5c"], ["E10 Navy", "#1b2b4a"], ["F01 Deep Blue", "#081838"], ["F02 Cool Grey", "#707b87"], ["F03 Cool Anthracite", "#222e40"], ["F04 Spearmint", "#7bd1cd"], ["F05 Mint", "#7bccaa"], ["F06 Pacific Blue", "#28bbbc"], ["F07 Aquamarine", "#0a9d9e"], ["F08 Light Cyan", "#1db3db"], ["F09 Sea Blue", "#277b87"], ["F10 Pale Blue", "#befcfc"], ["G01 Pistachio Green", "#9be0bd"], ["G02 Moss", "#9cab80"], ["G03 Sage Green", "#696e45"], ["G04 Artichoke", "#546e5f"], ["G05 Pastel Green", "#a1dc54"], ["G06 Appel Green", "#6faa22"], ["G07 Cactus", "#8d9352"], ["G08 Lime Green", "#9cbd42"], ["G09 Light Green", "#66a135"], ["G10 Spring Green", "#2d8f3b"], ["H01 Grass Green", "#3e660c"], ["H02 Olive", "#5c6514"], ["H03 Autumn Green", "#6e5b17"], ["H04 Glen Green", "#325933"], ["H05 Forest Green", "#3b522d"], ["H06 Turquoise", "#26624a"], ["H07 Dark Green", "#264028"], ["H08 Light Beige", "#f0cea7"], ["H09 Sand", "#a0773d"], ["H10 Sandalwood", "#a67953"], ["I01 Ash Brown", "#976a44"], ["I02 Camel Brown", "#a6653f"], ["I03 Brown", "#89542c"], ["I04 Terracotta", "#a24500"], ["I05 Sienna", "#8e3100"], ["I06 Dark Sienna", "#7a1d00"], ["I07 Walnut", "#4f2d12"], ["I08 Chocolat", "#3d1b00"], ["I09 Taupe", "#463a2a"], ["I10 Warm Grey", "#857264"], ["J01 White", "#ffffff"], ["J02 Light Grey", "#b9b9b9"], ["J03 Mid Grey", "#8c8e90"], ["J04 Dark Grey", "#454b52"], ["J05 Anthracite", "#292c30"], ["J06 Light Ash", "#c2c2c2"], ["J07 Grey Ash", "#7a7a7a"], ["J08 Dark Ash", "#474747"], ["J09 Charcoal", "#1c1918"], ["J10 Black", "#000000"], ["White No Clear", "#fefefe"]], "classic": [["100 Burgundy", "#80293d"], ["101 Charcoal", "#666366"], ["102 Brown", "#9e5205"], ["103 Dark Gold", "#c27d05"], ["104 Turquoise", "#006973"], ["105 Purple", "#59178a"], ["106 Light Blue", "#93bfe8"], ["107 Royal Blue", "#3c5a87"], ["108 Black - NS8", "#1f1a17"], ["109 Gold", "#e4bf00"], ["110 Emerald Green", "#0f7a56"], ["111 Chocolate", "#82613b"], ["112 Red", "#d90b38"], ["114 Cranberry", "#8f2140"], ["115 Grey", "#94948f"], ["116 Silver", "#7a7a78"], ["117 Forest Green", "#355e42"], ["118 Navy", "#00214d"], ["119 Rose", "#ba8285"], ["120 Sandalwood", "#c2a787"], ["121 Steel Blue", "#454755"], ["123 Suede", "#9e8a6d"], ["126 Clay", "#b34307"], ["127 Orange", "#f27d00"], ["128 Yellow", "#ffff00"], ["130 Aquamarine", "#5cc9ba"], ["140 White", "#ffffff"], ["306 Sky Blue", "#64c9ed"], ["308 Mid Grey", "#6a656d"], ["311 Bright Red", "#b80707"], ["335 Hot Pink", "#ea579f"], ["340 Green", "#006b3f"], ["363 Bronze", "#7c6316"], ["366 Bright Green", "#55b755"], ["369 Airforce Blue", "#2b5763"], ["381 Peach", "#f0c49e"], ["382 Dark Beige", "#997059"], ["383 Light Brown", "#8f5c30"], ["384 Dark Brown", "#421e03"], ["385 Moss Green", "#3d4713"], ["386 Dark Green", "#00665c"], ["387 Light Grey", "#828585"], ["388 Dark Grey", "#403b33"], ["389 Pale Pink", "#f1bdd8"], ["390 Cherry Red", "#9e292b"], ["391 Plum", "#4d2942"], ["392 Fuschia", "#ad0078"], ["393 Violet", "#91829d"], ["394 Champagne", "#f7eed0"], ["395 Pale Yellow", "#efd083"], ["396 Bright Orange", "#ed6e00"], ["397 Wine Red", "#7d212b"], ["398 Bright Blue", "#003896"], ["399 Grass Green", "#404714"], ["400 Cloud Grey", "#dedddb"], ["401 Cookie Brown", "#906952"], ["402 Sea Green", "#4caeaa"], ["403 Lime Green", "#ded531"], ["404 True Blue", "#03326b"], ["405 Icy Grey", "#8397aa"], ["406 Tropical Blue", "#7fc0e7"], ["407 Cranberry", "#961f57"], ["408 Mid Blue", "#266fcb"], ["409 Crimson Red", "#c9002d"], ["411 Tarnished Grey", "#394049"], ["412 Apple Green", "#b2d567"], ["413 Parmaviolet", "#8783d3"], ["414 Baby Pink", "#e9b4c3"], ["415 Scarlet", "#de2f10"], ["416 Lemon Yellow", "#f1e968"], ["417 Baby Blue", "#8bafe9"], ["418 Desert Gold", "#c88922"], ["419 Pebble Grey", "#f0ebef"], ["420 Peacock", "#002633"], ["421 Denim", "#0b1326"], ["422 Arctic", "#6e93b8"], ["423 Bermuda Blue", "#052b31"], ["426 Ocean", "#09505f"], ["427 Cornflower", "#8da4eb"], ["428 Azure", "#000d99"], ["429 Space Blue", "#181026"], ["430 Pear", "#66991f"], ["431 Tea", "#97e85d"], ["432 Pine", "#125c38"], ["433 Avocado", "#b5ba12"], ["434 Spring", "#9eb300"], ["435 Seaweed", "#363d18"], ["436 Metallic", "#323d3a"], ["437 Kiwk", "#302d05"], ["439 Rust", "#712617"], ["440 Crimson", "#990033"], ["442 Grape", "#4d0033"], ["443 Postal", "#990027"], ["444 Black Forest", "#251020"], ["445 Pearl", "#b6a1a1"], ["446 Dove", "#cfc8c5"], ["447 Oat", "#eff3eb"], ["448 Fossil", "#4c5547"], ["449 Thunder", "#868076"], ["450 Smokey", "#555358"], ["451 Magenta", "#ba1265"], ["452 Bubblegum", "#ba1268"], ["453 Mushroom", "#ba8c90"], ["454 Deep Violet", "#4d0046"], ["455 Flamingo", "#f593ab"], ["457 Lavender", "#bd6cd9"], ["458 Linen", "#cfb8b5"], ["459 Orchid", "#8c0e57"], ["460 Shell", "#efd7dd"], ["463 Blush", "#e0925a"], ["464 Honey", "#c27427"], ["466 Olive", "#94853b"], ["467 Brass", "#705c21"], ["468 Butterscoth", "#ebac2f"], ["469 Apricot", "#ffc34c"], ["470 Pineapple", "#e6d600"], ["471 Teddybear", "#3d2b2e"], ["472 Sage", "#3d3d2b"], ["473 Caramel", "#866752"], ["474 Mahogany", "#4d2000"], ["475 Stone", "#86716c"], ["476 Sand Brown", "#d9b46c"], ["477 Fawn", "#b68c7f"], ["478 Lilac", "#9687e1"], ["479 Indigo", "#380e49"], ["480 Shadow", "#72728e"], ["481 Raincloud Grey", "#4c4755"], ["482 Bramble", "#3d323b"], ["483 Aubergine", "#221d25"], ["White No Clear", "#fefefe"]], "promoscrape": [["A01 Lemon Yellow", "#f1e968"], ["A02 Yellow", "#ffff00"], ["A03 Gold", "#e4bf00"], ["A04 Desert Gold", "#c88922"], ["A05 Dark Gold", "#c27d05"], ["A06 Bronze", "#7c6316"], ["A07 Orange", "#f27d00"], ["A08 Bright Orange", "#ed6e00"], ["A09 Clay", "#b34307"], ["A10 Red", "#d90b38"], ["B01 Crimson Red", "#c9002d"], ["B02 Bright Red", "#b80707"], ["B03 Wine Red", "#7d212b"], ["B04 Burgundy", "#80293d"], ["B05 Peach", "#f0c49e"], ["B06 Pale Pink", "#f1bdd8"], ["B07 Hot Pink", "#ea579f"], ["B08 Fuschia", "#ad0078"], ["B09 Parmaviolet", "#8783d3"], ["B10 Purple", "#59178a"], ["C01 Plum", "#4d2942"], ["C02 Tropical Blue", "#7fc0e7"], ["C03 Sky Blue", "#64c9ed"], ["C04 Baby Blue", "#8bafe9"], ["C05 Mid Blue", "#266fcb"], ["C06 Royal Blue", "#3c5a87"], ["C07 Bright Blue", "#003896"], ["C08 True Blue", "#03326b"], ["C09 Navy", "#00214d"], ["C10 Aquamarine", "#5cc9ba"], ["D01 Sea Green", "#5cc9ba"], ["D02 Dark Green", "#00665c"], ["D03 Turquoise", "#006973"], ["D04 Airforce Blue", "#2b5763"], ["D05 Lime Green", "#ded531"], ["D06 Apple Green", "#b2d567"], ["D07 Bright Green", "#55b755"], ["D08 Green", "#006b3f"], ["D09 Forest Green", "#355e42"], ["D10 Moss Green", "#3d4713"], ["E01 Champagne", "#f7eed0"], ["E02 Sandalwood", "#c2a787"], ["E03 Suede", "#9e8a6d"], ["E04 Chocolate", "#82613b"], ["E05 Dark Brown", "#421e03"], ["E06 Pebble Grey", "#f0ebef"], ["E07 Light Grey", "#828585"], ["E08 Silver", "#7a7a78"], ["E09 Dark Grey", "#403b33"], ["E10 Black", "#1f1a17"]]};
const STYLES = {
  classic:      {label:"Classic Impression", palette:"classic", tex:"impression", print:true},
  colorstar:    {label:"ColorStar Logo", palette:"colorstar", tex:"pile"},
  colorstar_hd: {label:"ColorStar HD", palette:"colorstar_hd", tex:"pileHD"},
  promoscrape:  {label:"Promoscrape Impressions Drainage Holes", palette:"promoscrape", tex:"scrape"}
};
const PRESETS = [[60,40],[85,60],[115,85],[150,85],[175,115],[200,115],[240,115],[200,150],[250,150],[200,175],[300,200]];

/* ---------- colour science ---------- */
const LIN = new Float32Array(256);
for (let i=0;i<256;i++){ const c=i/255; LIN[i]= c<=0.04045? c/12.92 : Math.pow((c+0.055)/1.055,2.4); }
function rgbToLab(r,g,b){
  const R=LIN[r],G=LIN[g],B=LIN[b];
  const x=(R*0.4124564+G*0.3575761+B*0.1804375)/0.95047, y=R*0.2126729+G*0.7151522+B*0.0721750, z=(R*0.0193339+G*0.1191920+B*0.9503041)/1.08883;
  const f=t=>t>0.008856?Math.cbrt(t):(7.787*t+16/116); const fx=f(x),fy=f(y),fz=f(z);
  return [116*fy-16,500*(fx-fy),200*(fy-fz)];
}
function de2000(a,b){
  const [L1,a1,b1]=a,[L2,a2,b2]=b, rad=Math.PI/180;
  const C1=Math.hypot(a1,b1),C2=Math.hypot(a2,b2),Cb=(C1+C2)/2, G=0.5*(1-Math.sqrt(Math.pow(Cb,7)/(Math.pow(Cb,7)+Math.pow(25,7))));
  const a1p=(1+G)*a1,a2p=(1+G)*a2, C1p=Math.hypot(a1p,b1),C2p=Math.hypot(a2p,b2);
  const h=(x,y)=>{ if(x===0&&y===0) return 0; let v=Math.atan2(y,x)/rad; return v<0?v+360:v; };
  const h1p=h(a1p,b1),h2p=h(a2p,b2), dL=L2-L1, dC=C2p-C1p;
  let dh=0; if(C1p*C2p!==0){ dh=h2p-h1p; if(dh>180) dh-=360; else if(dh<-180) dh+=360; }
  const dH=2*Math.sqrt(C1p*C2p)*Math.sin(dh*rad/2), Lb=(L1+L2)/2, Cbp=(C1p+C2p)/2;
  let hb=h1p+h2p; if(C1p*C2p!==0){ if(Math.abs(h1p-h2p)>180) hb = (h1p+h2p<360)? (h1p+h2p+360)/2 : (h1p+h2p-360)/2; else hb=(h1p+h2p)/2; }
  const T=1-0.17*Math.cos((hb-30)*rad)+0.24*Math.cos(2*hb*rad)+0.32*Math.cos((3*hb+6)*rad)-0.20*Math.cos((4*hb-63)*rad);
  const dTh=30*Math.exp(-Math.pow((hb-275)/25,2)), Rc=2*Math.sqrt(Math.pow(Cbp,7)/(Math.pow(Cbp,7)+Math.pow(25,7)));
  const Sl=1+0.015*Math.pow(Lb-50,2)/Math.sqrt(20+Math.pow(Lb-50,2)), Sc=1+0.045*Cbp, Sh=1+0.015*Cbp*T, Rt=-Math.sin(2*dTh*rad)*Rc;
  return Math.sqrt(Math.pow(dL/Sl,2)+Math.pow(dC/Sc,2)+Math.pow(dH/Sh,2)+Rt*(dC/Sc)*(dH/Sh));
}
const hexToRgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const rgbToHex=(r,g,b)=>"#"+[r,g,b].map(v=>Math.round(v).toString(16).padStart(2,"0")).join("");
const YARNS={};
for (const k in PALETTES){ YARNS[k]=PALETTES[k].map(([label,hex])=>{ const rgb=hexToRgb(hex); const sp=label.indexOf(" "); return {label,hex,rgb,lab:rgbToLab(...rgb),code:sp<0?label:label.slice(0,sp),name:sp<0?"":label.slice(sp+1),manual:!/^[A-Z]{0,2}\d{2,3}/.test(label) || /\(b\)|\bold\b/i.test(label)}; }); } // legacy "(b) ... old" swatches: pick by hand only
// Swatches without a yarn code (e.g. "White No Clear") are special-purpose: selectable, never auto-picked.
function nearestYarn(pal,lab){ let best=null,bd=1e9; const all=[]; for(const y of YARNS[pal]){ if(y.manual) continue; const d=de2000(lab,y.lab); all.push([d,y]); if(d<bd){bd=d;best=y;} }
  // near-ties: the yarn with the same strength of colour (a saturated yellow is 109 Gold, not the paler 469 Apricot: G logo 5169704)
  if(window.CHROMA_TIE!==false){ const C=Math.hypot(lab[1],lab[2]); if(C>=30){ let bc=Math.abs(C-chromaOf(best.lab)); const hu=l=>Math.atan2(l[2],l[1]), H=hu(lab); for(const [d,y] of all){ if(d>bd+1.0) continue; let dh=Math.abs(hu(y.lab)-H); if(dh>Math.PI) dh=2*Math.PI-dh; if(dh>0.26) continue; /* same hue only (maroon stays brick red, not brown: Cara 5175841) */ const dc=Math.abs(C-chromaOf(y.lab)); if(dc+8<bc){ bc=dc; best=y; } } } }
  return {yarn:best,de:de2000(lab,best.lab)}; }
const yarnBy=(pal,label)=>YARNS[pal].find(y=>y.label===label);
/* Two clearly different logo colours (navy and royal blue triangles) must not share a yarn, or the shapes melt into one blob:
   the colour farther from the shared yarn moves to its nearest yarn not used yet. */
function separateYarns(){ const p=pal(); const used=new Set(S.clusters.map(c=>c.yarn)); if(S.bg) used.add(S.bg); if(S.bgOrder) used.add(S.bgOrder);
  const mats=[...used].filter(l=>l===S.bg||l===S.bgOrder).map(l=>yarnBy(p,l)).filter(Boolean);
  const all=S.clusters.filter(c=>!c.bg&&!c.grad), tot=all.reduce((a,c)=>a+c.count,0)||1;
  const logo=all.filter(c=>c.count>=0.04*tot).sort((a,b)=>b.count-a.count);
  for(let i=0;i<logo.length;i++) for(let j=0;j<i;j++){ const a=logo[j], b=logo[i]; if(a.yarn!==b.yarn || de2000(a.lab,b.lab)<10) continue;
    const mv= b.de>=a.de? b : a; let best=null,bd=1e9; for(const y of YARNS[p]){ if(y.manual||used.has(y.label)||mats.some(m=>de2000(m.lab,y.lab)<12)) continue; const d=de2000(mv.lab,y.lab); if(d<bd){bd=d;best=y;} }
    if(best && bd<12){ mv.yarn=best.label; mv.de=bd; used.add(best.label); } } }

/* ---------- state ---------- */
const S = {
  id:"5069241", style:"colorstar", w:200, h:115, corner:"square", bg:null, bgLocked:false, logoYarn:"auto", logoSet:[], orderNotes:[], keepAll:false, photo:false, border:"none", borderW:5,
  k:"auto", smooth:2, minDetail:3, roundMM:2, build:"stacked", scale:0.95, dx:0, dy:0, view:"mockup",
  srcName:"", srcCanvas:null, isSample:false,
  work:null, clusters:[], idx:null, bbox:null, layers:[], traceJob:0, tracing:false
};
const $=id=>document.getElementById(id);
const pal=()=>STYLES[S.style].palette;

/* ---------- UI setup ---------- */
function fillSelect(sel, items, val){ sel.innerHTML=""; for(const [v,t] of items){ const o=document.createElement("option"); o.value=v; o.textContent=t; sel.appendChild(o);} if(val!=null) sel.value=val; }
fillSelect($("style"), Object.entries(STYLES).map(([k,s])=>[k,s.label]), S.style);
fillSelect($("preset"), [["","Custom"],...PRESETS.map(([w,h])=>[w+"x"+h, w+" × "+h+" cm"])], "200x115");
fillSelect($("kSel"), [["auto","Auto"],...[2,3,4,5,6,7,8].map(n=>[String(n),n+" colours"])], "auto");
function fillYarnSelects(){
  const p=pal();
  if(!S.bg || !yarnBy(p,S.bg)) S.bg = nearestYarn(p, S.bg? rgbToLab(...hexToRgb(lastHex.bg||"#c2c2c2")) : rgbToLab(194,194,194)).yarn.label;
  if(S.border!=="none" && !yarnBy(p,S.border)) S.border = nearestYarn(p, rgbToLab(...hexToRgb(lastHex.border||"#222222"))).yarn.label;
  fillSelect($("bgYarn"), YARNS[p].map(y=>[y.label,y.label]), S.bg);
  fillSelect($("borderYarn"), [["none","No border"],...YARNS[p].map(y=>[y.label,y.label])], S.border);
  S.logoSet=S.logoSet.filter(l=>yarnBy(p,l));
  if(S.logoYarn==="set" && S.logoSet.length<2) S.logoYarn = S.logoSet[0]||"auto";
  if(S.logoYarn!=="auto" && S.logoYarn!=="set" && !yarnBy(p,S.logoYarn)) S.logoYarn = nearestYarn(p, rgbToLab(...hexToRgb(lastHex.logo||"#000000"))).yarn.label;
  fillSelect($("logoYarn"), [["auto","From the logo (multi-colour)"],...(S.logoSet.length>1?[["set","Order colours: "+S.logoSet.map(l=>l.split(" ")[0]).join(", ")]]:[]),...YARNS[p].map(y=>[y.label,y.label])], S.logoYarn);
  syncChips();
}
const lastHex={bg:null,border:null,logo:null};
function syncChips(){
  const p=pal(); const bg=yarnBy(p,S.bg); $("bgChip").style.background=bg?bg.hex:"transparent"; lastHex.bg=bg&&bg.hex;
  const bd=S.border==="none"?null:yarnBy(p,S.border); $("borderChip").style.background=bd?bd.hex:"transparent"; if(bd) lastHex.border=bd.hex;
  $("borderWWrap").hidden = !bd;
  const lg=(S.logoYarn==="auto"||S.logoYarn==="set")?null:yarnBy(p,S.logoYarn); $("logoChip").style.background=lg?lg.hex:"conic-gradient(#c33,#e93,#3a6,#36c,#c33)"; if(lg) lastHex.logo=lg.hex;
}
function applyLogoYarn(){ const p=pal(); applyLogoYarn0(); if(S.colourMap&&S.colourMap.length&&S.clusters.length){
    for(const c of S.clusters){ if(c.bg) continue; const f=colourFamily(c.hex), m=S.colourMap.find(x=>x[0]===f); if(!m) continue;
      const y= m[1].startsWith("#Y:")? yarnBy(p,m[1].slice(3)) : m[1]==="white"? extremeYarn(p,false) : m[1]==="black"? extremeYarn(p,true) : nearestYarn(p,rgbToLab(...hexToRgb(COLOUR_HEX[m[1]]))).yarn; c.yarn=y.label; c.de=de2000(c.lab,y.lab); c.mapped=true; } } }
function logoTouch(c){ // share of a colour's edge that touches other logo colours (not the page)
  if(!S.idx||!S.work) return 0; const k=S.clusters.indexOf(c), {w,h}=S.work, idx=S.idx; let lg=0, pg=0;
  for(let y=1;y<h-1;y++) for(let x=1;x<w-1;x++){ const i=y*w+x; if(idx[i]!==k) continue; for(const j of [i-1,i+1,i-w,i+w]){ const v=idx[j]; if(v===k) continue; if(v===255||(S.clusters[v]&&S.clusters[v].bg)) pg++; else lg++; } }
  return lg+pg? lg/(lg+pg) : 0; }
function touchYarns(c){ // yarns of the logo colours making up at least a tenth of this colour's edge
  const out=new Set(); if(!S.idx||!S.work) return out; const k=S.clusters.indexOf(c), {w,h}=S.work, idx=S.idx, n=new Map(); let t=0;
  for(let y=1;y<h-1;y++) for(let x=1;x<w-1;x++){ const i=y*w+x; if(idx[i]!==k) continue; for(const j of [i-1,i+1,i-w,i+w]){ const v=idx[j]; if(v===k||v===255) continue; t++; const cl=S.clusters[v]; if(cl&&!cl.bg) n.set(v,(n.get(v)||0)+1); } }
  for(const [v,m] of n) if(m>=0.1*t) out.add(S.clusters[v].yarn); return out; }
function applyLogoYarn0(){ const p=pal();
  if(S.logoYarn==="auto" && S.logoWord && S.clusters.length){ // the instructions name a plain colour: that colour of the artwork (its backdrop too), else the nearest yarn
    const fam=w=>w==="gold"?["gold","yellow"]:w==="blue"?["blue"]:[w];
    const c=[...S.clusters].filter(c=>fam(S.logoWord).includes(colourFamily(c.hex))).sort((a,b)=>b.count-a.count)[0];
    const y= c? nearestYarn(p,c.lab).yarn : nearestYarn(p,rgbToLab(...hexToRgb(COLOUR_HEX[S.logoWord]))).yarn;
    for(const k of S.clusters) if(!k.bg){ k.yarn=y.label; k.de=de2000(k.lab,y.lab); } return; }
  if(S.logoYarn==="set"){ const ys=S.logoSet.map(l=>yarnBy(p,l)).filter(Boolean); if(!ys.length) return;
    // several order colours: each logo colour goes to the closest of the colours the order asks for
    // a page-coloured pocket kept inside an emblem (the white inside a red hexagon outline) stays the mat colour when the mat is that colour
    const mat=yarnBy(p,S.bg), page=S.clusters.find(c=>c.bg&&!c.panel);
    for(const c of S.clusters) if(!c.bg){ c.hole=false; let b=ys[0],bd=1e9; const neu=chromaOf(c.lab)<12 || (c.lab[0]>88 && chromaOf(c.lab)<22) /* cream and off-white count as white (Axome 5189753: cream A went to C45 Sandalwood, the designer used C01 White) */, same=ys.filter(y=>(chromaOf(y.lab)<12)===neu), pool=same.length?same:ys; // dark grey text goes to the order's white, not its orange (Koronidis 5166599)
      /* a vivid colour keeps its strength: lost colour strength counts against a yarn (SPAR 5194194: the bright yellow stripes went to the
         pale 394 Champagne, 22 vs 27 dE; the designer used the listed 127 Orange) */
      { const cc=chromaOf(c.lab); let bs=1e9; for(const y of pool){ const d=de2000(c.lab,y.lab), sc=d+(cc>=50? 0.15*Math.max(0,cc-chromaOf(y.lab)) : 0); if(sc<bs){ bs=sc; bd=d; b=y; } } }
      const dm=mat&&page&&S.bgSrc&&de2000(c.lab,page.lab)<10? de2000(c.lab,mat.lab) : 1e9; if(dm<10 && dm<bd){ c.yarn=mat.label; c.de=dm; c.hole=true; continue; }
      // shading in the mat's own colour, far from every colour the order asks for (the near-black navy shadows of
      // Amaranta 5169639 on a C29 Navy mat, which went C27 Mid Blue and turned the pink flower blue): it is the mat
      if(mat){ const d2=de2000(c.lab,mat.lab); if(d2<15 && d2<0.5*bd && logoTouch(c)>=0.5){ c.yarn=mat.label; c.de=d2; c.hole=true; continue; } } // shading clings to other colours; dark lettering of its own (Koronidis 5166599) touches the page
      /* a colour far from every colour the order lists keeps its own yarn: the list is short, not a recolour (Basra 5187331:
         order Yellow + Carmine Red, the blue shield halves and black outline all went red; the designer kept blue and black).
         Black or white outlines do so only when the order lists no black or white of its own. */
      { const ext=!same.length && chromaOf(c.lab)<12 && (c.lab[0]<20 || c.lab[0]>92); if(bd>(ext?25:40)){ const own=nearestYarn(p,c.lab); if(own.de<15 && (chromaOf(c.lab)>=10 || ext)){ c.yarn=own.yarn.label; c.de=own.de; continue; } /* dark muted colours too (SPAR 5194194: the navy castle, chroma 12, went red) */ } }
      c.yarn=b.label; c.de=bd; } return; }
  if(S.logoYarn==="auto" && S.textYarn){ const ty=yarnBy(p,S.textYarn); if(ty){ const ink=S.clusters.filter(c=>!c.bg), neu=ink.filter(c=>chromaOf(c.lab)<12);
      /* one-colour artwork that is all lettering (Paradiso 5185868: pale blue script on a photo, "écriture blanche") takes the colour too */
      for(const c of (neu.length? neu : ink.length===1? ink : [])){ c.yarn=ty.label; c.de=de2000(c.lab,ty.lab); }
      /* "make the letters' colour the mat, the letters white" (GT Solutions 5188066): lettering in the mat's own colour, taken
         out as mat, comes back in the text colour. Only on a transparent page or where it is not the page itself. */
      const mat=yarnBy(p,S.bg), trp=S.work && (S.trN||0)>=0.2*S.work.w*S.work.h, page=trp? null : S.clusters.find(c=>c.bg&&!c.panel);
      if(mat) for(const c of S.clusters) if(c!==page && !c.panel && de2000(c.lab,mat.lab)<(c.bg?12:15) && chromaOf(c.lab)>=12){ c.bg=false; c.yarn=ty.label; c.de=de2000(c.lab,ty.lab); } } }
  if(S.logoYarn==="auto"){ // near-black lettering is black yarn (designers use black, not charcoal or anthracite: Gransier, Dreelside)
    const blk=extremeYarn(p,true); if(blk && !S.textYarn) for(const c of S.clusters) if(!c.bg && c.lab[0]<16 && chromaOf(c.lab)<8){ c.yarn=blk.label; c.de=de2000(c.lab,blk.lab); }
    return; }
  const y=yarnBy(p,S.logoYarn); if(!y) return; const page=S.clusters.find(c=>c.bg&&!c.panel), mat=yarnBy(p,S.bg);
  /* a colour lying along the picture's edge, far from the main ink, is the floor or wall around a photographed mat (Caution
     5190874: a strip of blue floor in the corner became a yellow wedge). One logo colour is ordered: it goes. */
  if(S.idx && S.work){ const {w,h}=S.work, m=Math.round(0.03*Math.max(w,h)), ink=S.clusters.filter(c=>!c.bg).sort((a,b)=>b.count-a.count), main=ink[0];
    if(main) for(const c of ink){ if(c===main || de2000(c.lab,main.lab)<40) continue; const k=S.clusters.indexOf(c); let n=0,e=0;
      for(let yy=0;yy<h;yy+=2) for(let xx=0;xx<w;xx+=2){ if(S.idx[yy*w+xx]!==k) continue; n++; if(xx<m||yy<m||xx>=w-m||yy>=h-m) e++; }
      if(n && e>=0.5*n){ c.bg=true; c.yarn=S.bg; (S.swapped=S.swapped||[]).push(c.hex+" along the picture edge left out"); } } }
  // One order colour for an artwork whose details are drawn by colour against colour (Vossia 5185254: yellow highlights inside
  // grey letters, yellow lettering on a grey bar; "J10 Black" made one black blob, "missing details"). The designer kept the
  // artwork's colours. When more than a third of the ink edges are colour-to-colour, the artwork's colours are kept.
  /* Light and dark shades of one hue (RK Barber 5169832: gold letters with bronze bevels) are shading, not details: they don't count. */
  const sameHueShade=(p1,p2)=>{ const c1=Math.hypot(p1[1],p1[2]), c2=Math.hypot(p2[1],p2[2]); if(c1<12||c2<12) return false; let d=Math.abs(Math.atan2(p1[2],p1[1])-Math.atan2(p2[2],p2[1])); if(d>Math.PI) d=2*Math.PI-d; return d<0.5; };
  { const inks=S.clusters.filter(c=>!c.bg && de2000(c.lab,page?page.lab:[100,0,0])>=10); if(inks.length>=2 && S.idx && S.work){ const {w,h}=S.work, idx=S.idx; let cc=0, cp=0;
      for(let yy=1;yy<h-1;yy+=2) for(let x=1;x<w-1;x+=2){ const i=yy*w+x, v=idx[i], a=S.clusters[v]; if(v===255||!a||a.bg) continue; for(const j of [i+1,i+w]){ const u=idx[j]; if(u===v) continue; const b=S.clusters[u]; if(u===255||!b||b.bg) cp++; else if(de2000(a.lab,b.lab)>=15 && !sameHueShade(a.lab,b.lab)) cc++; } }
      if(cc+cp>0 && cc/(cc+cp)>0.33){ S.singleKept=S.logoYarn; for(const c of S.clusters) if(!c.bg){ const m=nearestYarn(p,c.lab); c.yarn=m.yarn.label; c.de=m.de; } return; } } }
  // one order colour for the logo: the paper-white details drawn inside the black artwork stay the mat colour, or the whole
  // figure turns into one solid shape (Athletic Legion Club 5175711, "logo in C02")
  for(const c of S.clusters) if(!c.bg){ if(page && mat && de2000(c.lab,page.lab)<10 && de2000(c.lab,y.lab)>=10){ c.yarn=mat.label; c.de=0; c.hole=true; continue; } c.yarn=y.label; c.de=de2000(c.lab,y.lab); } }

/* ---------- image intake ---------- */
const WORK_LONG=2000;
/* ---------- vector artwork: PDF / Illustrator (.ai with PDF compatibility) / SVG ---------- */
const PDFJS_BASE=window.MATSTUDIO_PDFJS||"https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/"; // the Chrome extension ships its own copy
let pdfjsReady=null;
function loadScript(src){ return new Promise((res,rej)=>{ const el=document.createElement("script"); el.src=src; el.onload=res; el.onerror=()=>rej(new Error("load")); document.head.appendChild(el); }); }
function getPdfjs(){
  if(!pdfjsReady) pdfjsReady=(async()=>{ await loadScript(PDFJS_BASE+"pdf.min.js"); await loadScript(PDFJS_BASE+"pdf.worker.min.js");
    window.pdfjsLib.GlobalWorkerOptions.workerSrc=PDFJS_BASE+"pdf.worker.min.js"; return window.pdfjsLib; })().catch(e=>{ pdfjsReady=null; throw {user:"The PDF reader could not be loaded. Check the internet connection and try again."}; });
  return pdfjsReady;
}
const RENDER_LONG=2600;
async function renderPdfPage(doc,pageNo){
  const page=await doc.getPage(pageNo);
  const tc=await page.getTextContent(); const txt=tc.items.map(i=>i.str).join(" ");
  if(/saved without PDF Content/i.test(txt)) throw {user:"This Illustrator file was saved without PDF compatibility, so only Illustrator can open it. Ask the customer for a PDF, or open it in Illustrator and save again with “Create PDF Compatible File” ticked."};
  const v1=page.getViewport({scale:1}); const sc=Math.min(12,RENDER_LONG/Math.max(v1.width,v1.height)); const vp=page.getViewport({scale:sc});
  const c=document.createElement("canvas"); c.width=Math.ceil(vp.width); c.height=Math.ceil(vp.height);
  // A page that carries a picture (a scan or a printed screenshot) is read on white paper, the way it looks in any viewer;
  // a vector logo keeps its transparent page so white lettering stays visible.
  let hasImage=false, vecOps=0; try{ const ops=await page.getOperatorList(), O=pdfjsLib.OPS; hasImage=ops.fnArray.some(f=>f===O.paintImageXObject||f===O.paintJpegXObject||f===O.paintInlineImageXObject||f===O.paintImageXObjectRepeat);
    vecOps=ops.fnArray.filter(f=>f===O.constructPath||f===O.showText||f===O.showSpacedText).length; }catch(e){}
  const bgFill=hasImage?"rgba(255,255,255,1)":"rgba(0,0,0,0)";
  await page.render({canvasContext:c.getContext("2d"),viewport:vp,background:bgFill}).promise;
  // A small logo on a big page (a photo of the logo placed on an A4 sheet, Café Antiguo 5165065) is mostly empty paper:
  // the logo's colours get lost among the page colours. Render just the part with content, at full resolution.
  try{ const g=c.getContext("2d"), d=g.getImageData(0,0,c.width,c.height).data; let x0=c.width,y0=c.height,x1=-1,y1=-1;
    for(let y=0;y<c.height;y+=2) for(let x=0;x<c.width;x+=2){ const i=(y*c.width+x)*4; const ink= hasImage? (d[i+3]>0 && (765-d[i]-d[i+1]-d[i+2])>24) : d[i+3]>24; if(ink){ if(x<x0)x0=x; if(x>x1)x1=x; if(y<y0)y0=y; if(y>y1)y1=y; } }
    if(x1>x0 && y1>y0 && (x1-x0)*(y1-y0) < 0.6*c.width*c.height){ const m=Math.round(0.02*Math.max(x1-x0,y1-y0)); x0=Math.max(0,x0-m); y0=Math.max(0,y0-m); x1=Math.min(c.width,x1+m); y1=Math.min(c.height,y1+m);
      const k=Math.min(12/sc, RENDER_LONG/Math.max(x1-x0,y1-y0)), sc2=sc*k, vp2=page.getViewport({scale:sc2, offsetX:-x0*k, offsetY:-y0*k});
      const c2=document.createElement("canvas"); c2.width=Math.ceil((x1-x0)*k); c2.height=Math.ceil((y1-y0)*k);
      await page.render({canvasContext:c2.getContext("2d"),viewport:vp2,background:bgFill}).promise; c2.imageOnly=hasImage&&vecOps<4; return c2; } }catch(e){}
  c.imageOnly=hasImage&&vecOps<4;
  return c;
}
async function renderSvg(blob){
  const txt=await blob.text(); const dom=new DOMParser().parseFromString(txt,"image/svg+xml"); const svg=dom.documentElement;
  if(!svg || svg.nodeName.toLowerCase()!=="svg") throw {user:"This SVG file could not be read."};
  const vb=(svg.getAttribute("viewBox")||"").trim().split(/[\s,]+/).map(Number);
  let w=parseFloat(svg.getAttribute("width"))||0, h=parseFloat(svg.getAttribute("height"))||0;
  if(vb.length===4 && vb[2]>0 && vb[3]>0){ w=vb[2]; h=vb[3]; } else { w=w||1000; h=h||1000; svg.setAttribute("viewBox","0 0 "+w+" "+h); }
  const sc=RENDER_LONG/Math.max(w,h); svg.setAttribute("width",String(w*sc)); svg.setAttribute("height",String(h*sc));
  const url=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)],{type:"image/svg+xml"}));
  const img=await new Promise((res,rej)=>{ const i=new Image(); i.onload=()=>res(i); i.onerror=()=>rej({user:"This SVG file could not be drawn."}); i.src=url; });
  const c=document.createElement("canvas"); c.width=Math.round(w*sc); c.height=Math.round(h*sc); c.getContext("2d").drawImage(img,0,0,c.width,c.height); return c;
}
function showSource(canvas,name,info){
  S.isSample=false; S.fullSrc=canvas; S.cropSrc=null; S.plain=false;
  const t=document.createElement("canvas"), k=144/Math.max(canvas.width,canvas.height); t.width=Math.max(1,Math.round(canvas.width*k)); t.height=Math.max(1,Math.round(canvas.height*k));
  t.getContext("2d").drawImage(canvas,0,0,t.width,t.height); $("thumb").src=t.toDataURL();
  $("srcTools").hidden=false; closeCrop(); ingest(canvas,name,info);
}
async function loadFromBlob(blob,name){
  name=name||"pasted image"; const ext=(name.split(".").pop()||"").toLowerCase();
  try{
    if(blob.type==="application/pdf"||ext==="pdf"||ext==="ai"){
      busy("Opening "+ext.toUpperCase()+"…"); const lib=await getPdfjs();
      const doc=await lib.getDocument({data:new Uint8Array(await blob.arrayBuffer()),isEvalSupported:false}).promise;
      S.pdfDoc={doc,name};
      const pw=$("pageWrap"); pw.hidden=doc.numPages<2; fillSelect($("pdfPage"),Array.from({length:doc.numPages},(_,i)=>[String(i+1),"Page "+(i+1)+" of "+doc.numPages]),"1");
      const c=await renderPdfPage(doc,1); busy(null);
      showSource(c,name,(ext==="ai"?"Illustrator":"PDF")+" · vector, rendered sharp"+(doc.numPages>1?" · "+doc.numPages+" pages":""));
      return;
    }
    S.pdfDoc=null; $("pageWrap").hidden=true;
    if(blob.type==="image/svg+xml"||ext==="svg"){ busy("Opening SVG…"); const c=await renderSvg(blob); busy(null); showSource(c,name,"SVG · vector, rendered sharp"); return; }
    if(["ppt","pptx","doc","docx","eps","cdr","psd","tif","tiff","heic","xls","xlsx"].includes(ext)) throw {user:"."+ext+" files can't be read here. Export the logo as PDF, SVG or PNG first."};
    const url=URL.createObjectURL(blob);
    const img=await new Promise((res,rej)=>{ const i=new Image(); i.onload=()=>res(i); i.onerror=()=>rej({user:"That file could not be read as an image. Try PNG, JPG, PDF or SVG."}); i.src=url; });
    const c=document.createElement("canvas"); c.width=img.naturalWidth; c.height=img.naturalHeight; c.getContext("2d").drawImage(img,0,0);
    showSource(c,name,img.naturalWidth+" × "+img.naturalHeight+" px");
  }catch(e){ busy(null); toast(e&&e.user?e.user:"That file could not be opened ("+(e&&e.message||"unknown error")+")."); }
}
$("pdfPage").addEventListener("change",async e=>{ if(!S.pdfDoc) return; try{ busy("Rendering page…"); const c=await renderPdfPage(S.pdfDoc.doc,+e.target.value); busy(null); showSource(c,S.pdfDoc.name+" · page "+e.target.value,"PDF page "+e.target.value); }catch(err){ busy(null); toast(err.user||"That page could not be rendered."); } });

/* crop a region of the artwork (spec sheets, proofs with notes) */
const crop={sel:null,drag:null,scale:1};
function openCrop(){ if(!S.fullSrc) return; const box=$("cropBox"), cv=$("cropCv"); box.hidden=false;
  const W=Math.min(600,box.clientWidth||300), k=W/S.fullSrc.width; crop.scale=k; cv.width=Math.round(S.fullSrc.width*k); cv.height=Math.round(S.fullSrc.height*k); crop.sel=null; $("bCropUse").disabled=true; drawCrop(); }
function closeCrop(){ $("cropBox").hidden=true; crop.sel=null; }
function drawCrop(){ const cv=$("cropCv"), x=cv.getContext("2d"); x.clearRect(0,0,cv.width,cv.height); x.drawImage(S.fullSrc,0,0,cv.width,cv.height);
  if(crop.sel){ const r=crop.sel; x.fillStyle="rgba(0,0,0,.45)"; x.fillRect(0,0,cv.width,cv.height); x.save(); x.beginPath(); x.rect(r.x,r.y,r.w,r.h); x.clip(); x.clearRect(r.x,r.y,r.w,r.h); x.drawImage(S.fullSrc,0,0,cv.width,cv.height); x.restore();
    x.strokeStyle=cssVar("--accent")||"#17646C"; x.lineWidth=2; x.setLineDash([6,4]); x.strokeRect(r.x+1,r.y+1,r.w-2,r.h-2); x.setLineDash([]); } }
const cropPt=e=>{ const cv=$("cropCv"), b=cv.getBoundingClientRect(); return {x:(e.clientX-b.left)*cv.width/b.width, y:(e.clientY-b.top)*cv.height/b.height}; };
$("cropCv").addEventListener("pointerdown",e=>{ e.preventDefault(); $("cropCv").setPointerCapture(e.pointerId); crop.drag=cropPt(e); crop.sel=null; });
$("cropCv").addEventListener("pointermove",e=>{ if(!crop.drag) return; const p=cropPt(e), a=crop.drag; crop.sel={x:Math.min(a.x,p.x),y:Math.min(a.y,p.y),w:Math.abs(p.x-a.x),h:Math.abs(p.y-a.y)}; drawCrop(); });
$("cropCv").addEventListener("pointerup",()=>{ crop.drag=null; $("bCropUse").disabled=!(crop.sel&&crop.sel.w>6&&crop.sel.h>6); });
$("bCrop").onclick=openCrop; $("bCropCancel").onclick=closeCrop;
$("bCropAll").onclick=()=>{ closeCrop(); S.cropSrc=null; ingest(S.fullSrc,S.srcName.replace(/ \(selection\)$/,""),"whole artwork"); };
$("bCropUse").onclick=()=>{ const r=crop.sel, k=crop.scale; if(!r) return; const c=document.createElement("canvas");
  c.width=Math.max(1,Math.round(r.w/k)); c.height=Math.max(1,Math.round(r.h/k)); c.getContext("2d").drawImage(S.fullSrc,Math.round(r.x/k),Math.round(r.y/k),c.width,c.height,0,0,c.width,c.height);
  const full=S.fullSrc; closeCrop(); S.cropSrc=c; ingest(c,S.srcName.replace(/ \(selection\)$/,"")+" (selection)",c.width+" × "+c.height+" px selected"); S.fullSrc=full; };
/* A phone screenshot of a logo: plain bars of one colour above and below (or beside) a band holding the logo
   (André 5168204: black bars, white band). The bars are not the page: crop to the band. */
function letterbox(img){ const w0=img.naturalWidth||img.width, h0=img.naturalHeight||img.height; if(!w0||!h0) return null;
  const k=Math.min(1,400/Math.max(w0,h0)), w=Math.max(1,Math.round(w0*k)), h=Math.max(1,Math.round(h0*k)), c=document.createElement("canvas"); c.width=w; c.height=h;
  const x=c.getContext("2d",{willReadFrequently:true}); x.drawImage(img,0,0,w,h); const d=x.getImageData(0,0,w,h).data;
  const px=(i)=>[d[i*4],d[i*4+1],d[i*4+2],d[i*4+3]], near=(a,b,t)=>Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])+Math.abs(a[2]-b[2])<=t;
  const line=(n,len,at)=>{ const c0=px(at(n,0)); if(c0[3]<200) return null; for(let j=1;j<len;j++){ const q=px(at(n,j)); if(q[3]<200||!near(q,c0,36)) return null; } return c0; };
  const bands=(n,len,at)=>{ const a=line(0,len,at), b=line(n-1,len,at); if(!a||!b||!near(a,b,36)) return null; let t=0; while(t<n&&line(t,len,at)&&near(line(t,len,at),a,36)) t++; let u=n-1; while(u>t&&line(u,len,at)&&near(line(u,len,at),a,36)) u--;
    if(t<0.08*n || n-1-u<0.08*n || u-t<0.1*n) return null; let other=0; for(let r=t;r<=u;r++) for(let j=0;j<len;j+=3){ if(!near(px(at(r,j)),a,60)) other++; } if(other<0.25*(u-t+1)*len/3) return null; let same=0; for(let r=t;r<=u;r++){ if(near(px(at(r,0)),a,60)) same++; if(near(px(at(r,len-1)),a,60)) same++; } if(same>0.5*2*(u-t+1)) return null; /* the band has its own page colour (white band between black bars), else the bars are just margin */ return [t,u]; };
  const H=bands(h,w,(r,j)=>r*w+j), V=bands(w,h,(cl,j)=>j*w+cl); if(!H&&!V) return null;
  const y0=H?(H[0]+1)/k:0, y1=H?H[1]/k:h0, x0=V?(V[0]+1)/k:0, x1=V?V[1]/k:w0; /* one step inside: no sliver of the bar is left */ return {x:Math.round(x0),y:Math.round(y0),w:Math.round(x1-x0),h:Math.round(y1-y0)}; }
/* An emblem beside a word, asked for above it and bigger: split at the widest empty column gap, put the narrower part
   (the emblem) on top at half the word's width, the word below. */
function stackEmblem(img){ const w=img.naturalWidth||img.width, h=img.naturalHeight||img.height; if(!w||!h) return null;
  const c=document.createElement("canvas"); c.width=w; c.height=h; const x=c.getContext("2d",{willReadFrequently:true}); x.drawImage(img,0,0); const d=x.getImageData(0,0,w,h).data;
  const bg=[d[0],d[1],d[2],d[3]], ink=i=> bg[3]<128? d[i*4+3]>=128 : (d[i*4+3]>=128 && Math.abs(d[i*4]-bg[0])+Math.abs(d[i*4+1]-bg[1])+Math.abs(d[i*4+2]-bg[2])>90);
  const col=new Uint8Array(w), row=new Uint8Array(h); for(let y=0;y<h;y++) for(let xx=0;xx<w;xx++) if(ink(y*w+xx)){ col[xx]=1; row[y]=1; }
  let x0=col.indexOf(1), x1=col.lastIndexOf(1); if(x0<0) return null; let best=0,g0=-1,run=0;
  for(let xx=x0;xx<=x1;xx++){ if(!col[xx]){ run++; if(run>best){ best=run; g0=xx-run+1; } } else run=0; }
  if(best<0.02*(x1-x0)) return null; const L=[x0,g0-1], R=[g0+best,x1];
  const box=([a,b])=>{ let y0=h,y1=-1; for(let y=0;y<h;y++) for(let xx=a;xx<=b;xx++) if(ink(y*w+xx)){ if(y<y0)y0=y; if(y>y1)y1=y; break; } for(let y=h-1;y>y1;y--) for(let xx=a;xx<=b;xx++) if(ink(y*w+xx)){ y1=y; break; } return {x:a,y:y0,w:b-a+1,h:y1-y0+1}; };
  let A=box(L), B=box(R); if(A.w>B.w) [A,B]=[B,A]; if(A.w*1.5>B.w) return null; // the emblem is the narrower part
  const k=(0.5*B.w)/Math.max(A.w,A.h), ew=Math.round(A.w*k), eh=Math.round(A.h*k), gap=Math.round(0.25*eh), pad=Math.round(0.08*B.w);
  const o=document.createElement("canvas"); o.width=B.w+2*pad; o.height=eh+gap+B.h+2*pad; const ox=o.getContext("2d");
  if(bg[3]>=128){ ox.fillStyle=`rgb(${bg[0]},${bg[1]},${bg[2]})`; ox.fillRect(0,0,o.width,o.height); }
  ox.imageSmoothingQuality="high"; ox.drawImage(c,A.x,A.y,A.w,A.h,Math.round((o.width-ew)/2),pad,ew,eh); ox.drawImage(c,B.x,B.y,B.w,B.h,pad,pad+eh+gap,B.w,B.h); return o; }
/* An approval sheet or colour chart with a picture of the mat in it (Sodarca 5188002: the mat drawn on a colour chart page;
   Empress 5188116: an "artwork approval" sheet). "Only the design in the centre is required": find a solid rectangle with the
   order's mat proportions, well inside the page, and use only what is inside it. */
function matMock(img){ const w0=img.naturalWidth||img.width, h0=img.naturalHeight||img.height; if(!w0||!h0||!S.w||!S.h) return null;
  const sc=Math.min(1,320/Math.max(w0,h0)), w=Math.max(1,Math.round(w0*sc)), h=Math.max(1,Math.round(h0*sc)), c=document.createElement("canvas"); c.width=w; c.height=h;
  const g=c.getContext("2d",{willReadFrequently:true}); g.drawImage(img,0,0,w,h); const d=g.getImageData(0,0,w,h).data, N=w*h, ar=S.w/S.h;
  const my=S.bgOrder && yarnBy(pal(),S.bgOrder), matLab=my? my.lab : null;
  const hist=new Map(); for(let i=0;i<N;i++){ if(d[i*4+3]<128) continue; const k=(d[i*4]>>4)<<8|(d[i*4+1]>>4)<<4|(d[i*4+2]>>4); hist.set(k,(hist.get(k)||0)+1); }
  let best=null; const tops=[...hist.entries()].sort((a,b)=>b[1]-a[1]).slice(0,10);
  const pk=tops[0][0], PR=((pk>>8)&15)*16+8, PG=((pk>>4)&15)*16+8, PB=(pk&15)*16+8; /* the sheet's paper: its most common colour */
  for(const [k] of tops){ const R=((k>>8)&15)*16+8, G=((k>>4)&15)*16+8, B=(k&15)*16+8; if(R>215&&G>215&&B>215) continue; /* the sheet's paper */
    const m=new Uint8Array(N); for(let i=0;i<N;i++) if(d[i*4+3]>=128 && Math.abs(d[i*4]-R)<=28 && Math.abs(d[i*4+1]-G)<=28 && Math.abs(d[i*4+2]-B)<=28) m[i]=1;
    const lab=new Int32Array(N); let n=0;
    for(let i0=0;i0<N;i0++){ if(!m[i0]||lab[i0]) continue; n++; const st=[i0]; lab[i0]=n; let cnt=0,x0=w,y0=h,x1=-1,y1=-1;
      while(st.length){ const i=st.pop(), x=i%w, y=(i-x)/w; cnt++; if(x<x0)x0=x; if(x>x1)x1=x; if(y<y0)y0=y; if(y>y1)y1=y;
        for(const j of [x>0?i-1:-1, x<w-1?i+1:-1, y>0?i-w:-1, y<h-1?i+w:-1]) if(j>=0 && m[j] && !lab[j]){ lab[j]=n; st.push(j); } }
      const bw=x1-x0+1, bh=y1-y0+1, A=bw*bh; const touchE=(x0<2)+(y0<2)+(x1>w-3)+(y1>h-3), mlab0=matLab && de2000(rgbToLab(R,G,B),matLab)<15;
      /* an approval sheet with the design in a band of the mat colour across its top (Jazzy 5191522: black band, sheet details below) may touch the edges */
      /* a photo of the whole mat (Het Strijkpaleis 5192163: the pink mat inside its black rubber edge fills the screenshot) is more than 70% mat colour */
      let wholeMat= mlab0 && !touchE && Math.abs(Math.log((bw/bh)/ar))<=Math.log(1.12) && x0<=0.08*w && y0<=0.08*h && w-1-x1<=0.08*w && h-1-y1<=0.08*h;
      if(wholeMat){ /* the rim round it is the rubber edge: one even colour, not the mat's, on all four sides (Sauna X 5188114: a black box inside the logo is not a mat photo) */
        const rh=new Map(); let rn=0; for(let y=0;y<h;y++) for(let x=0;x<w;x++){ if(x>=x0&&x<=x1&&y>=y0&&y<=y1) continue; const i=(y*w+x)*4; if(d[i+3]<128) continue; rn++; const k=(d[i]>>5)<<6|(d[i+1]>>5)<<3|(d[i+2]>>5); rh.set(k,(rh.get(k)||0)+1); }
        const top=[...rh.entries()].sort((a,b)=>b[1]-a[1])[0]; if(!rn || !top) wholeMat=false;
        else { const k=top[0], TR=((k>>6)&7)*32+16, TG=((k>>3)&7)*32+16, TB=(k&7)*32+16; let near=0;
          for(let y=0;y<h;y++) for(let x=0;x<w;x++){ if(x>=x0&&x<=x1&&y>=y0&&y<=y1) continue; const i=(y*w+x)*4; if(d[i+3]>=128 && Math.abs(d[i]-TR)+Math.abs(d[i+1]-TG)+Math.abs(d[i+2]-TB)<=70) near++; }
          if(near<0.8*rn) wholeMat=false; } }
      if(cnt<0.03*N || (A>0.7*N && !wholeMat) || A>0.97*N || (touchE && !(mlab0 && touchE<=3 && y1<h-3)) || cnt<0.3*A) continue; /* the mat colour may be under half the picture when the design is large (Kyriad's K) */
      /* the order's mat colour itself is enough, whatever the shape (Duplex 5189727: a screenshot of a phone screenshot, the logo
         on the black phone screen, mat 108 Black; "design missing") */
      const inMat= matLab && de2000(rgbToLab(R,G,B),matLab)<15; if(cnt<0.5*A && !(Math.abs(Math.log((bw/bh)/ar))<=Math.log(1.18))) continue;
      if(Math.abs(Math.log((bw/bh)/ar))>Math.log(1.18) && !inMat) continue;
      let per=0,pin=0; for(let x=x0;x<=x1;x++){ per+=2; pin+=(lab[y0*w+x]===n)+(lab[y1*w+x]===n); } for(let y=y0;y<=y1;y++){ per+=2; pin+=(lab[y*w+x0]===n)+(lab[y*w+x1]===n); }
      /* a design that runs to the edge of the mat picture (Kyriad 5188842: the light-blue K touches its left and bottom edges)
         breaks the rectangle's own colour along the edge; the edge is still all off the sheet's paper colour */
      if(pin<0.85*per && !(wholeMat && pin>=0.5*per)){ let off=0; for(let x=x0;x<=x1;x++) for(const y of [y0,y1]){ const i=(y*w+x)*4; if(Math.abs(d[i]-PR)+Math.abs(d[i+1]-PG)+Math.abs(d[i+2]-PB)>60) off++; }
        for(let y=y0;y<=y1;y++) for(const x of [x0,x1]){ const i=(y*w+x)*4; if(Math.abs(d[i]-PR)+Math.abs(d[i+1]-PG)+Math.abs(d[i+2]-PB)>60) off++; }
        if(pin<0.5*per || off<0.95*per) continue; }
      /* a sheet has other things on it (colour chart, text, title bar); a logo in a plain box on white has nothing outside */
      let out=0; for(let y=0;y<h;y++) for(let x=0;x<w;x++){ if(x>=x0&&x<=x1&&y>=y0&&y<=y1) continue; const i=(y*w+x)*4; if(d[i+3]<128) continue; if(d[i]<200||d[i+1]<200||d[i+2]<200) out++; }
      if(out<(inMat?0.002:0.03)*N) continue;
      /* matched on colour alone, the rectangle must hold nearly all of the artwork (a screenshot: only small UI text outside);
         a dark bar inside a logo on a dark-mat order is not a screen (Le Comptoir, Vossia, GT Solutions) */
      const aspOk=Math.abs(Math.log((bw/bh)/ar))<=Math.log(1.18);
      if(!aspOk && (touchE || (inMat && y0<0.25*h && bw>=0.6*w))){ /* the band case: below it the sheet is mostly paper (details, thumbnails, signature); also a box in the mat's colour at the top of an approval sheet (A+C 5194135) */
        let pp=0,pn=0; for(let y=y1+1;y<h;y++) for(let x=0;x<w;x++){ const i=(y*w+x)*4; pn++; if(d[i]>215&&d[i+1]>215&&d[i+2]>215) pp++; } /* white paper (the band itself is the commonest colour) */
        if(!pn || pp<0.6*pn || bh<0.3*h) continue; }
      else if(!aspOk){ let inside=0; for(let y=y0;y<=y1;y++) for(let x=x0;x<=x1;x++){ const i=(y*w+x)*4; if(lab[y*w+x]===n || d[i+3]<128) continue; inside++; } let out2=0; for(let y=0;y<h;y++) for(let x=0;x<w;x++){ if(x>=x0&&x<=x1&&y>=y0&&y<=y1) continue; const i=(y*w+x)*4; if(d[i+3]<128 || m[y*w+x]) continue; if(d[i]<200||d[i+1]<200||d[i+2]<200) out2++; }
        /* the rest of the same screen colour outside (the black phone screen below the logo band) is not other artwork */
        if(inside<0.01*N || out2>0.6*inside) continue; }
      if(!best || A>best.A){ best={A,x:x0/sc,y:y0/sc,w:bw/sc,h:bh/sc,full:aspOk};
        if(inMat){ /* the same colour split by a band of the logo (the lamp rail across the Duplex mat) is one area: join the parts below and above in the same columns */
          let X0=x0,Y0=y0,X1=x1,Y1=y1, grew=true; const seen=new Set([n]);
          while(grew){ grew=false; for(let i=0;i<N;i++){ const L=lab[i]; if(!L||seen.has(L)) continue; const x=i%w, y=(i-x)/w; if(x<X0-2||x>X1+2) continue; if(y<Y0-0.04*h||y>Y1+0.04*h) continue;
              let a0=w,b0=h,a1=-1,b1=-1,cn=0; for(let j=0;j<N;j++) if(lab[j]===L){ const xx=j%w, yy=(j-xx)/w; cn++; if(xx<a0)a0=xx; if(xx>a1)a1=xx; if(yy<b0)b0=yy; if(yy>b1)b1=yy; }
              seen.add(L); if(cn<0.01*N || a0<X0-0.03*w || a1>X1+0.03*w) continue; X0=Math.min(X0,a0); Y0=Math.min(Y0,b0); X1=Math.max(X1,a1); Y1=Math.max(Y1,b1); grew=true; } }
          best={A,x:X0/sc,y:Y0/sc,w:(X1-X0+1)/sc,h:(Y1-Y0+1)/sc,full:wholeMat}; } } } }
  /* second pass: a solid block of anything that is not the paper, in the mat's proportions (Kyriad 5190842: the light-blue K cuts
     the blue mat picture into three pieces, so no one colour makes the rectangle) */
  if(!best){ const m=new Uint8Array(N); for(let i=0;i<N;i++) if(d[i*4+3]>=128 && Math.abs(d[i*4]-PR)+Math.abs(d[i*4+1]-PG)+Math.abs(d[i*4+2]-PB)>60) m[i]=1;
    const lab=new Int32Array(N); let n=0;
    for(let i0=0;i0<N;i0++){ if(!m[i0]||lab[i0]) continue; n++; const st=[i0]; lab[i0]=n; let cnt=0,x0=w,y0=h,x1=-1,y1=-1;
      while(st.length){ const i=st.pop(), x=i%w, y=(i-x)/w; cnt++; if(x<x0)x0=x; if(x>x1)x1=x; if(y<y0)y0=y; if(y>y1)y1=y;
        for(const j of [x>0?i-1:-1, x<w-1?i+1:-1, y>0?i-w:-1, y<h-1?i+w:-1]) if(j>=0 && m[j] && !lab[j]){ lab[j]=n; st.push(j); } }
      const bw=x1-x0+1, bh=y1-y0+1, A=bw*bh; if(cnt<0.03*N || A>0.7*N || x0<2 || y0<2 || x1>w-3 || y1>h-3 || cnt<0.85*A) continue;
      if(Math.abs(Math.log((bw/bh)/ar))>Math.log(1.18)) continue;
      let out=0; for(let y=0;y<h;y++) for(let x=0;x<w;x++){ if(x>=x0&&x<=x1&&y>=y0&&y<=y1) continue; if(m[y*w+x]) out++; } if(out<0.01*N) continue;
      if(!best || A>best.A) best={A,x:x0/sc,y:y0/sc,w:bw/sc,h:bh/sc,full:true}; } }
  if(!best) return null; const ins=0.015*Math.min(best.w,best.h); let r={x:Math.round(best.x+ins),y:Math.round(best.y+ins),w:Math.round(best.w-2*ins),h:Math.round(best.h-2*ins),full:!!best.full};
  /* a phone screen (tall): its status bar and navigation bar are not part of the design */
  if(r.h>1.4*r.w){ const t=Math.round(0.08*r.h); r={x:r.x,y:r.y+t,w:r.w,h:r.h-2*t,full:false}; }
  return r; }
/* Set the order's added text above or below the artwork, in a plain sans, in the artwork's own ink (so it takes the logo's yarn) or in the
   yarn named for it. Sizes follow the designers (TUVI 5191479: cap height about an eighth of the emblem, no wider than 1.4 times it). */
function addTextArt(img){ const w=img.naturalWidth||img.width, h=img.naturalHeight||img.height; if(!w||!h) return null;
  const c=document.createElement("canvas"); c.width=w; c.height=h; const g=c.getContext("2d",{willReadFrequently:true}); g.drawImage(img,0,0); const d=g.getImageData(0,0,w,h).data;
  let tr=0,ed=0; const eh=new Map(); const ek=i=>(d[i]>>4)<<8|(d[i+1]>>4)<<4|(d[i+2]>>4);
  const edge=(x,y)=>{ const i=(y*w+x)*4; ed++; if(d[i+3]<128){ tr++; return; } const k=ek(i); eh.set(k,(eh.get(k)||0)+1); };
  for(let x=0;x<w;x++){ edge(x,0); edge(x,h-1); } for(let y=0;y<h;y++){ edge(0,y); edge(w-1,y); }
  const transp=tr>0.4*ed, bk= transp? -1 : [...eh.entries()].sort((a,b)=>b[1]-a[1])[0][0], bR=((bk>>8)&15)*16+8, bG=((bk>>4)&15)*16+8, bB=(bk&15)*16+8;
  const isBg=i=> d[i+3]<128 || (!transp && Math.abs(d[i]-bR)+Math.abs(d[i+1]-bG)+Math.abs(d[i+2]-bB)<=60);
  let x0=w,y0=h,x1=-1,y1=-1; const ink=new Map();
  for(let y=0;y<h;y++) for(let x=0;x<w;x++){ const i=(y*w+x)*4; if(isBg(i)) continue; if(x<x0)x0=x; if(x>x1)x1=x; if(y<y0)y0=y; if(y>y1)y1=y; const k=ek(i); ink.set(k,(ink.get(k)||0)+1); }
  if(x1<x0) return null; const lw=x1-x0+1, lh=y1-y0+1, inks=[...ink.entries()].sort((a,b)=>b[1]-a[1]), itot=inks.reduce((t,e)=>t+e[1],0);
  /* the text takes the artwork's colour that stands out most from the background, among its main colours (A+C 5194135: "Offsite" went the
     dark grey of the "a" on black; the designer set it white) */
  const kl=k=>{ const r=((k>>8)&15)*16+8, g=((k>>4)&15)*16+8, b=(k&15)*16+8; return 0.299*r+0.587*g+0.114*b; };
  let ik=inks[0][0]; if(!transp){ const bl=kl(bk); let best=-1; for(const [k,n] of inks){ if(n<0.12*itot) break; const dl=Math.abs(kl(k)-bl); if(dl>best){ best=dl; ik=k; } } }
  const inkCss="rgb("+(((ik>>8)&15)*16+8)+","+(((ik>>4)&15)*16+8)+","+((ik&15)*16+8)+")";
  const lines=S.addText.map(a=>{ let col=inkCss; if(a.yarn){ const y=YARNS[pal()].find(v=>String(v.label).toUpperCase().startsWith(a.yarn+" ")); if(y&&y.hex) col=y.hex; }
    const fam=(a.font? '"'+a.font+'", ':"")+'Arial, "Helvetica Neue", Helvetica, "Liberation Sans", sans-serif', wt=a.font? "" : "bold ";
    g.font=wt+"100px "+fam; const m=g.measureText(a.t), capH=g.measureText("H").actualBoundingBoxAscent||71.6; let fs=100*0.125*lh/capH; fs=Math.min(fs,100*1.4*lw/Math.max(1,m.width));
    return {a,col,font:wt+fs.toFixed(1)+"px "+fam,fs,tw:m.width*fs/100,asc:(m.actualBoundingBoxAscent||72)*fs/100,desc:(m.actualBoundingBoxDescent||15)*fs/100}; });
  const gap=0.1*lh, above=lines.filter(l=>l.a.pos==="above"), below=lines.filter(l=>l.a.pos!=="above");
  const hA=above.reduce((s,l)=>s+l.asc+l.desc+gap,0), hB=below.reduce((s,l)=>s+l.asc+l.desc+gap,0), W=Math.ceil(Math.max(lw,...lines.map(l=>l.tw))+0.1*lw), pad=Math.round(0.05*lh);
  const H=Math.ceil(lh+hA+hB+2*pad), o=document.createElement("canvas"); o.width=W; o.height=H; const q=o.getContext("2d");
  if(!transp){ q.fillStyle="rgb("+bR+","+bG+","+bB+")"; q.fillRect(0,0,W,H); }
  q.drawImage(c,x0,y0,lw,lh,Math.round((W-lw)/2),Math.round(pad+hA),lw,lh); q.textAlign="center"; q.textBaseline="alphabetic";
  let y=pad; for(const l of above){ q.font=l.font; q.fillStyle=l.col; q.fillText(l.a.t,W/2,y+l.asc); y+=l.asc+l.desc+gap; }
  y=pad+hA+lh+gap; for(const l of below){ q.font=l.font; q.fillStyle=l.col; q.fillText(l.a.t,W/2,y+l.asc); y+=l.asc+l.desc+gap; }
  return o; }
/* A screenshot that is nearly all one plain colour with a small design in it (B.market 5194129: an iPad screen, black, the logo small in the
   middle, the status bar along the top and a mark in a corner): the bits hugging the top and bottom edges and the corners are screen
   furniture; crop to the rest. */
function screenEdges(img){ const W0=img.naturalWidth||img.width, H0=img.naturalHeight||img.height; if(!W0||!H0) return null;
  const sc=Math.min(1,400/Math.max(W0,H0)), w=Math.max(1,Math.round(W0*sc)), h=Math.max(1,Math.round(H0*sc)), N=w*h;
  const c=document.createElement("canvas"); c.width=w; c.height=h; const g=c.getContext("2d",{willReadFrequently:true}); g.drawImage(img,0,0,w,h); const d=g.getImageData(0,0,w,h).data;
  const hist=new Map(); for(let i=0;i<N;i++){ if(d[i*4+3]<128) return null; const k=(d[i*4]>>4)<<8|(d[i*4+1]>>4)<<4|(d[i*4+2]>>4); hist.set(k,(hist.get(k)||0)+1); }
  const [pk,pn]=[...hist.entries()].sort((a,b)=>b[1]-a[1])[0]; if(pn<0.8*N) return null;
  const PR=((pk>>8)&15)*16+8, PG=((pk>>4)&15)*16+8, PB=(pk&15)*16+8, m=new Uint8Array(N);
  for(let i=0;i<N;i++) if(Math.abs(d[i*4]-PR)+Math.abs(d[i*4+1]-PG)+Math.abs(d[i*4+2]-PB)>60) m[i]=1;
  const cc=components(w,h,i=>m[i]===1,()=>true); if(!cc.n) return null;
  const band=0.05*h, cor=0.07*Math.min(w,h); let edgeBits=0, X0=w,Y0=h,X1=-1,Y1=-1, kept=0;
  for(let q=1;q<=cc.n;q++){ const x0=cc.x0[q],y0=cc.y0[q],x1=cc.x1[q],y1=cc.y1[q];
    const top=y1<band, bot=y0>h-1-band, corner=(x1<cor||x0>w-1-cor)&&(y1<cor||y0>h-1-cor);
    if(top||bot||corner){ edgeBits++; continue; } kept+=cc.size[q]; if(x0<X0)X0=x0; if(y0<Y0)Y0=y0; if(x1>X1)X1=x1; if(y1>Y1)Y1=y1; }
  if(!edgeBits || X1<X0 || kept<30) return null;
  const bw=X1-X0+1, bh=Y1-Y0+1; if(bw*bh>0.5*N) return null; /* the design is small in the screen */
  if(Y0-band<0.03*h && h-1-band-Y1<0.03*h) return null;
  /* the design is a solid box (B.market's grey panel with a thin white edge): crop just inside it, so its colour is the page */
  let big=0; for(let q=1;q<=cc.n;q++) if(cc.size[q]>cc.size[big]||!big) { const x0=cc.x0[q],y0=cc.y0[q]; if(x0>=X0&&y0>=Y0&&cc.x1[q]<=X1&&cc.y1[q]<=Y1) big=q; }
  if(big){ const A=(cc.x1[big]-cc.x0[big]+1)*(cc.y1[big]-cc.y0[big]+1); if(cc.size[big]>=0.9*A && A>=0.85*bw*bh){ const ins=Math.max(1.5,0.14*Math.min(bw,bh));
      return {x:Math.round((X0+ins)/sc),y:Math.round((Y0+ins)/sc),w:Math.round((bw-2*ins)/sc),h:Math.round((bh-2*ins)/sc)}; } }
  const pad=0.08*Math.max(bw,bh), x=Math.max(0,X0-pad), y=Math.max(0,Y0-pad), x2=Math.min(w,X1+1+pad), y2=Math.min(h,Y1+1+pad);
  return {x:Math.round(x/sc),y:Math.round(y/sc),w:Math.round((x2-x)/sc),h:Math.round((y2-y)/sc)}; }
function ingest(img,name,info){
  if(!S.cropSrc && window.LETTERBOX!==false){ const lb=letterbox(img); if(lb){ const c=document.createElement("canvas"); c.width=lb.w; c.height=lb.h; c.getContext("2d").drawImage(img,lb.x,lb.y,lb.w,lb.h,0,0,lb.w,lb.h); img=c; info+=" · screenshot bars cropped away"; } }
  if(!S.cropSrc && window.SCREEN_EDGE!==false){ const se=screenEdges(img); if(se){ const c=document.createElement("canvas"); c.width=se.w; c.height=se.h; c.getContext("2d").drawImage(img,se.x,se.y,se.w,se.h,0,0,se.w,se.h); img=c; info+=" · screen edges cropped"; } }
  S.matMockCrop=false; S.matMockFull=false; if(!S.cropSrc && window.MAT_MOCK!==false){ const mm=matMock(img); if(mm){ const c=document.createElement("canvas"); c.width=mm.w; c.height=mm.h; c.getContext("2d").drawImage(img,mm.x,mm.y,mm.w,mm.h,0,0,mm.w,mm.h); img=c; info+=" · only the mat drawn on the sheet is used"; S.matMockCrop=true; S.matMockFull=!!mm.full; } }
  if(S.addText && !S.addTextHave && !S.cropSrc){ const at=addTextArt(img); if(at){ img=at; info+=" · text added: "+S.addText.map(a=>"\u201c"+a.t+"\u201d").join(", "); } }
  if(S.stackReq && !S.cropSrc){ const st=stackEmblem(img); if(st){ img=st; info+=" · emblem placed above the text"; } }
  let w=img.naturalWidth||img.width, h=img.naturalHeight||img.height;
  if(!w||!h){ w=1000; h=500; }
  S.plain=false; S.photoSrc=null; S.photoUser=false; S.cleanupUser=null; S.srcName=name; $("srcName").textContent=name; $("srcInfo").innerHTML=info+(S.isSample?'<span class="sample-tag">SAMPLE</span>':"");
  const s=WORK_LONG/Math.max(w,h); const W=Math.round(w*s), H=Math.round(h*s);
  const c=document.createElement("canvas"); c.width=W; c.height=H; const x=c.getContext("2d",{willReadFrequently:true});
  x.imageSmoothingEnabled=true; x.imageSmoothingQuality="high"; x.drawImage(img,0,0,W,H);
  /* a trace still running for the previous picture must not land on this one (5166210 took TruckFix's logo box after an order with
     a photo request re-traced the old picture) */
  S.traceJob++;
  S.srcCanvas=c; S.upscale=s; analyze();
}
const drop=$("drop");
drop.addEventListener("click",()=>$("file").click());
drop.addEventListener("keydown",e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); $("file").click(); }});
$("file").addEventListener("change",e=>{ const f=e.target.files[0]; if(f) loadFromBlob(f,f.name); e.target.value=""; });
["dragenter","dragover"].forEach(t=>drop.addEventListener(t,e=>{e.preventDefault(); drop.classList.add("over");}));
["dragleave","drop"].forEach(t=>drop.addEventListener(t,e=>{e.preventDefault(); drop.classList.remove("over");}));
drop.addEventListener("drop",e=>{ const f=[...e.dataTransfer.files][0]; if(f) loadFromBlob(f,f.name); else toast("Drop a logo file (image, PDF, AI or SVG)."); });
document.addEventListener("paste",e=>{ const it=[...(e.clipboardData||{}).items||[]].find(i=>i.type.startsWith("image/")); if(it){ loadFromBlob(it.getAsFile(),"pasted image"); }});

/* ---------- analysis: smooth, cluster, map to yarns ---------- */
function boxBlur(src,w,h,r){
  if(r<1) return src; const out=new Uint8ClampedArray(src.length), tmp=new Float32Array(src.length), d=2*r+1;
  for(let y=0;y<h;y++){ for(let c=0;c<4;c++){ let acc=0; for(let i=-r;i<=r;i++){ const xx=Math.min(w-1,Math.max(0,i)); acc+=src[(y*w+xx)*4+c]; }
      for(let x=0;x<w;x++){ tmp[(y*w+x)*4+c]=acc/d; const xo=Math.max(0,x-r), xi=Math.min(w-1,x+r+1); acc+=src[(y*w+xi)*4+c]-src[(y*w+xo)*4+c]; } } }
  for(let x=0;x<w;x++){ for(let c=0;c<4;c++){ let acc=0; for(let i=-r;i<=r;i++){ const yy=Math.min(h-1,Math.max(0,i)); acc+=tmp[(yy*w+x)*4+c]; }
      for(let y=0;y<h;y++){ out[(y*w+x)*4+c]=acc/d; const yo=Math.max(0,y-r), yi=Math.min(h-1,y+r+1); acc+=tmp[(yi*w+x)*4+c]-tmp[(yo*w+x)*4+c]; } } }
  return out;
}
function rng(seed){ return ()=>{ seed=(seed*1664525+1013904223)>>>0; return seed/4294967296; }; }

function analyze(){
  if(!S.srcCanvas) return;
  const c=S.srcCanvas, w=c.width, h=c.height, N=w*h;
  let data=c.getContext("2d",{willReadFrequently:true}).getImageData(0,0,w,h).data;
  // Blur only artwork that had to be enlarged a lot (pixelated); sharp artwork keeps its thin details (serif ends).
  const r=Math.min(3,Math.round(S.smooth*0.5*Math.max(0,S.upscale-1.5)));
  data=boxBlur(data,w,h,r); if(r>0) data=boxBlur(data,w,h,Math.max(1,r>>1));
  // Sample flat (non-edge) pixels so anti-aliased fringes don't become their own colours
  const rand=rng(7), samples=[], d=2;
  for(let t=0;t<60000 && samples.length<24000;t++){
    const x=d+Math.floor(rand()*(w-2*d)), y=d+Math.floor(rand()*(h-2*d)), p=(y*w+x)*4;
    if(data[p+3]<128) continue;
    let diff=0; for(const q of [p-4*d,p+4*d,p-4*w*d,p+4*w*d]) diff+=Math.abs(data[q]-data[p])+Math.abs(data[q+1]-data[p+1])+Math.abs(data[q+2]-data[p+2]);
    if(diff>40) continue;
    samples.push(rgbToLab(data[p],data[p+1],data[p+2]));
  }
  if(samples.length<50){ for(let t=0;t<4000;t++){ const p=Math.floor(rand()*N)*4; if(data[p+3]>=128) samples.push(rgbToLab(data[p],data[p+1],data[p+2])); } }
  const K = S.k==="auto"? 8 : +S.k, nFlat=samples.length; // nFlat: the flat samples (later additions are edge/detail pixels)
  let cents=kmeans(samples,K,rand);
  if(S.k==="auto"){ const dom=Math.max(...cents.map(c=>c.n)); // a small logo on a big page: judge "small colour" against the logo, not the page (La Salvetat 5166001 teal and red)
    cents=mergeClose(cents, dom>0.7*samples.length? Math.max(1,samples.length-dom) : samples.length); }
  if(cents.length<2){ // thin artwork (fine lettering) can lack flat samples: look for any clearly different pixels
    const c0=cents[0].lab, far=[]; for(let t=0;t<200000 && far.length<6000;t++){ const p=Math.floor(rand()*N)*4; if(data[p+3]<128) continue; const l=rgbToLab(data[p],data[p+1],data[p+2]); if((l[0]-c0[0])**2+(l[1]-c0[1])**2+(l[2]-c0[2])**2>900) far.push(l); }
    if(far.length>=30){ // keep the core of the strokes, not their anti-aliased edges: the most distant half
      far.sort((a,b)=>((b[0]-c0[0])**2+(b[1]-c0[1])**2+(b[2]-c0[2])**2)-((a[0]-c0[0])**2+(a[1]-c0[1])**2+(a[2]-c0[2])**2));
      const core=far.slice(0,Math.max(15,far.length>>1)); cents=cents.concat(mergeClose(kmeans(core,Math.min(3,core.length),rand),core.length)); samples.push(...core); } }
  { // thin or small elements in a colour of their own (a thin red rule, a small flower) have no flat samples: find them
    const far=[]; let tried=0;
    for(let t=0;t<200000;t++){ const p=Math.floor(rand()*N)*4; if(data[p+3]<128) continue; tried++; const l=rgbToLab(data[p],data[p+1],data[p+2]);
      let md=1e9; for(const c of cents){ const d=(l[0]-c.lab[0])**2+(l[1]-c.lab[1])**2+(l[2]-c.lab[2])**2; if(d<md) md=d; } if(md>900) far.push([l,md]); }
    if(cents.length>=2 && far.length>=Math.max(40,0.0015*tried)){
      far.sort((a,b)=>b[1]-a[1]); const half=Math.max(20,far.length>>1), core=far.slice(0,half).map(x=>x[0]);
      const add=mergeClose(kmeans(core,Math.min(4,core.length),rand),core.length).filter(c=>c.n>=Math.max(15,0.12*core.length) && (Math.hypot(c.lab[1],c.lab[2])>=23 || c.lab[0]<Math.min(...cents.map(o=>o.lab[0]))-10) && cents.every(o=>de2000(o.lab,c.lab)>=20)); // vivid only: greys and dull tints are edge blends — except a grey darker than every colour, which no blend can make (thin black tagline under a blue logo, Dreelside 5167302)
      /* a vivid colour in the nearer half was never rescued (COPAINT 5192076: the light-blue part of the stripe, nearer to white than the
         red and yellow parts); vivid pixels are not edge blur of black and white, so look at them on their own */
      { const all=cents.concat(add), viv=far.slice(half).map(x=>x[0]).filter(l=>Math.hypot(l[1],l[2])>=30 && all.every(o=>de2000(o.lab,l)>=20));
        if(cents.length<=2 && viv.length>=Math.max(30,0.01*far.length)){ const a2=mergeClose(kmeans(viv,Math.min(3,viv.length),rand),viv.length).filter(c=>c.n>=Math.max(15,0.2*viv.length) && Math.hypot(c.lab[1],c.lab[2])>=23 && all.every(o=>de2000(o.lab,c.lab)>=20));
          if(a2.length){ add.push(...a2); core.push(...viv); } } }
      if(add.length){ cents=cents.concat(add.map(c=>Object.assign(c,{rescued:true}))); samples.push(...core); } } }
  const TR=255; S.dbg=[cents.map(c=>[labHex(c.lab),c.n,!!c.rescued])];
  let idx=assignPixels(data,N,cents);
  if(cents.some(c=>c.rescued)){ // keep a rescued colour only where it forms solid shapes; rims around other shapes are edge blur
    // "solid" measured in source pixels: deeper inside the shape than an enlarged, blurred edge can reach
    const tot=new Float64Array(cents.length), inn=new Float64Array(cents.length), deep=Math.max(1.5,1.2*Math.max(1,S.upscale||1));
    cents.forEach((c,k)=>{ if(!c.rescued) return; const m=new Uint8Array(N); for(let i=0;i<N;i++) m[i]=idx[i]===k?1:0; const d=chamfer(m,w,h);
      for(let i=0;i<N;i++) if(m[i]){ tot[k]++; if(d[i]>deep) inn[k]++; } });
    // thin but standing on one colour (a hairline on the mat) stays; thin and squeezed between two colours (a rim) goes
    const nb=cents.map(()=>new Float64Array(cents.length));
    for(let y=1;y<h-1;y++) for(let x=1;x<w-1;x++){ const i=y*w+x, v=idx[i]; if(v===255||!cents[v].rescued) continue; for(const j of [i-1,i+1,i-w,i+w]){ const u=idx[j]; if(u!==v&&u!==255) nb[v][u]++; } }
    /* a rim from edge blur is a mix of the two colours it sits between; a colour that no mix of them can make (gold between
       white and black: Clubhouse 5189599 ball and flags, "missing logo portion") is the artwork's own */
    const offMix=k=>{ const o=[...nb[k].keys()].sort((p,q)=>nb[k][q]-nb[k][p]); if(o.length<2||!nb[k][o[1]]) return false; const A=cents[o[0]].lab, B=cents[o[1]].lab, C=cents[k].lab;
      const v=[B[0]-A[0],B[1]-A[1],B[2]-A[2]], L2=v[0]**2+v[1]**2+v[2]**2; if(L2<1) return false; const t=Math.max(0,Math.min(1,((C[0]-A[0])*v[0]+(C[1]-A[1])*v[1]+(C[2]-A[2])*v[2])/L2));
      return Math.hypot(A[0]+t*v[0]-C[0],A[1]+t*v[1]-C[1],A[2]+t*v[2]-C[2])>25; };
    const rimLike=k=>{ const a=[...nb[k]].sort((p,q)=>q-p), t=a.reduce((p,q)=>p+q,0); return t>0 && a[1]>=0.2*t && !offMix(k); };
    const drop=cents.map((c,k)=>c.rescued && (!tot[k] || (inn[k]/tot[k]<0.5 && rimLike(k))));
    if(drop.some(Boolean)){ cents=cents.filter((c,k)=>!drop[k]); idx=assignPixels(data,N,cents); } }
  if(S.k==="auto" && cents.length>2){ const fr=fringeClusters(idx,w,h,cents);
    if(fr.size){ cents=cents.filter((_,k)=>!fr.has(k)); idx=assignPixels(data,N,cents); } }
  modeFilter(idx,w,h,cents.length); modeFilter(idx,w,h,cents.length);
  dropSlivers(idx,w,h,data,cents); dropSlivers(idx,w,h,data,cents);
  S.rimMoved=dropRims(idx,w,h,data,cents); if(S.rimMoved) modeFilter(idx,w,h,cents.length);

  // How photographic is the artwork? Share of flat samples far from every flat colour (gradients, shading, photos).
  const sNear=new Int16Array(samples.length), sFar=new Uint8Array(samples.length);
  samples.forEach((s,i)=>{ let md=1e9; cents.forEach((c,k)=>{ const d=(s[0]-c.lab[0])**2+(s[1]-c.lab[1])**2+(s[2]-c.lab[2])**2; if(d<md){ md=d; sNear[i]=k; } }); sFar[i]=md>144?1:0; });
  // Background: the colour dominating the image edge (or transparency)
  const edge=new Float64Array(cents.length+1); let edgeN=0, trN=0;
  for(let x=0;x<w;x++) for(const y of [0,h-1]){ const v=idx[y*w+x]; edge[v===TR?cents.length:v]++; edgeN++; }
  for(let y=0;y<h;y++) for(const x of [0,w-1]){ const v=idx[y*w+x]; edge[v===TR?cents.length:v]++; edgeN++; }
  let bgC=-1, bgMax=0; for(let k=0;k<cents.length;k++) if(edge[k]>bgMax){bgMax=edge[k];bgC=k;}
  if(edge[cents.length]>bgMax || bgMax<0.5*edgeN) bgC=-1;
  /* a page that is largely transparent is the page, even when the logo's own rules run along the picture edge (Lakeland 5192666: white
     lines along top and bottom, white lettering, 47% transparent) */
  if(bgC>=0 && window.TR_PAGE!==false){ let trn=0,bn=0; for(let i=0;i<N;i++){ if(idx[i]===TR) trn++; else if(idx[i]===bgC) bn++; } /* only when that colour is a big part of the artwork itself; a thin frame line along two edges (Bathrooms Connect 5185899, to be removed) is still the page */ if(trn>=0.3*N && edge[cents.length]>=0.1*edgeN && bn>=0.25*(N-trn)) bgC=-1; }
  if(bgC<0 && edge[cents.length]>=0.5*edgeN && cents.length>=3){
    // transparent page around opaque artwork: if the artwork's own outer rim is mostly one light colour (the white margin
    // of a pasted scan), that colour is the page too
    const rim=new Float64Array(cents.length); let rn=0;
    for(let i=0;i<N;i++){ const v=idx[i]; if(v===TR) continue; const x=i%w; if((x>0&&idx[i-1]===TR)||(x<w-1&&idx[i+1]===TR)||(i>=w&&idx[i-w]===TR)||(i<N-w&&idx[i+w]===TR)){ rim[v]++; rn++; } }
    let rk=0; for(let k=1;k<cents.length;k++) if(rim[k]>rim[rk]) rk=k;
    let ox0=w,oy0=h,ox1=-1,oy1=-1; for(let i=0;i<N;i++) if(idx[i]!==TR){ const x=i%w,y=(i-x)/w; if(x<ox0)ox0=x; if(x>ox1)ox1=x; if(y<oy0)oy0=y; if(y>oy1)oy1=y; }
    let bn=0, bo=0; for(let x=ox0;x<=ox1;x++) for(const y of [oy0,oy1]){ bn++; if(idx[y*w+x]!==TR) bo++; } for(let y=oy0;y<=oy1;y++) for(const x of [ox0,ox1]){ bn++; if(idx[y*w+x]!==TR) bo++; }
    /* a scan's margin is that colour along all four sides of the artwork; white lettering with rules running edge to edge is not (Lakeland 5192666) */
    let sidesOk=0; for(const [a0,a1,fx] of [[ox0,ox1,x=>oy0*w+x],[ox0,ox1,x=>oy1*w+x],[oy0,oy1,y=>y*w+ox0],[oy0,oy1,y=>y*w+ox1]]){ let n=0,k=0; for(let t=a0;t<=a1;t++){ n++; if(idx[fx(t)]===rk) k++; } if(n && k>=0.8*n) sidesOk++; }
    if(rn>0 && bo>=0.9*bn && rim[rk]>=0.45*rn && cents[rk].lab[0]>85 && sidesOk>=4) bgC=rk; }
  { let far=0,n=0; for(let i=0;i<Math.min(nFlat,samples.length);i++){ if(sNear[i]===bgC && !sFar[i]) continue; n++; far+=sFar[i]; } S.resid=n>30? far/n : 0; } // measured on the logo, not the backdrop
  // Photos and textured scans (a photo of an old mat, a painted sign): keep only the logo strokes, like a designer redrawing them.
  S.noise=speckRate(idx,w,h);
  const photoWanted=!S.photoUser && (reqPhoto() || autoPhoto());
  S.cleanup= S.cleanupUser!=null? S.cleanupUser : (!photoWanted && S.noise>CLEANUP_NOISE);
  S.cleanupInfo=null; S.cleanupConf=null;
  if(S.cleanup){ const cu=cleanupStrokes(c,w,h,idx,cents);
    // automatically only when the picture is clearly "one stroke colour on a mat" (a photo of a mat or a painted sign)
    if(cu && (S.cleanupUser || cu.info.conf>=CLEANUP_CONF)){ idx=cu.idx; cents=cu.cents; bgC=0; S.cleanupInfo=cu.info; S.cleanupConf=cu.info.conf; S.resid=0; }
    else { S.cleanupHint=!S.cleanupUser; S.cleanup=false; if(cu) S.cleanupConf=cu.info.conf; } }
  else S.cleanupHint=false;
  { const cb=$("cleanupMode"); if(cb) cb.checked=!!S.cleanup; }
  // Is that edge colour really flat (a plain backdrop), or part of a picture (sky, gradient)?
  let flat=0, flatN=0; if(bgC>=0){ const bl=cents[bgC].lab; for(let x=0;x<w;x+=3) for(const y of [1,h-2]){ const q=(y*w+x)*4; if(data[q+3]<128) continue; const l=rgbToLab(data[q],data[q+1],data[q+2]); flatN++; if((l[0]-bl[0])**2+(l[1]-bl[1])**2+(l[2]-bl[2])**2<64) flat++; }
    for(let y=0;y<h;y+=3) for(const x of [1,w-2]){ const q=(y*w+x)*4; if(data[q+3]<128) continue; const l=rgbToLab(data[q],data[q+1],data[q+2]); flatN++; if((l[0]-bl[0])**2+(l[1]-bl[1])**2+(l[2]-bl[2])**2<64) flat++; } }
  S.bgFlat=flatN? flat/flatN : 0;
  // Thin bits hugging the picture edge (a frame line, a cropping edge) are not part of the logo.
  if(bgC>=0 && !S.cleanup){ const m=Math.max(3,Math.round(0.015*Math.min(w,h))), ec=components(w,h,i=>idx[i]!==TR&&idx[i]!==bgC,()=>true);
    const hug=new Uint8Array(ec.n+1); let anyH=false;
    for(let q=1;q<=ec.n;q++){ if(ec.x1[q]<m||ec.x0[q]>w-1-m||ec.y1[q]<m||ec.y0[q]>h-1-m){ hug[q]=1; anyH=true; } }
    if(anyH) for(let i=0;i<N;i++) if(hug[ec.lab[i]]) idx[i]=bgC; }
  // Background connected to the image edge (used to cut a photo's plain backdrop away).
  // Thin light strokes in small enlarged artwork (Nord Anglia's grey "DUBLIN", 1.5 px wide) are blended with the page and fall
  // just on the page side of the half-way mark, so letters break apart. Pixels that are at least 38% of the way from the page
  // colour to a logo colour (on the line between them) count as that logo colour.
  if(bgC>=0 && !S.cleanup && (S.upscale||1)>2 && S.thinRescue!==false){ const B=cents[bgC].lab, cache=new Map(); let moved=0;
    // only to mend shapes that are already there (a broken letter), never to bring up faint specks of their own
    const big=components(w,h,i=>idx[i]!==TR&&idx[i]!==bgC,(i,j)=>idx[i]===idx[j]), minC=Math.max(30,(window.MEND_MIN||0.00006)*N), src=idx.slice();
    const nextTo=(i,k)=>{ const x=i%w; for(const j of [x>0?i-1:-1,x<w-1?i+1:-1,i-w,i+w]){ if(j<0||j>=N) continue; if(src[j]===k && big.size[big.lab[j]]>=minC) return true; } return false; };
    const cand=new Uint8Array(N);
    for(let i=0;i<N;i++){ if(src[i]!==bgC) continue; const q=i*4, key=(data[q]>>2)<<12|(data[q+1]>>2)<<6|(data[q+2]>>2); let to=cache.get(key);
      if(to===undefined){ to=-1; const L=rgbToLab(data[q],data[q+1],data[q+2]); let bt=0;
        for(let k=0;k<cents.length;k++){ if(k===bgC) continue; const C=cents[k].lab, ab=[C[0]-B[0],C[1]-B[1],C[2]-B[2]], L2=ab[0]**2+ab[1]**2+ab[2]**2; if(L2<400) continue;
          const t=((L[0]-B[0])*ab[0]+(L[1]-B[1])*ab[1]+(L[2]-B[2])*ab[2])/L2; if(t<0.38||t>=0.5) continue;
          const res=Math.hypot(B[0]+t*ab[0]-L[0],B[1]+t*ab[1]-L[1],B[2]+t*ab[2]-L[2]); if(res<10 && t>bt){ bt=t; to=k; } }
        cache.set(key,to); }
      if(to>=0) cand[i]=to+1; }
    // grow from the existing shapes through the candidate pixels only
    const q=[]; for(let i=0;i<N;i++) if(cand[i] && nextTo(i,cand[i]-1)){ idx[i]=cand[i]-1; cand[i]=0; q.push(i); moved++; }
    while(q.length){ const i=q.pop(), x=i%w; for(const j of [x>0?i-1:-1,x<w-1?i+1:-1,i-w,i+w]){ if(j<0||j>=N||!cand[j]||cand[j]-1!==idx[i]) continue; idx[j]=idx[i]; cand[j]=0; q.push(j); moved++; } }
    // keep a mended patch only where it joins two separate pieces (a gap in a letter), not where it just fattens an edge
    const grown=new Uint8Array(N); for(let i=0;i<N;i++) grown[i]= idx[i]!==src[i] ? 1:0;
    const gc=components(w,h,i=>grown[i]===1,()=>true), touch=new Map();
    for(let i=0;i<N;i++){ if(!grown[i]) continue; const g=gc.lab[i], x=i%w; for(const j of [x>0?i-1:-1,x<w-1?i+1:-1,i-w,i+w]){ if(j<0||j>=N||grown[j]||src[j]===bgC||src[j]===TR) continue;
      let t=touch.get(g); if(!t){ t=new Set(); touch.set(g,t); } t.add(big.lab[j]); } }
    const thick=g=>gc.size[g]/Math.max(1,gc.x1[g]-gc.x0[g]+1,gc.y1[g]-gc.y0[g]+1); // a restored stroke piece is as thick as a stroke; an edge band is a pixel or two
    moved=0; for(let i=0;i<N;i++){ if(!grown[i]) continue; const g=gc.lab[i], t=touch.get(g); if(!t || (t.size<2 && thick(g)<0.6*(S.upscale||1))) idx[i]=bgC; else moved++; }
    S.thinMoved=moved; }
  S.bgConn=null;
  if(bgC>=0){ const conn=new Uint8Array(N), seenT=new Uint8Array(N), st=[];
    // flood from the picture edge through background and transparent pixels
    const push=i=>{ if(idx[i]===bgC){ if(!conn[i]){ conn[i]=1; st.push(i); } } else if(idx[i]===TR && !seenT[i]){ seenT[i]=1; st.push(i); } };
    for(let x=0;x<w;x++){ push(x); push((h-1)*w+x); } for(let y=0;y<h;y++){ push(y*w); push(y*w+w-1); }
    while(st.length){ const i=st.pop(), x=i%w; if(x>0) push(i-1); if(x<w-1) push(i+1); if(i>=w) push(i-w); if(i<N-w) push(i+w); }
    S.bgConn=conn;
    // Page colour inside an emblem (white checker squares in a shield, white text in a badge) is part of the logo.
    // An emblem = one large connected logo shape that is mostly solid inside its outline; lettering (small separate
    // shapes) and rings with an empty middle are not, so their counters and centres still show the mat.
    if(!S.cleanup && cents[bgC].lab[0]>80){ const comp=components(w,h,i=>idx[i]!==TR && idx[i]!==bgC,()=>true), holes=components(w,h,i=>idx[i]===bgC && !conn[i],()=>true);
      const sil=new Float64Array(comp.n+1), own=new Int32Array(holes.n+1);
      const dark=new Float64Array(holes.n+1), edgeN=new Float64Array(holes.n+1);
      for(let i=0;i<N;i++){ const hq=holes.lab[i]; if(!hq) continue; const x=i%w; const nb=[x>0?i-1:-1,x<w-1?i+1:-1,i-w,i+w];
        for(const j of nb) if(j>=0&&j<N&&comp.lab[j]){ if(!own[hq]) own[hq]=comp.lab[j]; edgeN[hq]++; if(cents[idx[j]].lab[0]<75) dark[hq]++; } }
      // a hole edged by a pale colour is part of a pale area (a faint tint around the page colour), not a white detail
      for(let q=1;q<=holes.n;q++) if(edgeN[q] && dark[q]<0.6*edgeN[q]) own[q]=0;
      const nh=new Int32Array(comp.n+1); for(let q=1;q<=holes.n;q++) if(own[q]){ sil[own[q]]+=holes.size[q]; nh[own[q]]++; }
      let lx0=w,ly0=h,lx1=-1,ly1=-1; for(let q=1;q<=comp.n;q++){ if(comp.x0[q]<lx0)lx0=comp.x0[q]; if(comp.y0[q]<ly0)ly0=comp.y0[q]; if(comp.x1[q]>lx1)lx1=comp.x1[q]; if(comp.y1[q]>ly1)ly1=comp.y1[q]; }
      const logoBox=Math.max(1,(lx1-lx0+1)*(ly1-ly0+1)), emblem=new Uint8Array(comp.n+1); let anyE=false;
      for(let q=1;q<=comp.n;q++){ const silA=comp.size[q]+sil[q]; if(silA>=0.12*logoBox && comp.size[q]/silA>=0.55 && nh[q]>=5){ /* many white details (checker squares, badge text), not a letter's counters */ emblem[q]=1; anyE=true; } }
      if(anyE){ const nk=cents.length; let moved=0; for(let i=0;i<N;i++){ const hq=holes.lab[i]; if(hq && emblem[own[hq]]){ idx[i]=nk; moved++; } }
        if(moved>0.002*N) cents.push({lab:cents[bgC].lab.slice()}); else for(let i=0;i<N;i++) if(idx[i]===nk) idx[i]=bgC; } }
  }
  if(!S.cleanup && S.keepGradients!==false) findGradients(idx,w,h,data,cents,bgC);
  let cnt=new Float64Array(cents.length); for(let i=0;i<N;i++){ const v=idx[i]; if(v===TR){trN++; continue;} cnt[v]++; }
  // A solid panel behind the logo (a coloured card on a white page) is background too: designers drop the
  // panel and use its colour (or the order's) for the mat. Panel = one colour whose box holds the whole logo
  // and is filled almost completely (>90%: rectangles, rounded cards — not round badges or shields).
  let panelC=-1;
  { const K=cents.length, bx=new Int32Array(K*4); for(let k=0;k<K;k++){ bx[k*4]=w; bx[k*4+1]=h; bx[k*4+2]=-1; bx[k*4+3]=-1; }
    let fg=0; for(let y=0;y<h;y++) for(let x=0;x<w;x++){ const v=idx[y*w+x]; if(v===TR||v===bgC) continue; fg++; const o=v*4; if(x<bx[o])bx[o]=x; if(y<bx[o+1])bx[o+1]=y; if(x>bx[o+2])bx[o+2]=x; if(y>bx[o+3])bx[o+3]=y; }
    let best=0; const edgeTR=edge[cents.length]>=0.5*edgeN; let fgE=fg; if(S.bgConn) for(let i=0;i<N;i++) if(idx[i]===bgC && !S.bgConn[i]) fgE++; /* enclosed page-coloured pixels count on both sides */
    for(let k=0;k<K;k++){ if(k===bgC || cnt[k]<0.3*fg || bx[k*4+2]<0) continue; const x0=bx[k*4],y0=bx[k*4+1],x1=bx[k*4+2],y1=bx[k*4+3], A=(x1-x0+1)*(y1-y0+1);
      if(A<0.15*N) continue; let inside=0; for(let y=y0;y<=y1;y++) for(let x=x0;x<=x1;x++){ const i=y*w+x, v=idx[i]; if(v!==TR && (v!==bgC || (S.bgConn && !S.bgConn[i]))) inside++; } /* page-coloured lettering on the panel counts as filled (Stans & Press 5176836: black text on a grey mat mock-up with a dark rubber edge) */
      // a shaped badge on a transparent page that is mostly covered by the logo stays logo (Burger King's cream bun rim, 5168479)
      const badge= bgC<0 && edgeTR && cnt[k]<0.45*fg && cnt[k]<0.95*A && inside<0.95*A;
      if(inside>=0.97*fgE && inside>=0.9*A && cnt[k]>=0.5*A && cnt[k]>best && !badge){ best=cnt[k]; panelC=k; } } } /* the panel colour itself covers most of its box: a card, not a frame or a ring (Amaranta, Parc Fermé) */
  // Artwork drawn in the page colour on the panel (an outline frame, lettering) is logo, not background.
  if(panelC>=0 && S.bgConn){ const nk=cents.length; let moved=0; for(let i=0;i<N;i++) if(idx[i]===bgC && !S.bgConn[i]){ idx[i]=nk; moved++; }
    if(moved){ cents.push({lab:cents[bgC].lab.slice()}); cnt=new Float64Array(cents.length); trN=0; for(let i=0;i<N;i++){ const v=idx[i]; if(v===TR){trN++; continue;} cnt[v]++; } } }
  // A solid card or oval behind the lettering in a colour the order does not ask for (Chryso Stachy 5165954: brown oval with
  // a gold rim and gold script, order: logo C11 Gold on C06 Black). The designer drops the fill: the mat shows through,
  // the rim and lettering stay. Kept when the order names that colour, or names no logo colour (round badges stay solid).
  // Also a card in the mat's own colour (Daily Grinds 5166262: beige disc, mat 120 Sandalwood, black lettering): it is the mat.
  let cardBox=null, wasCard=null;
  if(!S.cleanup && (S.orderLogo || S.bgOrder)){ const pl=pal(), ys=(S.orderLogo?(S.logoYarn==="set"?S.logoSet:[S.logoYarn]):[]).map(l=>yarnBy(pl,l)).filter(Boolean), matY=S.bgOrder?yarnBy(pl,S.bgOrder):null;
    const DROP= bgC>=0? bgC : TR, K=cents.length, skip=k=>k===bgC||k===panelC; let rest=0; for(let i=0;i<N;i++){ const v=idx[i]; if(v!==TR && !skip(v)) rest++; }
    let card=-1;
    for(let k=0;k<K;k++){ if(skip(k) || cnt[k]<0.4*rest) continue; if(ys.some(y=>de2000(y.lab,cents[k].lab)<15)) continue; if(!ys.length && !(matY && de2000(matY.lab,cents[k].lab)<15)) continue;
      let x0=w,y0=h,x1=-1,y1=-1; for(let y=0;y<h;y++) for(let x=0;x<w;x++) if(idx[y*w+x]===k){ if(x<x0)x0=x; if(x>x1)x1=x; if(y<y0)y0=y; if(y>y1)y1=y; }
      const A=(x1-x0+1)*(y1-y0+1); let inBox=0; for(let y=y0;y<=y1;y++) for(let x=x0;x<=x1;x++){ const v=idx[y*w+x]; if(v===TR||skip(v)) continue; inBox++; }
      if(inBox>=0.9*rest && inBox>=0.72*A && cnt[k]>=0.4*A){ card=k; cardBox=[x0,y0,x1,y1]; break; } }
    /* lettering in the page colour drawn on that card (Poisson Siffleur 5186634: white arched name on the blue square of a
       screenshot, mat 107 Royal Blue = the square) would merge with the page once the card goes: it becomes its own colour first */
    if(card>=0 && DROP===bgC && S.bgConn){ const nk=cents.length; let moved=0; const [cx0,cy0,cx1,cy1]=cardBox;
      for(let y=cy0;y<=cy1;y++) for(let x=cx0;x<=cx1;x++){ const i=y*w+x; if(idx[i]===bgC && !S.bgConn[i]){ idx[i]=nk; moved++; } }
      S.cardText=moved; if(moved){ cents.push({lab:cents[bgC].lab.slice()}); const c2=new Float64Array(cents.length); c2.set(cnt); c2[nk]=moved; c2[bgC]-=moved; cnt=c2; } }
    if(card>=0){ wasCard=new Uint8Array(N); for(let i=0;i<N;i++) if(idx[i]===card){ idx[i]=DROP; wasCard[i]=1; } if(DROP!==TR) cnt[DROP]+=cnt[card]; else trN+=cnt[card]; cnt[card]=0; S.cardDropped=labHex(cents[card].lab); } }
  // Screenshots carry phone/browser chrome (status bar, tab titles, a chevron in the corner) far from the logo near the
  // picture edge (La Salvetat 5166001). Small groups like that are dropped; details close to the logo stay.
  S.chromeDropped=0; S.cardDropped=null;
  if(!S.cleanup && !S.keepAll){ const DROP= bgC>=0? bgC : TR, isL=i=>{ const v=idx[i]; return v!==TR && v!==bgC && v!==panelC; };
    const M=Math.max(w,h), d=Math.max(2,Math.round(0.012*M)), lm=new Uint8Array(N); for(let i=0;i<N;i++) lm[i]=isL(i)?1:0;
    const grown=morph(lm,w,h,true,d), gc=components(w,h,i=>grown[i]===1,()=>true);
    if(gc.n>1){ const cntG=new Float64Array(gc.n+1); for(let i=0;i<N;i++) if(lm[i]) cntG[gc.lab[i]]++;
      let G=1; for(let g=2;g<=gc.n;g++) if(cntG[g]>cntG[G]) G=g;
      const gap=(a,b)=>Math.max(0, gc.x0[b]-gc.x1[a], gc.x0[a]-gc.x1[b], gc.y0[b]-gc.y1[a], gc.y0[a]-gc.y1[b]), edge=(S.matMockCrop?0.14:0.08)*M; /* a screen crop keeps its status bar near the top (Duplex 5189727) */
      // the logo = the largest group plus everything within reach of it, step by step (PACE → HIRE → its rules)
      const kept=new Uint8Array(gc.n+1); kept[G]=1; let grew=true;
      while(grew){ grew=false; for(let g=1;g<=gc.n;g++){ if(kept[g]||!cntG[g]) continue; for(let k=1;k<=gc.n;k++) if(kept[k] && (gap(g,k)<=0.08*M || (cntG[g]>=0.03*cntG[G] && !S.matMockCrop))){ kept[g]=1; grew=true; break; } } } /* in a screen crop a status bar is big enough to pass for logo */
      /* lettering on the artwork's own card is never screen chrome (Poisson Siffleur 5186634: the arched name on the blue square
         of a phone screenshot sat near the picture edge and was dropped; "missing the text") */
      let pb=cardBox; if(panelC>=0){ pb=[w,h,-1,-1]; for(let i=0;i<N;i++) if(idx[i]===panelC){ const x=i%w, y=(i-x)/w; if(x<pb[0])pb[0]=x; if(y<pb[1])pb[1]=y; if(x>pb[2])pb[2]=x; if(y>pb[3])pb[3]=y; } }
      const onCard=g=> pb && gc.x0[g]>=pb[0] && gc.y0[g]>=pb[1] && gc.x1[g]<=pb[2] && gc.y1[g]<=pb[3];
      const drop=new Uint8Array(gc.n+1); let nd=0;
      for(let g=1;g<=gc.n;g++){ if(kept[g] || !cntG[g] || onCard(g)) continue; const nearEdge= gc.x0[g]<edge || gc.y0[g]<edge || gc.x1[g]>w-1-edge || gc.y1[g]>h-1-edge;
        if(nearEdge){ drop[g]=1; nd++; } }
      if(nd){ for(let i=0;i<N;i++) if(lm[i] && drop[gc.lab[i]]){ const v=idx[i]; idx[i]=DROP; cnt[v]--; if(DROP!==TR) cnt[DROP]++; else trN++; } S.chromeDropped=nd; } } }
  S.shadowDropped=0; S.specksDropped=0; S.shadeMerged=null; S.paleSd=[];
  if(!S.cleanup && !S.keepAll){ const isLogo=v=>v!==TR&&v!==bgC&&v!==panelC; let logoN=0; for(let k=0;k<cents.length;k++) if(isLogo(k)) logoN+=cnt[k];
    // Drop shadows and glows: a pale colour close to the page that clings to the letters (grey shadow and white halo of the
    // Dreelside 5167302 jpg). On paper they vanish into the page; on a grey mat they become outlines. Pieces that touch both the
    // page and a letter go to the page; the same colour standing alone (light grey text) or inside a shape (a badge's lettering) stays.
    const pale=bgC>=0? cents.map((c,k)=>isLogo(k) && de2000(c.lab,cents[bgC].lab)<20) : [];
    if(bgC>=0) for(let k=0;k<cents.length;k++){ if(!pale[k] || !cnt[k]) continue;
      // a flat, even colour is a real ink (Burger King's cream bun and outline, 5168479); shadows and glows are graded
      { let s1=0,s2=0,n=0; for(let i=0;i<N;i+=3){ if(idx[i]!==k) continue; const q=i*4, l=rgbToLab(data[q],data[q+1],data[q+2])[0]; s1+=l; s2+=l*l; n++; }
        const sd=n? Math.sqrt(Math.max(0,s2/n-(s1/n)**2)) : 0; (S.paleSd=S.paleSd||[]).push([labHex(cents[k].lab),+sd.toFixed(2)]); if(sd<PALE_FLAT_SD) continue; }
      const cc=components(w,h,i=>idx[i]===k,()=>true), tb=new Float64Array(cc.n+1), tl=new Float64Array(cc.n+1);
      for(let i=0;i<N;i++){ if(idx[i]!==k) continue; const x=i%w, q=cc.lab[i]; for(const j of [x>0?i-1:-1,x<w-1?i+1:-1,i-w,i+w]){ if(j<0||j>=N) continue; const v=idx[j]; if(v===k) continue; if(wasCard && wasCard[j]){ tl[q]++; continue; } /* drawn on the dropped mat-coloured card: lettering, not a halo (Poisson Siffleur) */ if(v===bgC||v===TR||pale[v]) tb[q]++; else if(isLogo(v)) tl[q]++; } }
      const near=de2000(cents[k].lab,cents[bgC].lab)<8, drop=new Uint8Array(cc.n+1); let dn=0; for(let q=1;q<=cc.n;q++){ const t=tb[q]+tl[q]; if(t && ((tl[q]>=0.25*t && tb[q]>=0.15*t) || (near && tb[q]>=0.6*t))){ drop[q]=1; dn+=cc.size[q]; } }
      if(dn>=0.6*cnt[k]){ const all=dn>=0.85*cnt[k]; for(let i=0;i<N;i++) if(idx[i]===k && (all||drop[cc.lab[i]])){ idx[i]=bgC; cnt[k]--; cnt[bgC]++; } S.shadowDropped++; } }
    // Specks: a colour with a sliver of the logo's pixels, scattered in crumbs (pink JPEG specks in a white crest, 5166967)
    for(let k=0;k<cents.length;k++){ if(!isLogo(k) || !cnt[k] || cnt[k]>=0.004*logoN) continue;
      const cc=components(w,h,i=>idx[i]===k,()=>true), up=Math.max(1,S.upscale||1); if(cnt[k]/cc.n >= Math.max(30,9*up*up)) continue;
      const others=cents.map((c,j)=>j).filter(j=>j!==k&&cnt[j]>0);
      for(let i=0;i<N;i++){ if(idx[i]!==k) continue; const q=i*4, l=rgbToLab(data[q],data[q+1],data[q+2]); let bj=others[0], bd=1e9; for(const j of others){ const c=cents[j].lab, dd=(c[0]-l[0])**2+(c[1]-l[1])**2+(c[2]-l[2])**2; if(dd<bd){ bd=dd; bj=j; } } idx[i]=bj; cnt[bj]++; }
      cnt[k]=0; S.specksDropped++; }
    // One ink in two shades: thin lines blend with the page and come out darker than the lettering, an exact mix of the ink
    // and the page in every channel (Martonellas 5167114: gold lines 0.6 × the gold text on black). The designer uses one yarn.
    /* On a transparent page the soft edge of a shape darkens towards black (MPA 5185919: a thin dark-brown rim, 0.4 x the gold,
       round gold bars; it made a second yarn, "blends into multiple colours"). There the rim may be darker, but must stay a sliver. */
    const trPage= bgC<0 && edge[cents.length]>=0.5*edgeN, logoSum=cnt.reduce((s,v,k)=>s+(isLogo(k)?v:0),0);
    if(bgC>=0 || trPage){ const rgb=l=>{ const x=labHex(l); return [1,3,5].map(o=>parseInt(x.slice(o,o+2),16)); }, B= bgC>=0? rgb(cents[bgC].lab) : [0,0,0];
      for(let a=0;a<cents.length;a++) for(let b=0;b<cents.length;b++){ if(a===b||!isLogo(a)||!isLogo(b)||!cnt[a]||!cnt[b]) continue;
        const A=rgb(cents[a].lab), F=rgb(cents[b].lab); if(chromaOf(cents[b].lab)<15) continue; const ks=[];
        if(trPage && cnt[a]>=0.05*logoSum) continue;
        for(let c=0;c<3;c++){ const dF=F[c]-B[c]; if(Math.abs(dF)>=40) ks.push((A[c]-B[c])/dF); else if(Math.abs(A[c]-B[c])>25) ks.push(-1); }
        if(ks.length<2 || Math.min(...ks)<(trPage?0.3:0.45) || Math.max(...ks)>0.92 || Math.max(...ks)-Math.min(...ks)>0.08) continue;
        const [keep,go]= cnt[a]>=cnt[b]? [a,b] : [b,a]; for(let i=0;i<N;i++) if(idx[i]===go) idx[i]=keep; cnt[keep]+=cnt[go]; cnt[go]=0; S.shadeMerged=labHex(cents[go].lab)+" → "+labHex(cents[keep].lab); } } }
    /* A tiny picture blown up many times (Everist 5185969: 188 px wide, x10): half the purple lettering and the thin triangle
       lines are soft edge pixels, a greyish purple between the ink and the page, and became a second, dark yarn that vanished
       on the black mat. A colour lying on the line from the page to an ink, nearer the ink, is that ink. */
    /* on a transparent page the soft edges blend towards the colour hidden under the transparency (Dotyky Harmonie 5187556:
       muted purple text over light pink, x3.9 -> a third, violet yarn: "blends into multiple colours") */
    let Ptr=null; if(bgC<0 && trN>0.2*N){ let r=0,g=0,b=0,n=0; for(let i=0;i<N;i+=7){ if(idx[i]!==TR || data[i*4+3]>8) continue; r+=data[i*4]; g+=data[i*4+1]; b+=data[i*4+2]; n++; } if(n>50) Ptr=rgbToLab(Math.round(r/n),Math.round(g/n),Math.round(b/n)); }
    if(!S.cleanup && !S.keepAll && (bgC>=0 || Ptr) && (S.upscale||1)>=3.5){ const P=bgC>=0? cents[bgC].lab : Ptr, isLg=v=>v!==TR&&v!==bgC&&v!==panelC;
      for(let a=0;a<cents.length;a++){ if(!isLg(a)||!cnt[a]) continue; let best=-1, bd=1e9;
        for(let b=0;b<cents.length;b++){ if(b===a||!isLg(b)||!cnt[b]||cnt[b]<cnt[a]*0.5) continue; const F=cents[b].lab, A=cents[a].lab, v=[F[0]-P[0],F[1]-P[1],F[2]-P[2]], L2=v[0]**2+v[1]**2+v[2]**2; if(L2<400) continue;
          const t=((A[0]-P[0])*v[0]+(A[1]-P[1])*v[1]+(A[2]-P[2])*v[2])/L2, q=[P[0]+t*v[0]-A[0],P[1]+t*v[1]-A[1],P[2]+t*v[2]-A[2]], perp=Math.sqrt(q[0]**2+q[1]**2+q[2]**2)/Math.sqrt(L2);
          if(t>=0.5 && t<=1.05 && perp<0.3 && chromaOf(F)>=15 && perp<bd){ bd=perp; best=b; } }
        if(best>=0){ for(let i=0;i<N;i++) if(idx[i]===a) idx[i]=best; cnt[best]+=cnt[a]; cnt[a]=0; S.shadeMerged=(S.shadeMerged?S.shadeMerged+"; ":"")+labHex(cents[a].lab)+" → "+labHex(cents[best].lab)+" (soft edge)"; } } }
  // A photo backdrop in shades of the page colour (Harvesters Leeds 5176760: a lighter blue sky and figure behind the lettering on
  // a dark blue picture): a colour of the page's hue that runs into the picture edge is backdrop, not logo. The mat is one solid colour.
  S.backdropDropped=0;
  if(bgC>=0 && !S.cleanup && !S.matMockCrop){ /* inside a crop to the drawn mat, what runs to the edge is design (Kyriad K) */ const B=cents[bgC].lab, hu=l=>Math.atan2(l[2],l[1]); if(chromaOf(B)>=15) for(let k=0;k<cents.length;k++){ if(k===bgC||k===panelC||!cnt[k]) continue; const C=cents[k].lab;
      if(chromaOf(C)<15) continue; let dh=Math.abs(hu(C)-hu(B)); if(dh>Math.PI) dh=2*Math.PI-dh; if(dh>0.35 || de2000(C,B)>35) continue;
      let edgeN=0; for(let x=0;x<w;x++){ if(idx[x]===k) edgeN++; if(idx[(h-1)*w+x]===k) edgeN++; } for(let y=0;y<h;y++){ if(idx[y*w]===k) edgeN++; if(idx[y*w+w-1]===k) edgeN++; }
      if(edgeN<0.03*(2*w+2*h)) continue; let bx0=w,by0=h,bx1=-1,by1=-1;
      for(let i=0;i<N;i++) if(idx[i]===k){ idx[i]=bgC; cnt[bgC]++; const x=i%w,y=(i-x)/w; if(x<bx0)bx0=x; if(x>bx1)bx1=x; if(y<by0)by0=y; if(y>by1)by1=y; } cnt[k]=0; S.backdropDropped++;
      } }
  if(S.backdropDropped){ // light bits of the backdrop picture left on their own, away from the logo, go with it
    const M=Math.max(w,h), lm=new Uint8Array(N); for(let i=0;i<N;i++){ const v=idx[i]; lm[i]= v!==TR&&v!==bgC&&v!==panelC?1:0; }
    const gr=morph(lm,w,h,true,Math.max(2,Math.round(0.012*M))), gc=components(w,h,i=>gr[i]===1,()=>true), sz=new Float64Array(gc.n+1); let tot=0;
    for(let i=0;i<N;i++) if(lm[i]){ sz[gc.lab[i]]++; tot++; } let G=1; for(let g=2;g<=gc.n;g++) if(sz[g]>sz[G]) G=g;
    for(let i=0;i<N;i++){ if(!lm[i]) continue; const g=gc.lab[i]; if(g!==G && sz[g]<0.02*tot){ cnt[idx[i]]--; idx[i]=bgC; cnt[bgC]++; } } }
  // Hairlines: thin strokes of a light serif (Beauty Hair Luxury 5168280, gold on cream) blend with the page and
  // fall nearer the page colour, so letters break apart. A page pixel on the line from the page to an ink colour,
  // part-way there and darker than its neighbours on both sides (the middle of a thin line), is ink.
  S.hairlines=0;
  if(bgC>=0 && !S.cleanup && window.HAIRLINES!==false && (S.upscale||1)>=1.3){ /* only enlarged (low-res) artwork blurs hairlines away; on sharp artwork it put bumps on letter edges (Godot & Fils) */ const B=cents[bgC].lab, inks=[]; for(let k=0;k<cents.length;k++){ if(k===bgC||k===panelC||!cnt[k]) continue; const C=cents[k].lab, v=[C[0]-B[0],C[1]-B[1],C[2]-B[2]], L2=v[0]**2+v[1]**2+v[2]**2; if(L2>=900) inks.push([k,v,L2]); }
    if(inks.length){ const t=new Float32Array(N), best=new Int16Array(N).fill(-1);
      for(let i=0;i<N;i++){ const u=idx[i]; if(u===TR||u===panelC) continue; if(u!==bgC){ t[i]=1; continue; } const q=i*4, l=rgbToLab(data[q],data[q+1],data[q+2]);
        for(const [k,v,L2] of inks){ const d=[l[0]-B[0],l[1]-B[1],l[2]-B[2]], tt=(d[0]*v[0]+d[1]*v[1]+d[2]*v[2])/L2; if(tt<0.18) continue; const r=Math.hypot(d[0]-tt*v[0],d[1]-tt*v[1],d[2]-tt*v[2]); if(r>0.3*Math.sqrt(L2)) continue; if(tt>t[i]){ t[i]=tt; best[i]=k; } } }
      // only next to the ink already found: a hairline belongs to a letter; a faint long line elsewhere is a page fold or crop edge (Churrasqueira 5167282)
      const ink=new Uint8Array(N); for(let i=0;i<N;i++) ink[i]= t[i]===1?1:0; const near=morph(ink,w,h,true,Math.max(3,Math.round(0.012*Math.max(w,h))));
      const nearPanel= panelC>=0? morph(Uint8Array.from(idx,v=>v===panelC?1:0),w,h,true,3) : null; // the edge of a card is not a hairline (Churrasqueira 5167282)
      // two passes: strict (a clear ridge, grown through pixels at least 0.3 of the way to the ink) next to the ink;
      // loose (fainter, for a 1 px ring) only where the hairline on its own forms a big ring or frame round the logo
      // (Domaine Pater Noster 5168945). Loose pixels next to letters would put bumps on blurred edges (Cosmedix).
      const pass=(minC,minG)=>{ const add=[]; for(let y=2;y<h-2;y++) for(let x=2;x<w-2;x++){ const i=y*w+x; if(best[i]<0 || (nearPanel&&nearPanel[i])) continue; const v=t[i];
          const rx= v>=t[i-1]&&v>=t[i+1]&&v-Math.min(t[i-2],t[i+2])>minC, ry= v>=t[i-w]&&v>=t[i+w]&&v-Math.min(t[i-2*w],t[i+2*w])>minC; if((rx||ry) && t[i-1]!==1 && t[i+1]!==1 && t[i-w]!==1 && t[i+w]!==1) add.push(i); } /* a seed right against the ink is edge ringing, not a hairline */
        if(add.length>=0.5*N) return null; const on=new Uint8Array(N); for(const i of add) on[i]=1; let front=add.slice();
        for(let it=0;it<3&&front.length;it++){ const nx=[]; for(const i of front) for(const j of [i-1,i+1,i-w,i+w,i-w-1,i-w+1,i+w-1,i+w+1]){ if(j<0||j>=N||on[j]||best[j]<0||t[j]<minG) continue; on[j]=1; nx.push(j); } add.push(...nx); front=nx; }
        return {add,on}; };
      const st=pass(0.08,0.3), lo=pass(0.06,0.22), take=new Uint8Array(N);
      if(st) for(const i of st.add) if(near[i]) take[i]=1;
      if(lo){ const jg=morph(lo.on,w,h,true,3), hc=components(w,h,i=>jg[i]===1,()=>true), big=new Uint8Array(hc.n+1);
        for(let q=1;q<=hc.n;q++) if(hc.x1[q]-hc.x0[q]>=0.3*w && hc.y1[q]-hc.y0[q]>=0.3*h) big[q]=1;
        for(const i of lo.add) if(big[hc.lab[i]]) take[i]=1; }
      let nAdd=0; for(let i=0;i<N;i++){ if(!take[i]) continue; const k=best[i]; idx[i]=k; cnt[k]++; cnt[bgC]--; nAdd++; } S.hairlines=nAdd; } }
  /* A page-coloured disc that pokes out of the logo (Roneford 5188220: the white "EST SINCE 1978" disc on the edge of the blue
     circle, open to the white page at the bottom) went to the mat with the page. When the order lists a light colour, a pocket
     of page inside the logo whose ink edge is a circle arc becomes that whole circle, drawn in its own colour. */
  S.discFilled=0;
  if(bgC>=0 && !S.cleanup && S.orderLogo && S.logoYarn==="set" && cents[bgC].lab[0]>85){ const pl=pal(), light=S.logoSet.map(l=>yarnBy(pl,l)).filter(y=>y && de2000(y.lab,cents[bgC].lab)<22);
    if(light.length){ const ink=i=>idx[i]!==bgC && idx[i]!==TR && idx[i]!==panelC;
      /* convex hull of the ink, as left/right extents per row */
      const hl=new Int32Array(h).fill(-1), hr=new Int32Array(h).fill(-1); const pts=[]; for(let y=0;y<h;y+=2){ let a=-1,b=-1; for(let x=0;x<w;x++) if(ink(y*w+x)){ if(a<0)a=x; b=x; } if(a>=0){ pts.push([a,y]); pts.push([b,y]); } }
      pts.sort((a,b)=>a[0]-b[0]||a[1]-b[1]); const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]), lo=[],up=[];
      for(const q of pts){ while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],q)<=0) lo.pop(); lo.push(q); } for(let i=pts.length-1;i>=0;i--){ const q=pts[i]; while(up.length>=2&&cr(up[up.length-2],up[up.length-1],q)<=0) up.pop(); up.push(q); }
      const hull=lo.slice(0,-1).concat(up.slice(0,-1)), inHull=(x,y)=>{ for(let i=0;i<hull.length;i++){ const a=hull[i], b=hull[(i+1)%hull.length]; if(cr(a,b,[x,y])<0) return false; } return true; };
      if(hull.length>=3){ const pc=components(w,h,i=>idx[i]===bgC && inHull(i%w,(i-i%w)/w),()=>true);
        for(let q=1;q<=pc.n;q++){ if(pc.size[q]<0.004*N || pc.size[q]>0.2*N) continue;
          /* the pocket's edge against ink, and a circle through it */
          const ex=[],ey=[],ev=[]; let edgeAll=0; const nb={};
          for(let y=pc.y0[q];y<=pc.y1[q];y++) for(let x=pc.x0[q];x<=pc.x1[q];x++){ const i=y*w+x; if(pc.lab[i]!==q) continue; let onEdge=false, iv=-1;
            for(const j of [x>0?i-1:-1,x<w-1?i+1:-1,y>0?i-w:-1,y<h-1?i+w:-1]){ if(j<0||pc.lab[j]===q) continue; onEdge=true; if(ink(j)) iv=idx[j]; }
            if(onEdge){ edgeAll++; if(iv>=0){ ex.push(x); ey.push(y); ev.push(iv); nb[iv]=(nb[iv]||0)+1; } } }
          /* the rim is the colour around it (the blue circle), not the lettering inside the disc */
          const rimV=+Object.entries(nb).sort((a,b)=>b[1]-a[1])[0]?.[0]; const bx=[],by=[]; for(let k=0;k<ex.length;k++) if(ev[k]===rimV){ bx.push(ex[k]); by.push(ey[k]); }
          /* the rim's share of the pocket's own outline (the lettering inside does not count) */
          let inner=0; for(let k=0;k<ex.length;k++) if(ev[k]!==rimV) inner++; edgeAll-=inner;
          /* a letter's counter (the R of ABRS) is closed all round; the disc is open to the page where it pokes out */
          if(edgeAll-bx.length<0.04*edgeAll) continue;
          if(bx.length<40 || bx.length<0.55*edgeAll) continue;
          /* least-squares circle (Kasa), refitted twice without the points far off it (the outer edge of the blue circle where
             the disc breaks through it) */
          const fit=(X,Y)=>{ let mx=0,my=0; for(let k=0;k<X.length;k++){ mx+=X[k]; my+=Y[k]; } mx/=X.length; my/=Y.length; let suu=0,svv=0,suv=0,suuu=0,svvv=0,suvv=0,svuu=0;
            for(let k=0;k<X.length;k++){ const u=X[k]-mx, v=Y[k]-my; suu+=u*u; svv+=v*v; suv+=u*v; suuu+=u*u*u; svvv+=v*v*v; suvv+=u*v*v; svuu+=v*u*u; }
            const det=suu*svv-suv*suv; if(Math.abs(det)<1e-6) return null; const b1=0.5*(suuu+suvv), b2=0.5*(svvv+svuu), uc=(b1*svv-b2*suv)/det, vc=(suu*b2-suv*b1)/det;
            return {cx:uc+mx, cy:vc+my, r:Math.sqrt(uc*uc+vc*vc+(suu+svv)/X.length)}; };
          let X=bx, Y=by, C=fit(X,Y); const tolS=[0.3,0.15,0.08]; for(let it=0;it<3 && C;it++){ const X2=[],Y2=[]; for(let k=0;k<bx.length;k++) if(Math.abs(Math.hypot(bx[k]-C.cx,by[k]-C.cy)-C.r)<tolS[it]*C.r){ X2.push(bx[k]); Y2.push(by[k]); } if(X2.length<40) { C=null; break; } X=X2; Y=Y2; C=fit(X,Y); }
          if(!C || X.length<0.45*bx.length) continue; const cx=C.cx, cy=C.cy, r=C.r;
          let res=0; for(let k=0;k<X.length;k++) res+=Math.abs(Math.hypot(X[k]-cx,Y[k]-cy)-r); res/=X.length;
          if(!(r>4) || res>0.06*r || Math.PI*r*r>0.25*N) continue;
          /* the pocket is the inside of that circle (a gap outside a big round shape fits its arc too) */
          { let inC=0; for(let y=pc.y0[q];y<=pc.y1[q];y++) for(let x=pc.x0[q];x<=pc.x1[q];x++) if(pc.lab[y*w+x]===q && Math.hypot(x-cx,y-cy)<=r*1.02) inC++; if(inC<0.85*pc.size[q]) continue; }
          /* draw the whole disc in a colour of its own (a copy of the page colour; the order's light yarn takes it later) */
          const nk=cents.length; cents.push({lab:cents[bgC].lab.slice()}); const c2=new Float64Array(cents.length); c2.set(cnt); cnt=c2;
          for(let y=Math.max(0,Math.floor(cy-r));y<=Math.min(h-1,Math.ceil(cy+r));y++) for(let x=Math.max(0,Math.floor(cx-r));x<=Math.min(w-1,Math.ceil(cx+r));x++){ if(Math.hypot(x-cx,y-cy)>r) continue; const i=y*w+x; if(idx[i]!==bgC) continue; idx[i]=nk; cnt[nk]++; cnt[bgC]--; }
          S.discFilled++; } } } }
  /* small pieces of one colour wrapped round letters of another (The Harbour Inn 5190866: beige rims round the white lettering of a
     jpeg, too thick for the rim step; "text blends into multiple colours"): a piece that mostly touches another ink colour and is
     a small part of its own colour is that letter's edge; each pixel goes to the nearer of the letter and the page */
  S.hugMoved=0;
  if(cents.length>=3 && bgC>=0 && !S.cleanup){ const cntK=new Float64Array(cents.length); for(let i=0;i<w*h;i++) if(idx[i]<cents.length) cntK[idx[i]]++;
    const pg=bgC;
    for(let k=0;k<cents.length;k++){ if(k===pg || !cntK[k]) continue; const cc=components(w,h,i=>idx[i]===k,()=>true); if(cc.n<2) continue;
      const touch=new Map(), hug=new Float64Array(cc.n+1);
      for(let i=0;i<w*h;i++){ const q=cc.lab[i]; if(!q) continue; const x=i%w; let tj=-1;
        for(const j of [x>0?i-1:-1,x<w-1?i+1:-1,i-w,i+w]){ if(j<0||j>=w*h) continue; const v=idx[j]; if(v===k||v===pg||v>=cents.length) continue; tj=v; }
        if(tj>=0){ hug[q]++; let m=touch.get(q); if(!m){ m=new Map(); touch.set(q,m); } m.set(tj,(m.get(tj)||0)+1); } }
      for(let q=1;q<=cc.n;q++){ if(cc.size[q]>0.02*cntK[k] || hug[q]<0.12*cc.size[q]) continue; const m=touch.get(q); if(!m) continue; const j=[...m.entries()].sort((a,b)=>b[1]-a[1])[0][0];
        const A=cents[j].lab, B=cents[pg].lab, Lk=cents[k].lab[0]; if(!(Lk>Math.min(A[0],B[0])+5 && Lk<Math.max(A[0],B[0])-5)) continue; { const C=cents[k].lab, v=[B[0]-A[0],B[1]-A[1],B[2]-A[2]], L2=v[0]**2+v[1]**2+v[2]**2, t=Math.max(0,Math.min(1,((C[0]-A[0])*v[0]+(C[1]-A[1])*v[1]+(C[2]-A[2])*v[2])/(L2||1))); if(Math.hypot(A[0]+t*v[0]-C[0],A[1]+t*v[1]-C[1],A[2]+t*v[2]-C[2])>18) continue; } /* and a mix of them in colour: Vossia's yellow dots inside the black circle are not */ /* a blur rim lies between the letter and the page in lightness; Amaranta's navy shading is as dark as the page */
        for(let y=cc.y0[q];y<=cc.y1[q];y++) for(let x=cc.x0[q];x<=cc.x1[q];x++){ const i=y*w+x; if(cc.lab[i]!==q) continue; const pp=i*4, l=rgbToLab(data[pp],data[pp+1],data[pp+2]);
          idx[i]= ((l[0]-A[0])**2+(l[1]-A[1])**2+(l[2]-A[2])**2) <= ((l[0]-B[0])**2+(l[1]-B[1])**2+(l[2]-B[2])**2) ? j : pg; S.hugMoved++; } } } }
  // The order names the page colour as a logo colour (C01 White on a white page) but no artwork colour is that colour:
  // the white is the figure's own fill, e.g. the lamb's body inside its outline (Domaine Pater Noster 5168945). Page areas
  // enclosed by the ink, big and holding few pieces of ink, become that colour; letter counters and the disc inside a
  // ring of lettering (many pieces inside) stay mat.
  S.figureFills=0;
  // Also a cartoon on white paper for a coloured mat with no order colours (Gatu fame ceo? 5179385: the granny's white hair and
  // apron outlined in black on a grey mat): big, irregular white areas inside the drawing stay white, as the designer did.
  const cartoon= bgC>=0 && !S.cleanup && !S.orderLogo && S.bgOrder && cents[bgC].lab[0]>85 && chromaOf(cents[bgC].lab)<8 && (()=>{ const m=yarnBy(pal(),S.bgOrder); return m && de2000(m.lab,cents[bgC].lab)>15; })() && (()=>{ let tot=0,n=0; for(let k=0;k<cents.length;k++) if(k!==bgC&&k!==panelC) tot+=cnt[k]; for(let k=0;k<cents.length;k++) if(k!==bgC&&k!==panelC&&cnt[k]>=0.005*tot) n++; return n>=5; })(); /* an illustration in many colours, not a two-or-three colour logo (Do Laundry's O stays mat) */
  if(bgC>=0 && !S.cleanup && (S.orderLogo || cartoon)){ const pl=pal(), ys=(S.logoYarn==="set"?S.logoSet:[S.logoYarn]).map(l=>yarnBy(pl,l)).filter(Boolean), pageY= cartoon? nearestYarn(pl,cents[bgC].lab).yarn : ys.length>=2? ys.find(y=>de2000(y.lab,cents[bgC].lab)<10) : null; // with one order colour, a page-like yarn is just the logo colour (Beauty Hair Luxury: 400 Cloud Grey)
    if(pageY && !cents.some((c,k)=>k!==bgC&&k!==panelC&&cnt[k]&&de2000(c.lab,pageY.lab)<10)){
      const pc=components(w,h,i=>idx[i]===bgC,()=>true), edgeC=new Uint8Array(pc.n+1);
      for(let x=0;x<w;x++){ edgeC[pc.lab[x]]=1; edgeC[pc.lab[(h-1)*w+x]]=1; } for(let y=0;y<h;y++){ edgeC[pc.lab[y*w]]=1; edgeC[pc.lab[y*w+w-1]]=1; }
      const fillQ=[];
      for(let q=1;q<=pc.n;q++){ if(edgeC[q] || pc.size[q]<0.01*N || pc.size[q]>0.25*N) continue; // letter counters are smaller (the big D of Domaine: 0.2%; the lamb: 3%)
        const x0=pc.x0[q]-1,y0=pc.y0[q]-1,x1=pc.x1[q]+1,y1=pc.y1[q]+1; if(x0<0||y0<0||x1>=w||y1>=h) continue; const W=x1-x0+1,H=y1-y0+1, seen=new Uint8Array(W*H), st=[0]; seen[0]=1;
        while(st.length){ const j=st.pop(), x=j%W, y=(j-x)/W; for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const xx=x+dx,yy=y+dy; if(xx<0||yy<0||xx>=W||yy>=H) continue; const r=yy*W+xx; if(seen[r]) continue; if(pc.lab[(y0+yy)*w+x0+xx]===q) continue; seen[r]=1; st.push(r); } }
        const hole=new Uint8Array(W*H); for(let y=0;y<H;y++) for(let x=0;x<W;x++){ const r=y*W+x; if(!seen[r] && pc.lab[(y0+y)*w+x0+x]!==q) hole[r]=1; }
        let holes=0; { const hs=new Uint8Array(W*H); for(let r=0;r<W*H;r++){ if(!hole[r]||hs[r]) continue; holes++; const st2=[r]; hs[r]=1; while(st2.length){ const j=st2.pop(), x=j%W; for(const k of [x>0?j-1:-1,x<W-1?j+1:-1,j-W,j+W]){ if(k<0||k>=W*H||!hole[k]||hs[k]) continue; hs[k]=1; st2.push(k); } } } }
        if(holes>20) continue;
        if(cartoon){ // irregular (hair, apron, a sheep's fleece), not a round disc or a box inside a ring
          const L=[],R=[]; for(let y=pc.y0[q];y<=pc.y1[q];y++){ let a=-1,b=-1; for(let x=pc.x0[q];x<=pc.x1[q];x++) if(pc.lab[y*w+x]===q){ if(a<0)a=x; b=x; } if(a>=0){ L.push([a,y]); R.push([b+1,y]); } }
          const pts=L.concat(R.reverse()), cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]); pts.sort((a,b)=>a[0]-b[0]||a[1]-b[1]); const lo=[],up=[];
          for(const p of pts){ while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0) lo.pop(); lo.push(p); } for(let i=pts.length-1;i>=0;i--){ const p=pts[i]; while(up.length>=2&&cr(up[up.length-2],up[up.length-1],p)<=0) up.pop(); up.push(p); }
          const hull=lo.slice(0,-1).concat(up.slice(0,-1)); let A=0; for(let i=0;i<hull.length;i++){ const a=hull[i], b=hull[(i+1)%hull.length]; A+=a[0]*b[1]-b[0]*a[1]; } A=Math.abs(A)/2;
          if(!(A>0) || pc.size[q]/A>=0.88) continue; }
        fillQ.push(q); }
      if(fillQ.length){ const nk=cents.length, set=new Set(fillQ); cents.push({lab:pageY.lab.slice()}); cnt=Float64Array.from([...cnt,0]);
        for(let i=0;i<N;i++) if(idx[i]===bgC && set.has(pc.lab[i])){ idx[i]=nk; cnt[nk]++; cnt[bgC]--; } S.figureFills=fillQ.length; } } }
  // "Remove the text INVESTMENTS": find lines of letters (shapes side by side of similar height) and take out the one whose
  // letter count matches the word (Ergeny 5169389). Only a clear, single match is removed.
  S.wordRemoved=null;
  if(S.removeWord && !S.cleanup){ const n=S.removeWord.replace(/[^A-Za-zÀ-ÿ0-9]/g,"").length, DROP= bgC>=0? bgC : TR, isL=i=>{ const v=idx[i]; return v!==TR&&v!==bgC&&v!==panelC; };
    const cc=components(w,h,isL,()=>true), items=[]; for(let q=1;q<=cc.n;q++){ const hh=cc.y1[q]-cc.y0[q]+1; if(cc.size[q]>=20) items.push({q,x0:cc.x0[q],x1:cc.x1[q],y0:cc.y0[q],y1:cc.y1[q],h:hh,cy:(cc.y0[q]+cc.y1[q])/2}); }
    const big=items.filter(o=>o.h>=0.02*h).sort((a,b)=>a.x0-b.x0), lines=[];
    for(const o of big){ let L=lines.find(l=>Math.abs(l.cy-o.cy)<0.35*l.h && o.h<1.6*l.h && o.h>0.45*l.h && o.x0-l.x1<1.6*l.h); if(!L){ L={cy:o.cy,h:o.h,x0:o.x0,x1:o.x1,y0:o.y0,y1:o.y1,qs:[]}; lines.push(L); } L.qs.push(o.q); L.x1=Math.max(L.x1,o.x1); L.y0=Math.min(L.y0,o.y0); L.y1=Math.max(L.y1,o.y1); L.h=Math.max(L.h,o.h*0.5+L.h*0.5); }
    const cand=lines.filter(l=>l.qs.length>=3 && Math.abs(l.qs.length-n)<=Math.max(1,Math.round(0.12*n))).sort((a,b)=>Math.abs(a.qs.length-n)-Math.abs(b.qs.length-n));
    const logoPx=items.reduce((a,o)=>a+cc.size[o.q],0);
    if(cand.length && (cand.length===1 || Math.abs(cand[0].qs.length-n)<Math.abs(cand[1].qs.length-n)) && lines.filter(l=>l.qs.length>=3).length>=1 && big.length>cand[0].qs.length){
      const L=cand[0], kill=new Set(L.qs); for(const o of items){ if(o.x0>=L.x0-2 && o.x1<=L.x1+2 && o.y0>=L.y0-0.5*(L.y1-L.y0) && o.y1<=L.y1+2) kill.add(o.q); } // dots and accents of that line
      let px=0; for(let i=0;i<N;i++) if(isL(i) && kill.has(cc.lab[i])) px++;
      if(px<0.6*logoPx){ const pad=Math.round(0.3*(L.y1-L.y0+1)), X0=Math.max(0,L.x0-pad), X1=Math.min(w-1,L.x1+pad), Y0=Math.max(0,L.y0-pad), Y1=Math.min(h-1,L.y1+pad);
        // the line's own pieces, and any crumbs of it inside its box (edge pixels of the letters left as specks: Winterplateau 5175945)
        const mv={};
        for(let i=0;i<N;i++){ if(!isL(i)) continue; const x=i%w, y=(i-x)/w, inBox=x>=X0&&x<=X1&&y>=Y0&&y<=Y1; if(!kill.has(cc.lab[i]) && !(inBox && cc.size[cc.lab[i]]<20)) continue; const v=idx[i]; mv[v]=(mv[v]||0)+1; idx[i]=DROP; cnt[v]--; if(DROP!==TR) cnt[DROP]++; else trN++; }
        S.wordRemoved=S.removeWord+" ("+L.qs.length+" letters)";
        /* "INSTEAD OF "BIBBIENA" PUT "CORTONA"" (Bricook 5185983): the new word is set in a bold sans in the old line's place,
           same letter height, same colour, same centre. The designer retyped it; the font is the nearest we have. */
        if(S.replaceWith){ const col=+Object.entries(mv).sort((a,b)=>b[1]-a[1])[0][0], capH=L.y1-L.y0+1, cv=document.createElement("canvas"); cv.width=w; cv.height=h; const g=cv.getContext("2d");
          const up=/^[^a-z]*$/.test(S.replaceWith), FF='bold 100px "Arial Black", Arial, Helvetica, sans-serif'; g.font=FF; const mH=g.measureText(up?"H":"x").actualBoundingBoxAscent||72, fs=100*capH/mH;
          g.font=FF.replace("100px",fs.toFixed(1)+"px"); const tw=g.measureText(S.replaceWith).width, oldW=L.x1-L.x0+1, sx=Math.min(1,1.25*oldW/tw), cx=(L.x0+L.x1)/2;
          g.save(); g.translate(cx,L.y1+1); g.scale(sx,1); g.textAlign="center"; g.textBaseline="alphabetic"; g.fillStyle="#000"; g.fillText(S.replaceWith,0,0); g.restore();
          const td=g.getImageData(0,0,w,h).data; let put=0; for(let i=0;i<N;i++) if(td[i*4+3]>=128){ const v=idx[i]; if(v===col) continue; if(v===TR) trN--; else cnt[v]--; idx[i]=col; cnt[col]++; put++; }
          if(put) S.wordRemoved+=", \u201c"+S.replaceWith+"\u201d set in its place"; } } } }
  if(cents.some((c,k)=>!cnt[k] && k!==bgC && k!==panelC)){ // emptied colours leave the list (no empty layers)
    const map=new Int32Array(cents.length).fill(-1), nc=[], nn=[]; cents.forEach((c,k)=>{ if(cnt[k]||k===bgC||k===panelC){ map[k]=nc.length; nc.push(c); nn.push(cnt[k]); } });
    for(let i=0;i<N;i++){ const v=idx[i]; if(v!==TR) idx[i]=map[v]; } bgC= bgC>=0? map[bgC] : -1; panelC= panelC>=0? map[panelC] : -1; cents=nc; cnt=Float64Array.from(nn); }
  const p=pal();
  S.clusters=cents.map((c,k)=>{ const m=nearestYarn(p,c.lab); return {lab:c.lab, hex:labHex(c.lab), count:cnt[k], yarn:m.yarn.label, de:m.de, bg:k===bgC||k===panelC, panel:k===panelC, grad:c.grad||null}; });
  S.idx=idx; S.work={w,h}; S.trN=trN;
  separateYarns(); applyLogoYarn(); decideBg(); decidePanel(); fillYarnSelects();
  // Printed styles (Classic Impression) keep photographic artwork as an image, like the designers do;
  // a plain backdrop is cut away, a full picture (sky, scene) fills the whole mat.
  if(!S.photoUser){ const ph=!S.cleanup && (reqPhoto() || autoPhoto());
    S.photo=ph; const cb=$("photoMode"); if(cb) cb.checked=ph; }
  S.photoFit= bgC>=0 && S.bgFlat>0.7 ? "cut" : "bleed";
  contrastSwap(); computeBBox(); renderYarnMap(); retrace();
}
const PHOTO_RESID=0.42, PALE_FLAT_SD=0;
// A printed style keeps photographic artwork as a photo, unless the order names logo yarns: then it is a logo to redraw
// in those yarns, however soft the file is (Ferryman 5158667 came out as a cropped photo).
/* "please use photorealistic for the artwork" on a clean logo (Sauna X 5188114): the designer drew it as vector and the photo
   copy was rejected as "a raster image rather than a vector graphic". A photo request applies to artwork that is photo-like. */
function reqPhoto(){ return !!S.photoReq && (S.resid||0)>0.4*PHOTO_RESID; }
function autoPhoto(){ return STYLES[S.style].print && S.resid>PHOTO_RESID && !S.orderLogo; }
/* Order logo colours that include the mat colour plus one more (MTL: mat C45, logo "C45 + C47"), on artwork that sits on a
   backdrop of that other colour: designers keep the backdrop as an inner panel in it and draw the logo in the mat colour. */
function decidePanel(){ S.innerPanel=null; const p=pal();
  if(S.logoYarn!=="set" || !S.logoSet.includes(S.bg)) return; const others=S.logoSet.filter(l=>l!==S.bg); if(others.length!==1) return;
  const Y=yarnBy(p,others[0]), a=S.clusters.find(c=>c.panel)||S.clusters.find(c=>c.bg); if(!Y||!a) return;
  if(de2000(a.lab,Y.lab)<20){ S.innerPanel=Y.label; S.bgNote=(S.bgNote?S.bgNote+" ":"")+"Artwork backdrop kept as an inner panel in "+Y.label+" (order lists it with the mat colour)."; }
}

const MIN_STROKE_MM=4.5; // designers draw thin lines at about 4-5 mm (BQS outline, Buon Natale snowflakes 5167746: ~4 mm)
function smoothMask(m,w,h,r){ if(r<1) return; const N=w*h; let a=new Float32Array(N), b=new Float32Array(N); for(let i=0;i<N;i++) a[i]=m[i];
  for(let pass=0;pass<2;pass++){
    for(let y=0;y<h;y++){ let acc=0; const o=y*w; for(let x=-r;x<=r;x++) acc+=a[o+Math.min(w-1,Math.max(0,x))];
      for(let x=0;x<w;x++){ b[o+x]=acc/(2*r+1); acc+=a[o+Math.min(w-1,x+r+1)]-a[o+Math.max(0,x-r)]; } }
    for(let x=0;x<w;x++){ let acc=0; for(let y=-r;y<=r;y++) acc+=b[Math.min(h-1,Math.max(0,y))*w+x];
      for(let y=0;y<h;y++){ a[y*w+x]=acc/(2*r+1); acc+=b[Math.min(h-1,y+r+1)*w+x]-b[Math.max(0,y-r)*w+x]; } } }
  for(let i=0;i<N;i++) m[i]=a[i]>=0.5?1:0; }

/* Monoline strokes (an outline ring, script lettering, a rule): the customer's file gives them ripples and lumps, the
   designer draws one smooth line of even width (BQS outline, Maison Adeline script). Find components that are long and
   of nearly constant width, thin them to a centre line, and draw that line back at one width, then smooth the edge. */
function evenStrokes(m,w,h,rMin){
  const N=w*h, dt=chamfer(m,w,h), cc=components(w,h,i=>m[i]===1,()=>true), n=cc.n; if(!n) return 0;
  const widths=Array.from({length:n+1},()=>[]);
  for(let y=1;y<h-1;y++) for(let x=1;x<w-1;x++){ const i=y*w+x, v=dt[i]; if(!v) continue;
    if(dt[i-1]>v||dt[i+1]>v||dt[i-w]>v||dt[i+w]>v||dt[i-w-1]>v||dt[i-w+1]>v||dt[i+w-1]>v||dt[i+w+1]>v) continue; widths[cc.lab[i]].push(v); }
  const maxDim=Math.max(w,h); let done=0;
  for(let k=1;k<=n;k++){ const ws=widths[k]; if(ws.length<30 || cc.size[k]<200) continue; ws.sort((a,b)=>a-b);
    const q=f=>ws[Math.min(ws.length-1,Math.floor(f*ws.length))], med=q(0.5), p15=q(0.15), p85=q(0.85);
    if(med<1.2 || 2*med>0.035*maxDim) continue;                 // a thin stroke, not a solid shape
    if(p85>1.55*Math.max(p15,1)) continue;                      // nearly even width along its length
    if(cc.size[k]/((2*med)*(2*med))<12) continue;               // long, not a dot or a short dash
    if(cc.size[k] > 0.5*(cc.x1[k]-cc.x0[k]+1)*(cc.y1[k]-cc.y0[k]+1)) continue; // a straight bar keeps its square ends
    const x0=Math.max(0,cc.x0[k]-2), y0=Math.max(0,cc.y0[k]-2), x1=Math.min(w-1,cc.x1[k]+2), y1=Math.min(h-1,cc.y1[k]+2), bw=x1-x0+1, bh=y1-y0+1;
    const R=Math.max(med,rMin), pad=Math.ceil(R)+3, X0=Math.max(0,x0-pad), Y0=Math.max(0,y0-pad), X1=Math.min(w-1,x1+pad), Y1=Math.min(h-1,y1+pad), BW=X1-X0+1, BH=Y1-Y0+1;
    // centre line: Zhang–Suen thinning of this component
    const sk=new Uint8Array(BW*BH); for(let y=Y0;y<=Y1;y++) for(let x=X0;x<=X1;x++){ const i=y*w+x; if(cc.lab[i]===k) sk[(y-Y0)*BW+(x-X0)]=1; }
    let changed=true, it=0; const del=[];
    while(changed && it<200){ changed=false; it++;
      for(let pass=0;pass<2;pass++){ del.length=0;
        for(let y=1;y<BH-1;y++) for(let x=1;x<BW-1;x++){ const i=y*BW+x; if(!sk[i]) continue;
          const P2=sk[i-BW],P3=sk[i-BW+1],P4=sk[i+1],P5=sk[i+BW+1],P6=sk[i+BW],P7=sk[i+BW-1],P8=sk[i-1],P9=sk[i-BW-1];
          const B=P2+P3+P4+P5+P6+P7+P8+P9; if(B<2||B>6) continue;
          const A=(!P2&&P3)+(!P3&&P4)+(!P4&&P5)+(!P5&&P6)+(!P6&&P7)+(!P7&&P8)+(!P8&&P9)+(!P9&&P2); if(A!==1) continue;
          if(pass===0){ if(P2&&P4&&P6) continue; if(P4&&P6&&P8) continue; } else { if(P2&&P4&&P8) continue; if(P2&&P6&&P8) continue; }
          del.push(i); }
        if(del.length){ changed=true; for(const i of del) sk[i]=0; } } }
    /* prune short side branches of the centre line: thinning runs a spur out to each corner of a slanted cut end, and the round pen
       drawn along it put a knob on both ends of the Elis "s" (5191434) */
    if(window.SPUR_PRUNE!==false) for(let rep=0;rep<2;rep++){ const nb=j=>sk[j-BW-1]+sk[j-BW]+sk[j-BW+1]+sk[j-1]+sk[j+1]+sk[j+BW-1]+sk[j+BW]+sk[j+BW+1]; const cut=[];
      for(let y=1;y<BH-1;y++) for(let x=1;x<BW-1;x++){ const i0=y*BW+x; if(!sk[i0] || nb(i0)!==1) continue;
        const path=[i0], seen=new Set([i0]); let cur=i0, hit=false;
        while(path.length<=2*R+2){ let nx=-1,cnt=0; for(const o of [-BW-1,-BW,-BW+1,-1,1,BW-1,BW,BW+1]){ const j=cur+o; if(j<0||j>=BW*BH||!sk[j]||seen.has(j)) continue; cnt++; nx=j; }
          if(cnt!==1){ break; } if(nb(nx)>=3){ hit=true; break; } path.push(nx); seen.add(nx); cur=nx; }
        if(hit && path.length<=1.5*R+1) cut.push(...path); }
      if(!cut.length) break; for(const j of cut) sk[j]=0; }
    // draw the centre line back at one width, then soften the edge (blur and threshold) so it comes out smooth
    const out=new Float32Array(BW*BH), Ri=Math.ceil(R), R2=R*R, disc=[]; for(let dy=-Ri;dy<=Ri;dy++) for(let dx=-Ri;dx<=Ri;dx++) if(dx*dx+dy*dy<=R2) disc.push(dy*BW+dx);
    for(let y=0;y<BH;y++) for(let x=0;x<BW;x++){ const i=y*BW+x; if(!sk[i]) continue; if(x<Ri||y<Ri||x>=BW-Ri||y>=BH-Ri){ for(let dy=-Ri;dy<=Ri;dy++) for(let dx=-Ri;dx<=Ri;dx++){ if(dx*dx+dy*dy>R2) continue; const X=x+dx,Y=y+dy; if(X>=0&&Y>=0&&X<BW&&Y<BH) out[Y*BW+X]=1; } } else for(const d of disc) out[i+d]=1; }
    const rad=Math.max(1,Math.round(R*0.6)); let a=out;
    for(let pass=0;pass<2;pass++){ const t=new Float32Array(BW*BH), u=new Float32Array(BW*BH);
      for(let y=0;y<BH;y++){ let acc=0; const o=y*BW; for(let x=-rad;x<BW;x++){ if(x+rad<BW) acc+=a[o+x+rad]; if(x-rad-1>=0) acc-=a[o+x-rad-1]; if(x>=0) t[o+x]=acc/(2*rad+1); } }
      for(let x=0;x<BW;x++){ let acc=0; for(let y=-rad;y<BH;y++){ if(y+rad<BH) acc+=t[(y+rad)*BW+x]; if(y-rad-1>=0) acc-=t[(y-rad-1)*BW+x]; if(y>=0) u[y*BW+x]=acc/(2*rad+1); } }
      a=u; }
    // keep parts of the old shape that the new line misses by more than a ripple (corners, spurs), so no gaps open up
    const nm=new Uint8Array(BW*BH); for(let j=0;j<BW*BH;j++) nm[j]=a[j]>=0.5?0:1; const far=chamfer(nm,BW,BH);
    // ...together with the old pixels joining them to the new line: kept alone, a square corner sits apart from the rounded end
    // with a hairline gap and comes out as a separate object (Padeldom 5168494, I Ur och Skur 5168504)
    const keepOld=new Uint8Array(BW*BH); for(let y=Y0;y<=Y1;y++) for(let x=X0;x<=X1;x++){ const j=(y-Y0)*BW+(x-X0); if(cc.lab[y*w+x]===k && far[j]>=2.5) keepOld[j]=1; }
    { // only pieces that do not already touch the new line are joined; the rest of the old edge keeps its ripples out
      const kc=components(BW,BH,j=>keepOld[j]===1,()=>true), touch=new Uint8Array(kc.n+1);
      for(let j=0;j<BW*BH;j++){ if(!keepOld[j]) continue; const x=j%BW; for(const q of [x>0?j-1:-1,x<BW-1?j+1:-1,j-BW,j+BW]) if(q>=0&&q<BW*BH&&a[q]>=0.5){ touch[kc.lab[j]]=1; break; } }
      const grow=new Uint8Array(BW*BH); for(let j=0;j<BW*BH;j++) if(keepOld[j]&&!touch[kc.lab[j]]) grow[j]=1;
      for(let it=0;it<4;it++){ const add=[]; for(let y=Y0+1;y<Y1;y++) for(let x=X0+1;x<X1;x++){ const j=(y-Y0)*BW+(x-X0); if(grow[j]||keepOld[j]||cc.lab[y*w+x]!==k) continue; if(grow[j-1]||grow[j+1]||grow[j-BW]||grow[j+BW]) add.push(j); } for(const j of add){ grow[j]=1; keepOld[j]=1; } } }
    /* the new line may smooth ripples and reach the minimum width, but never bulge past the old shape by more than that
       (the round pen past the slanted ends of the Elis "s", 5191434) */
    let outD=null, lim=1e9; if(window.SPUR_PRUNE!==false){ const inv=new Uint8Array(BW*BH); for(let y=Y0;y<=Y1;y++) for(let x=X0;x<=X1;x++){ const j=(y-Y0)*BW+(x-X0); if(cc.lab[y*w+x]!==k) inv[j]=1; } outD=chamfer(inv,BW,BH); lim=(R-med)+Math.max(1.5,0.3*R); }
    for(let y=Y0;y<=Y1;y++) for(let x=X0;x<=X1;x++){ const i=y*w+x, j=(y-Y0)*BW+(x-X0); const old=cc.lab[i]===k; if(old) m[i]=0; if((a[j]>=0.5 && (!outD || outD[j]<=lim)) || keepOld[j]) m[i]=1; }
    done++; }
  return done;
}
function smallSymbols(m,w,h,maxPx){ // small rings holding a mark (®, ©)
  const cc=components(w,h,i=>m[i]===1,()=>true), out=[]; if(cc.n>4000) return null;
  for(let k=1;k<=cc.n;k++){ const x0=cc.x0[k],y0=cc.y0[k],x1=cc.x1[k],y1=cc.y1[k], bw=x1-x0+1, bh=y1-y0+1; if(Math.max(bw,bh)>maxPx || Math.max(bw,bh)<6 || cc.size[k]<20) continue;
    // a ring with a mark inside it (®, ©): another piece of this colour sits within its box. Letters of a word are left alone.
    let nested=0; for(let y=y0;y<=y1&&!nested;y++) for(let x=x0;x<=x1;x++){ const i=y*w+x; if(m[i]&&cc.lab[i]!==k){ nested=1; break; } } if(!nested) continue;
    const W=bw+2, H=bh+2, seen=new Uint8Array(W*H), st=[0]; seen[0]=1; let reached=0, empty=0;
    for(let y=0;y<H;y++) for(let x=0;x<W;x++){ const gx=x0-1+x, gy=y0-1+y; if(!(gx>=0&&gy>=0&&gx<w&&gy<h&&cc.lab[gy*w+gx]===k)) empty++; }
    while(st.length){ const j=st.pop(); reached++; const x=j%W, y=(j-x)/W; for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const xx=x+dx, yy=y+dy; if(xx<0||yy<0||xx>=W||yy>=H) continue; const q=yy*W+xx; if(seen[q]) continue; const gx=x0-1+xx, gy=y0-1+yy; if(gx>=0&&gy>=0&&gx<w&&gy<h&&cc.lab[gy*w+gx]===k) continue; seen[q]=1; st.push(q); } }
    if(empty-reached < 4) continue; const px=[]; for(let y=y0;y<=y1;y++) for(let x=x0;x<=x1;x++){ const i=y*w+x; if(m[i]) px.push(i); } out.push([x0,y0,x1,y1,px]); }
  return out.length? out : null; }
function thickenThin(m,w,h,r){
  if(!(r>=1)) return; const N=w*h, dt=chamfer(m,w,h), R=Math.ceil(r), disc=[];
  // specks and dust stay as they are (they are dropped later as too small); only real shapes get thickened
  const cc=components(w,h,i=>m[i]===1,()=>true), minA=Math.max(12,6*r*r);
  for(let dy=-R;dy<=R;dy++) for(let dx=-R;dx<=R;dx++) if(dx*dx+dy*dy<=r*r) disc.push([dx,dy]);
  const add=[];
  for(let y=1;y<h-1;y++) for(let x=1;x<w-1;x++){ const i=y*w+x, v=dt[i]; if(!v || v>=r) continue;
    // ridge of the stroke: no neighbour is further from the edge
    if(dt[i-1]>v||dt[i+1]>v||dt[i-w]>v||dt[i+w]>v||dt[i-w-1]>v||dt[i-w+1]>v||dt[i+w-1]>v||dt[i+w+1]>v) continue;
    if(cc.size[cc.lab[i]]<minA) continue; add.push(i); }
  // A shape drawn thinner than the minimum all over (small serif lettering, a line drawing) is made bolder as a whole: grown
  // evenly by the shortfall of its typical stroke, so serifs stay thinner than the stems and keep their flat ends. Growing
  // only its thin parts up to the minimum turned every serif end into a round knob (Godot & Fils 5169808).
  const grown=new Uint8Array(cc.n+1);
  if(window.EVEN_BOLD!==false){ const rid=Array.from({length:cc.n+1},()=>[]);
    for(let y=1;y<h-1;y++) for(let x=1;x<w-1;x++){ const i=y*w+x, v=dt[i]; if(!v) continue; if(dt[i-1]>v||dt[i+1]>v||dt[i-w]>v||dt[i+w]>v||dt[i-w-1]>v||dt[i-w+1]>v||dt[i+w-1]>v||dt[i+w+1]>v) continue; rid[cc.lab[i]].push(v); }
    const need=new Float32Array(cc.n+1); let maxD=0;
    for(let k=1;k<=cc.n;k++){ if(cc.size[k]<minA || rid[k].length<5) continue; const a=rid[k].sort((p,q)=>p-q), med=a[a.length>>1]; if(med>=0.95*r) continue; need[k]=Math.min(r, r-med); grown[k]=1; if(need[k]>maxD) maxD=need[k]; }
    if(maxD>=0.5){ const lab=new Int32Array(N); for(let i=0;i<N;i++) if(m[i]) lab[i]=cc.lab[i];
      for(let it=1;it<=Math.round(maxD);it++){ const nx=[];
        for(let y=1;y<h-1;y++) for(let x=1;x<w-1;x++){ const i=y*w+x; if(lab[i]) continue; let L=0, clash=false;
          for(const j of (it%2? [i-1,i+1,i-w,i+w] : [i-1,i+1,i-w,i+w,i-w-1,i-w+1,i+w-1,i+w+1])){ const v=lab[j]; if(!v) continue; if(L&&v!==L){ clash=true; break; } L=v; }
          if(!L||clash||!grown[L]||Math.round(need[L])<it) continue;
          // keep a gap to any other shape (letters must not touch)
          let near=false; for(const j of [i-2,i+2,i-2*w,i+2*w,i-w-1,i-w+1,i+w-1,i+w+1]){ if(j>=0&&j<N&&lab[j]&&lab[j]!==L){ near=true; break; } } if(near) continue;
          nx.push(i,L); }
        for(let q=0;q<nx.length;q+=2){ lab[nx[q]]=nx[q+1]; m[nx[q]]=1; } } }
    if(add.length){ const keep=add.filter(i=>!grown[cc.lab[i]]); add.length=0; add.push(...keep); } }
  // A tapering tip of a thick shape (the points of METRO's crescents) is thin only because it tapers: growing it gives
  // blobs and hooks. Leave a thin part alone when, close by, the same shape is much thicker than here.
  if(add.length && window.TAPER_KEEP!==false){ const W=Math.max(2,Math.round(3*r)), rowMax=new Float32Array(N), near=new Float32Array(N);
    for(let y=0;y<h;y++){ const o=y*w; for(let x=0;x<w;x++){ let m=0; for(let k=Math.max(0,x-W);k<=Math.min(w-1,x+W);k++) if(dt[o+k]>m) m=dt[o+k]; rowMax[o+x]=m; } }
    const keep=[]; for(const i of add){ const x=i%w, y=(i-x)/w; let m=0; for(let k=Math.max(0,y-W);k<=Math.min(h-1,y+W);k++){ const v=rowMax[k*w+x]; if(v>m) m=v; }
      if(m>=2.2*Math.max(dt[i],1) && m>=1.5*r) continue; keep.push(i); }
    // Serifs: a short thin spur on a stem that is already thick enough stays thin. Grown, every serif end becomes a round knob
    // (Godot & Fils 5169808 "MAISON FONDÉE": the designer keeps crisp thin serifs). Long thin parts (bars, outlines) still grow.
    if(window.SERIF_KEEP!==false){ const on=new Uint8Array(N); for(const i of keep) on[i]=1; const seen=new Uint8Array(N), out=[];
      for(const s0 of keep){ if(seen[s0]) continue; const grp=[s0], st=[s0]; seen[s0]=1;
        while(st.length){ const i=st.pop(); for(const j of [i-1,i+1,i-w,i+w,i-w-1,i-w+1,i+w-1,i+w+1]){ if(j<0||j>=N||!on[j]||seen[j]) continue; seen[j]=1; st.push(j); grp.push(j); } }
        let spur=grp.length<=(window.SPUR_K||1.2)*W; if(spur){ for(const i of grp){ const x=i%w, y=(i-x)/w; let m=0; for(let k=Math.max(0,y-W);k<=Math.min(h-1,y+W);k++){ const v=rowMax[k*w+x]; if(v>m) m=v; } if(!(m>=r && m>=2*Math.max(dt[i],1))){ spur=false; break; } } }
        if(!spur) out.push(...grp); }
      keep.length=0; keep.push(...out); }
    add.length=0; add.push(...keep); }
  for(const i of add){ const x=i%w, y=(i-x)/w; for(const [dx,dy] of disc){ const X=x+dx, Y=y+dy; if(X>=0&&Y>=0&&X<w&&Y<h) m[Y*w+X]=1; } }
}

/* Designers enlarge lines of text too small to tuft (dune: "Hôtel-Maison" 3.8 -> 7.1 cm). A line of text = a horizontal band
   of at least 3 separate shapes; when its height on the mat is under the style's minimum it grows (up to the logo's width),
   and the lines below move down so nothing overlaps; the whole logo is then re-centred and re-fitted to the mat. */
// From the designers' files: lines from about 3.6 cm up are left alone; smaller lines are brought up to about 4 cm.
const MIN_TEXT_MM={colorstar:35, colorstar_hd:35, promoscrape:35, classic:35}, TARGET_TEXT_MM=40;
function enlargeSmallText(layers,k){
  if(S.keepTextSize) return 0; const minH=MIN_TEXT_MM[S.style]||40, items=[];
  const box=ct=>{ let x0=ct.x0,x1=ct.x0,y0=ct.y0,y1=ct.y0; for(const g of ct.segs){ for(let j=1;j<g.length;j+=2){ const x=g[j],y=g[j+1]; if(x<x0)x0=x; if(x>x1)x1=x; if(y<y0)y0=y; if(y>y1)y1=y; } } return {x0,y0,x1,y1}; };
  layers.forEach(L=>L.paths.forEach(cs=>{ if(!cs.length) return; const b=box(cs[0]); items.push({cs,b}); }));
  if(items.length<3) return 0;
  items.sort((a,b)=>a.b.y0-b.b.y0); const bands=[];
  for(const it of items){ const last=bands[bands.length-1]; if(last && it.b.y0 < last.y1-1){ last.items.push(it); last.y1=Math.max(last.y1,it.b.y1); last.x0=Math.min(last.x0,it.b.x0); last.x1=Math.max(last.x1,it.b.x1); }
    else bands.push({items:[it],y0:it.b.y0,y1:it.b.y1,x0:it.b.x0,x1:it.b.x1}); }
  if(bands.length<2) return 0;
  const W0=Math.min(...bands.map(b=>b.x0)), W1=Math.max(...bands.map(b=>b.x1)), maxW=W1-W0; let changed=0;
  for(const b of bands){ b.f=1; const h=b.y1-b.y0, w=b.x1-b.x0, hm=h*k;
    if(b.items.length>=3 && hm<minH && hm>=0.25*minH && w>2.5*h){ const f=Math.min(TARGET_TEXT_MM/hm, maxW/w, 2.2); if(f>1.05){ b.f=f; changed++; } } }
  if(!changed) return 0;
  const top=bands[0].y0, bot=bands[bands.length-1].y1; let y=top; const plan=[];
  bands.forEach((b,i)=>{ if(i>0) y+=Math.max(0,b.y0-bands[i-1].y1)*Math.max(1,(b.f+bands[i-1].f)/2); plan.push(y); y+=(b.y1-b.y0)*b.f; });
  const shift=((top+bot)/2)-((top+y)/2);
  bands.forEach((b,i)=>{ const cx=(b.x0+b.x1)/2, f=b.f, ny0=plan[i]+shift, X=x=>cx+(x-cx)*f, Y=v=>ny0+(v-b.y0)*f;
    for(const it of b.items) for(const ct of it.cs){ ct.x0=X(ct.x0); ct.y0=Y(ct.y0); for(const g of ct.segs) for(let j=1;j<g.length;j+=2){ g[j]=X(g[j]); g[j+1]=Y(g[j+1]); } } });
  // the logo box follows the new geometry
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9; for(const it of items) for(const ct of it.cs){ const q=box(ct); if(q.x0<x0)x0=q.x0; if(q.y0<y0)y0=q.y0; if(q.x1>x1)x1=q.x1; if(q.y1>y1)y1=q.y1; }
  S.bbox={x:x0,y:y0,w:Math.max(1,x1-x0),h:Math.max(1,y1-y0)};
  return changed;
}

/* Gradients: neighbouring colours that blend smoothly into each other (a gold sun fading to pale yellow) are one shape
   with a colour ramp, as the designers keep them. Across a real edge the colour jumps within a couple of source pixels;
   across a gradient band it barely changes over the same distance. Each connected gradient region becomes one cluster
   carrying a linear gradient fitted to the artwork's own colours. */
function findGradients(idx,w,h,data,cents,bgC){
  const N=w*h, K=cents.length, TR=255; if(K<2) return;
  const rgbOf=k=>{ const x=labHex(cents[k].lab); return [parseInt(x.slice(1,3),16),parseInt(x.slice(3,5),16),parseInt(x.slice(5,7),16)]; };
  const C=[]; for(let k=0;k<K;k++) C.push(rgbOf(k));
  const s=Math.max(3,Math.round(3*Math.max(1,S.upscale||1))), sum=new Float64Array(K*K), num=new Float64Array(K*K);
  const at=(x,y)=>{ const p=(y*w+x)*4; return [data[p],data[p+1],data[p+2]]; };
  for(let y=s;y<h-s;y++) for(let x=s;x<w-s;x++){ const i=y*w+x, a=idx[i]; if(a===TR||a===bgC) continue;
    for(const [dx,dy] of [[1,0],[0,1]]){ const b=idx[i+dx+dy*w]; if(b===a||b===TR||b===bgC) continue;
      if(idx[i-dx*s-dy*s*w]!==a || idx[i+dx*(s+1)+dy*(s+1)*w]!==b) continue;
      const P=at(x-dx*s,y-dy*s), Q=at(x+dx*(s+1),y+dy*(s+1)), D=Math.hypot(C[a][0]-C[b][0],C[a][1]-C[b][1],C[a][2]-C[b][2])||1;
      const r=Math.hypot(P[0]-Q[0],P[1]-Q[1],P[2]-Q[2])/D, ab=Math.min(a,b)*K+Math.max(a,b); sum[ab]+=r<0.45?1:0; num[ab]++; } }
  S.gradR2=[]; S.gradDbg=[]; for(let a=0;a<K;a++) for(let b=a+1;b<K;b++){ const ab=a*K+b; if(num[ab]) S.gradDbg.push([labHex(cents[a].lab),labHex(cents[b].lab),num[ab],+(sum[ab]/num[ab]).toFixed(2)]); }
  const link=new Uint8Array(K*K); let any=false;
  for(let a=0;a<K;a++) for(let b=a+1;b<K;b++){ const ab=a*K+b; if(sum[ab]>=12 && sum[ab]/num[ab]>=0.3){ link[ab]=link[b*K+a]=1; any=true; } }
  if(!any) return;
  const inG=new Uint8Array(K); for(let a=0;a<K;a++) for(let b=0;b<K;b++) if(link[a*K+b]) inG[a]=1;
  const comp=components(w,h,i=>idx[i]!==TR&&inG[idx[i]],(i,j)=>idx[i]===idx[j]||link[idx[i]*K+idx[j]]===1);
  for(let q=1;q<=comp.n;q++){ if(comp.size[q]<0.004*N) continue;
    const share=new Float64Array(K); let n=0; const pts=[];
    for(let y=comp.y0[q];y<=comp.y1[q];y++) for(let x=comp.x0[q];x<=comp.x1[q];x++){ const i=y*w+x; if(comp.lab[i]!==q) continue; share[idx[i]]++; n++; if((x+y)%3===0) pts.push(i); }
    const main=[...share].filter(v=>v>=0.1*n).length; if(main<2) continue;
    // least-squares plane per channel: c = a + bx*x + by*y
    let Sx=0,Sy=0,Sxx=0,Syy=0,Sxy=0; const Sc=[0,0,0],Sxc=[0,0,0],Syc=[0,0,0];
    for(const i of pts){ const x=i%w, y=(i-x)/w, p=i*4; Sx+=x; Sy+=y; Sxx+=x*x; Syy+=y*y; Sxy+=x*y; for(let c=0;c<3;c++){ Sc[c]+=data[p+c]; Sxc[c]+=x*data[p+c]; Syc[c]+=y*data[p+c]; } }
    const m=pts.length, mx=Sx/m, my=Sy/m, vxx=Sxx/m-mx*mx, vyy=Syy/m-my*my, vxy=Sxy/m-mx*my, det=vxx*vyy-vxy*vxy; if(Math.abs(det)<1e-6) continue;
    let gxx=0,gyy=0,gxy=0; const B=[];
    for(let c=0;c<3;c++){ const cx=Sxc[c]/m-mx*Sc[c]/m, cy=Syc[c]/m-my*Sc[c]/m, bx=(cx*vyy-cy*vxy)/det, by=(cy*vxx-cx*vxy)/det; gxx+=bx*bx; gyy+=by*by; gxy+=bx*by; B.push([Sc[c]/m,bx,by]); }
    // a real ramp: the plane explains most of the colour variation (lettering with a coloured rim does not)
    let res=0, tot=0; for(const i of pts){ const x=i%w, y=(i-x)/w, p=i*4; for(let c=0;c<3;c++){ const pr=B[c][0]+B[c][1]*(x-mx)+B[c][2]*(y-my), v=data[p+c]; res+=(v-pr)**2; tot+=(v-B[c][0])**2; } }
    (S.gradR2=S.gradR2||[]).push([comp.size[q], +(1-res/tot).toFixed(2), comp.x0[q],comp.y0[q],comp.x1[q],comp.y1[q]]);
    if(tot<=0 || 1-res/tot<0.3) continue;
    const th=0.5*Math.atan2(2*gxy,gxx-gyy), dx=Math.cos(th), dy=Math.sin(th);
    const ts=pts.map(i=>{ const x=i%w,y=(i-x)/w; return (x-mx)*dx+(y-my)*dy; }), so=[...ts].sort((a,b)=>a-b), t0=so[Math.floor(0.02*so.length)], t1=so[Math.floor(0.98*so.length)];
    if(t1-t0<4) continue;
    const NB=6, acc=Array.from({length:NB},()=>[0,0,0,0]);
    pts.forEach((i,j)=>{ const b=Math.max(0,Math.min(NB-1,Math.floor((ts[j]-t0)/(t1-t0)*NB))), p=i*4; acc[b][0]+=data[p]; acc[b][1]+=data[p+1]; acc[b][2]+=data[p+2]; acc[b][3]++; });
    let stops=acc.map((a,b)=>a[3]? {t:(b+0.5)/NB, rgb:[a[0]/a[3],a[1]/a[3],a[2]/a[3]]} : null).filter(Boolean);
    // the ramp must really go somewhere (not a flat shape with shading noise)
    const first=stops[0].rgb, last=stops[stops.length-1].rgb; if(Math.hypot(first[0]-last[0],first[1]-last[1],first[2]-last[2])<25) continue;
    // drop stops that sit on the straight line between their neighbours
    stops=stops.filter((st,j)=>{ if(j===0||j===stops.length-1) return true; const A=stops[j-1], B=stops[j+1], f=(st.t-A.t)/(B.t-A.t);
      return Math.hypot(...[0,1,2].map(c=>st.rgb[c]-(A.rgb[c]+(B.rgb[c]-A.rgb[c])*f)))>6; });
    const hex=v=>"#"+v.map(c=>Math.round(Math.max(0,Math.min(255,c))).toString(16).padStart(2,"0")).join("");
    let L=[0,0,0]; for(const i of pts){ const p=i*4, l=rgbToLab(data[p],data[p+1],data[p+2]); L[0]+=l[0]; L[1]+=l[1]; L[2]+=l[2]; } L=L.map(v=>v/m);
    const nk=cents.length; if(nk>=250) break;
    cents.push({lab:L, grad:{x0:mx+dx*t0, y0:my+dy*t0, x1:mx+dx*t1, y1:my+dy*t1, stops:stops.map(st=>({t:st.t, hex:hex(st.rgb), rgb:st.rgb.map(v=>Math.round(v))}))}});
    for(let y=comp.y0[q];y<=comp.y1[q];y++) for(let x=comp.x0[q];x<=comp.x1[q];x++){ const i=y*w+x; if(comp.lab[i]===q) idx[i]=nk; }
  }
}
const gradKey=(c,k)=>c.grad? "grad#"+k : c.yarn;
function gradFill(ctx,g){ const lg=ctx.createLinearGradient(g.x0,g.y0,g.x1,g.y1); for(const st of g.stops) lg.addColorStop(st.t,st.hex); return lg; }

/* Thin slivers sandwiched between two other colours are anti-aliasing edges (a teal rim around dark lettering on white),
   not artwork: give each pixel to the nearer of the two colours it sits between. Thin lines lying on one colour stay. */
function dropSlivers(idx,w,h,data,cents){
  const N=w*h, K=cents.length; if(K<3) return;
  const comp=components(w,h,i=>idx[i]!==255,(i,j)=>idx[i]===idx[j]);
  const mask=new Uint8Array(N); for(let i=0;i<N;i++) mask[i]=idx[i]!==255&&comp.size[comp.lab[i]]<0.005*N?1:0;
  // thickness: distance to the component's own edge; a sliver is at most a few source pixels wide
  const inner=new Uint8Array(N); for(let y=1;y<h-1;y++) for(let x=1;x<w-1;x++){ const i=y*w+x; if(!mask[i]) continue; const q=comp.lab[i];
    inner[i]= comp.lab[i-1]===q&&comp.lab[i+1]===q&&comp.lab[i-w]===q&&comp.lab[i+w]===q ? 1:0; }
  const dt=chamfer(inner,w,h), maxT=Math.max(2,1.3*Math.max(1,S.upscale||1)), thick=new Uint8Array(comp.n+1);
  for(let i=0;i<N;i++) if(mask[i] && dt[i]+1>maxT) thick[comp.lab[i]]=1;
  const nb=new Map();
  for(let i=0;i<N;i++){ if(!mask[i]) continue; const q=comp.lab[i]; if(thick[q]) continue; const x=i%w;
    for(const j of [x>0?i-1:-1,x<w-1?i+1:-1,i-w,i+w]){ if(j<0||j>=N) continue; const v=idx[j]; if(v===255||v===idx[i]) continue;
      let m=nb.get(q); if(!m){ m=new Float64Array(K); nb.set(q,m); } m[v]++; } }
  const pick=new Map();
  for(const [q,m] of nb){ let a=-1,b=-1; for(let k=0;k<K;k++){ if(a<0||m[k]>m[a]){ b=a; a=k; } else if(b<0||m[k]>m[b]) b=k; }
    const tot=m.reduce((s,v)=>s+v,0); if(b>=0 && m[a]>=0.2*tot && m[b]>=0.2*tot) pick.set(q,[a,b]); }
  if(!pick.size) return;
  for(let i=0;i<N;i++){ if(!mask[i]) continue; const pr=pick.get(comp.lab[i]); if(!pr) continue; const p=i*4, l=rgbToLab(data[p],data[p+1],data[p+2]);
    const A=cents[pr[0]].lab, B=cents[pr[1]].lab; idx[i]= ((l[0]-A[0])**2+(l[1]-A[1])**2+(l[2]-A[2])**2) <= ((l[0]-B[0])**2+(l[1]-B[1])**2+(l[2]-B[2])**2) ? pr[0] : pr[1]; }
}
/* Rims inside a big shape of one colour: a pale JPEG edge between white and blue lands in the teal cluster and joins the
   real teal triangles, so dropSlivers (small pieces only) misses it. Find the thin parts of every colour by opening its mask,
   and give long thin parts squeezed between two other colours to the nearer of those two. */
function dropRims(idx,w,h,data,cents){
  const N=w*h, K=cents.length; if(K<3) return 0; const r=Math.max(1,Math.ceil(0.9*Math.max(1,S.upscale||1))); let moved=0;
  for(let c=0;c<K;c++){ const m=new Uint8Array(N); let n=0; for(let i=0;i<N;i++) if(idx[i]===c){ m[i]=1; n++; } if(!n) continue;
    const op=morph(morph(m,w,h,false,r),w,h,true,r+1);
    const comp=components(w,h,i=>m[i]===1&&!op[i],()=>true); if(!comp.n) continue;
    const nb=new Map();
    for(let i=0;i<N;i++){ const q=comp.lab[i]; if(!q) continue; const x=i%w;
      for(const j of [x>0?i-1:-1,x<w-1?i+1:-1,i-w,i+w]){ if(j<0||j>=N) continue; const v=idx[j]; if(v===255||v===c) continue;
        let a=nb.get(q); if(!a){ a=new Float64Array(K); nb.set(q,a); } a[v]++; } }
    const pick=new Map();
    for(const [q,a] of nb){ if(comp.size[q]<6*r*r) continue; let p1=-1,p2=-1; for(let k=0;k<K;k++){ if(p1<0||a[k]>a[p1]){ p2=p1; p1=k; } else if(p2<0||a[k]>a[p2]) p2=k; }
      const t=a.reduce((u,v)=>u+v,0); if(p2>=0 && a[p1]>=0.2*t && a[p2]>=0.2*t && t>=0.5*comp.size[q]) pick.set(q,[p1,p2]); }
    for(let i=0;i<N;i++){ const pr=pick.get(comp.lab[i]); if(!pr) continue; const p=i*4, l=rgbToLab(data[p],data[p+1],data[p+2]);
      const A=cents[pr[0]].lab, B=cents[pr[1]].lab; idx[i]= ((l[0]-A[0])**2+(l[1]-A[1])**2+(l[2]-A[2])**2) <= ((l[0]-B[0])**2+(l[1]-B[1])**2+(l[2]-B[2])**2) ? pr[0] : pr[1]; moved++; } }
  return moved;
}
const CLEANUP_NOISE=1500, CLEANUP_CONF=0.85; // tiny specks per megapixel above which artwork is treated as a photo / textured scan
/* 4-connected components of a mask (or of equal labels when `eq` is given). */
function components(w,h,inSet,same){
  const N=w*h, lab=new Int32Array(N), st=new Int32Array(N), size=[0], x0=[0], y0=[0], x1=[0], y1=[0]; let n=0;
  for(let s=0;s<N;s++){ if(lab[s]||!inSet(s)) continue; n++; let top=0, cnt=0, ax=w, ay=h, bx=-1, by=-1; st[top++]=s; lab[s]=n;
    while(top){ const i=st[--top], x=i%w, y=(i-x)/w; cnt++; if(x<ax)ax=x; if(x>bx)bx=x; if(y<ay)ay=y; if(y>by)by=y;
      if(x>0){ const j=i-1; if(!lab[j]&&inSet(j)&&same(i,j)){ lab[j]=n; st[top++]=j; } }
      if(x<w-1){ const j=i+1; if(!lab[j]&&inSet(j)&&same(i,j)){ lab[j]=n; st[top++]=j; } }
      if(y>0){ const j=i-w; if(!lab[j]&&inSet(j)&&same(i,j)){ lab[j]=n; st[top++]=j; } }
      if(y<h-1){ const j=i+w; if(!lab[j]&&inSet(j)&&same(i,j)){ lab[j]=n; st[top++]=j; } } }
    size.push(cnt); x0.push(ax); y0.push(ay); x1.push(bx); y1.push(by); }
  return {lab,n,size,x0,y0,x1,y1};
}
function speckRate(idx,w,h){ // specks of <=12 px per megapixel: high for photos and textures, low for clean artwork
  const c=components(w,h,i=>idx[i]!==255,(i,j)=>idx[i]===idx[j]); let sp=0; for(let k=1;k<=c.n;k++) if(c.size[k]<=12) sp++; return sp/(w*h/1e6); }
function morph(m,w,h,dilate,it){ let a=m;
  for(let t=0;t<it;t++){ const b=new Uint8Array(a.length);
    for(let y=0;y<h;y++){ const o=y*w; for(let x=0;x<w;x++){ const i=o+x;
      b[i]= dilate? (a[i]||(x>0&&a[i-1])||(x<w-1&&a[i+1])||(y>0&&a[i-w])||(y<h-1&&a[i+w])?1:0)
                  : (a[i]&&x>0&&a[i-1]&&x<w-1&&a[i+1]&&y>0&&a[i-w]&&y<h-1&&a[i+w]?1:0); } }
    a=b; } return a; }
function strokeParts(m,w,h){ // solid, stroke-sized shapes away from the picture edge
  const N=w*h, mg=Math.round(0.01*Math.min(w,h));
  const cl=morph(morph(morph(morph(m,w,h,true,2),w,h,false,2),w,h,false,2),w,h,true,2);
  const c=components(w,h,i=>cl[i]===1,()=>true), keep=[];
  for(let k=1;k<=c.n;k++){ const sz=c.size[k]; if(sz<0.0008*N||sz>0.08*N) continue;
    if(c.x0[k]<mg||c.y0[k]<mg||c.x1[k]>=w-mg||c.y1[k]>=h-mg) continue;
    if((c.x1[k]-c.x0[k]+1)*(c.y1[k]-c.y0[k]+1)>0.3*N) continue; keep.push(k); }
  /* small letters in a row (Paradiso 5185868 "DEPUIS 1991": each letter under the size floor) stay with their row: 4+ shapes of
     like height side by side. Lone crumbs of texture do not line up like that. */
  { const sm=[]; for(let k=1;k<=c.n;k++){ const sz=c.size[k], hh=c.y1[k]-c.y0[k]+1, ww=c.x1[k]-c.x0[k]+1; if(sz<0.00012*N||sz>=0.0008*N||hh<12||ww>2*hh) continue;
      if(c.x0[k]<mg||c.y0[k]<mg||c.x1[k]>=w-mg||c.y1[k]>=h-mg) continue; sm.push({k,x0:c.x0[k],x1:c.x1[k],h:hh,cy:(c.y0[k]+c.y1[k])/2}); }
    sm.sort((a,b)=>a.x0-b.x0); const rows=[];
    for(const o of sm){ let R=rows.find(r=>Math.abs(r.cy-o.cy)<0.3*r.h && o.h<1.5*r.h && o.h>0.6*r.h && o.x0-r.x1<1.2*r.h); if(!R){ R={cy:o.cy,h:o.h,x1:o.x1,ks:[]}; rows.push(R); } R.ks.push(o.k); R.x1=Math.max(R.x1,o.x1); }
    for(const R of rows) if(R.ks.length>=4) keep.push(...R.ks); }
  return {c,keep};
}
function chamfer(m,w,h){ const d=new Float32Array(m.length), INF=1e9;
  for(let i=0;i<m.length;i++) d[i]=m[i]?INF:0;
  for(let y=0;y<h;y++) for(let x=0;x<w;x++){ const i=y*w+x; if(!d[i]) continue; let v=d[i];
    if(x>0) v=Math.min(v,d[i-1]+1); if(y>0) v=Math.min(v,d[i-w]+1); if(x>0&&y>0) v=Math.min(v,d[i-w-1]+1.414); if(x<w-1&&y>0) v=Math.min(v,d[i-w+1]+1.414); d[i]=v; }
  for(let y=h-1;y>=0;y--) for(let x=w-1;x>=0;x--){ const i=y*w+x; if(!d[i]) continue; let v=d[i];
    if(x<w-1) v=Math.min(v,d[i+1]+1); if(y<h-1) v=Math.min(v,d[i+w]+1); if(x<w-1&&y<h-1) v=Math.min(v,d[i+w+1]+1.414); if(x>0&&y<h-1) v=Math.min(v,d[i+w-1]+1.414); d[i]=v; }
  return d; }
/* Clean-up for photos / textured scans: find the colour that forms solid strokes (the lettering), split the picture into
   "stroke colour" vs "the mat around it", keep only stroke-sized, stroke-thick shapes, fill speckle holes, smooth the edges. */
function cleanupStrokes(canvas,w,h,idx,cents){
  const N=w*h, raw=canvas.getContext("2d",{willReadFrequently:true}).getImageData(0,0,w,h).data, blur=boxBlur(raw,w,h,2);
  let best=-1, bk=-1;
  for(let k=0;k<cents.length;k++){ const m=new Uint8Array(N); for(let i=0;i<N;i++) m[i]=idx[i]===k?1:0;
    const {c,keep}=strokeParts(m,w,h); let sc=0; for(const q of keep) sc+=c.size[q]; if(sc>best){ best=sc; bk=k; } }
  if(bk<0 || best<0.01*N) return null;
  // the mat around the strokes
  let core=new Uint8Array(N); { const m=new Uint8Array(N); for(let i=0;i<N;i++) m[i]=idx[i]===bk?1:0; const {c,keep}=strokeParts(m,w,h), ks=new Set(keep); for(let i=0;i<N;i++) core[i]=ks.has(c.lab[i])?1:0; }
  const outer=morph(core,w,h,true,12), inner=morph(core,w,h,true,4), hist=new Float64Array(cents.length+1);
  for(let i=0;i<N;i++) if(outer[i]&&!inner[i]&&idx[i]!==255) hist[idx[i]]++;
  let mk=0; for(let k=1;k<cents.length;k++) if(hist[k]>hist[mk]) mk=k;
  if(mk===bk) return null;
  const Lc=cents[bk].lab, Mc=cents[mk].lab, fg=new Uint8Array(N);
  for(let i=0;i<N;i++){ const p=i*4; if(blur[p+3]<128) continue; const l=rgbToLab(blur[p],blur[p+1],blur[p+2]);
    fg[i]= (l[0]-Lc[0])**2+(l[1]-Lc[1])**2+(l[2]-Lc[2])**2 < (l[0]-Mc[0])**2+(l[1]-Mc[1])**2+(l[2]-Mc[2])**2 ? 1:0; }
  const {c,keep}=strokeParts(fg,w,h); if(!keep.length) return null;
  const ks=new Set(keep), kept=new Uint8Array(N); for(let i=0;i<N;i++) kept[i]=ks.has(c.lab[i])?1:0;
  // drop thin stray lines (door edges, floor joints): keep shapes about as thick as the lettering
  const dt=chamfer(kept,w,h), thick=new Float32Array(c.n+1); for(let i=0;i<N;i++){ const q=c.lab[i]; if(kept[i]&&dt[i]>thick[q]) thick[q]=dt[i]; }
  const top=[...keep].sort((a,b)=>c.size[b]-c.size[a]).slice(0,5).map(q=>thick[q]).sort((a,b)=>a-b), ref=top[top.length>>1];
  const good=new Set(keep.filter(q=>thick[q]>=0.45*ref));
  /* small lettering is thinner than the big script but sits in a row of similar shapes (Paradiso 5185868: "DEPUIS 1991"
     under the brush script was dropped as stray lines). Shapes of 4+ in a row, of like height, stay; a door edge is one long line. */
  { const thin=keep.filter(q=>!good.has(q) && thick[q]>=0.15*ref && c.size[q]>=30).map(q=>({q,x0:c.x0[q],x1:c.x1[q],h:c.y1[q]-c.y0[q]+1,cy:(c.y0[q]+c.y1[q])/2,w:c.x1[q]-c.x0[q]+1})).filter(o=>o.w<3*o.h).sort((a,b)=>a.x0-b.x0), rows=[];
    for(const o of thin){ let R=rows.find(r=>Math.abs(r.cy-o.cy)<0.3*r.h && o.h<1.5*r.h && o.h>0.6*r.h && o.x0-r.x1<1.5*r.h); if(!R){ R={cy:o.cy,h:o.h,x1:o.x1,qs:[]}; rows.push(R); } R.qs.push(o.q); R.x1=Math.max(R.x1,o.x1); }
    for(const R of rows) if(R.qs.length>=4){ let x0=1e9,y0=1e9,y1=-1; for(const q of R.qs){ good.add(q); x0=Math.min(x0,c.x0[q]); y0=Math.min(y0,c.y0[q]); y1=Math.max(y1,c.y1[q]); }
      const hh=y1-y0+1, X0=x0-1.5*hh, X1=R.x1+1.5*hh; /* the rest of that row: narrow letters (I, l, 1) and small ones under the size floor */
      for(let q=1;q<=c.n;q++){ if(good.has(q) || c.size[q]<0.00003*N) continue; if(c.y0[q]>=y0-0.25*hh && c.y1[q]<=y1+0.25*hh && c.x0[q]>=X0 && c.x1[q]<=X1 && c.y1[q]-c.y0[q]+1>=0.5*hh) good.add(q); } } }
  let logo=new Uint8Array(N); for(let i=0;i<N;i++) logo[i]=good.has(c.lab[i])?1:0;
  // fill speckle holes, keep real counters (the inside of an "o")
  const holes=components(w,h,i=>!logo[i],()=>true);
  for(let k=1;k<=holes.n;k++){ if(holes.size[k]<0.0004*N && holes.x0[k]>0 && holes.y0[k]>0 && holes.x1[k]<w-1 && holes.y1[k]<h-1) holes.size[k]=-1; }
  for(let i=0;i<N;i++) if(!logo[i] && holes.size[holes.lab[i]]===-1) logo[i]=1;
  // smooth fibrous edges: blur the shape and cut at half
  const rgba=new Uint8ClampedArray(N*4); for(let i=0;i<N;i++){ rgba[i*4]=logo[i]*255; rgba[i*4+3]=255; }
  const sm=boxBlur(boxBlur(rgba,w,h,3),w,h,2), out=new Uint8Array(N); let on=0;
  for(let i=0;i<N;i++){ if(raw[i*4+3]<128){ out[i]=255; continue; } out[i]=sm[i*4]>=128?1:0; on+=out[i]; }
  if(on<0.003*N) return null;
  // confidence: inside the logo's box, how much of the picture is just "stroke colour" or "mat colour"
  let bx0=w,by0=h,bx1=-1,by1=-1; for(let i=0;i<N;i++) if(out[i]===1){ const x=i%w,y=(i-x)/w; if(x<bx0)bx0=x; if(x>bx1)bx1=x; if(y<by0)by0=y; if(y>by1)by1=y; }
  // confidence: how much of the stroke colour away from the picture edge ended up in the kept shapes
  // (lettering on a mat: nearly all of it; a texture such as cork or a photo: little of it)
  const fgc=components(w,h,i=>fg[i]===1,()=>true), mg=Math.round(0.01*Math.min(w,h)); let fgIn=0, hit=0;
  for(let i=0;i<N;i++){ if(!fg[i]) continue; const q=fgc.lab[i]; if(fgc.x0[q]<mg||fgc.y0[q]<mg||fgc.x1[q]>=w-mg||fgc.y1[q]>=h-mg) continue; fgIn++; if(out[i]===1) hit++; }
  // and the kept shapes should sit on the mat colour all round (not on a floor, a window, a wall)
  const ringO=morph(out.map(v=>v===1?1:0),w,h,true,8), ringI=morph(out.map(v=>v===1?1:0),w,h,true,3); let rn=0, rm=0;
  for(let i=0;i<N;i++){ if(!ringO[i]||ringI[i]) continue; const p=i*4; if(blur[p+3]<128) continue; rn++; const l=rgbToLab(blur[p],blur[p+1],blur[p+2]);
    if((l[0]-Mc[0])**2+(l[1]-Mc[1])**2+(l[2]-Mc[2])**2 < 625) rm++; }
  const conf=Math.min(fgIn? hit/fgIn : 0, rn? rm/rn/0.8 : 0);
  return {idx:out, cents:[{lab:Mc.slice()},{lab:Lc.slice()}], info:{parts:good.size, dropped:keep.length-good.size, conf, fgShare:fgIn? hit/fgIn:0, ring:rn? rm/rn:0}};
}

const chromaOf=l=>Math.hypot(l[1],l[2]);
function extremeYarn(p,dark){ let b=null; for(const y of YARNS[p]){ if(y.manual) continue; if(chromaOf(y.lab)>12) continue; if(!b || (dark? y.lab[0]<b.lab[0] : y.lab[0]>b.lab[0])) b=y; } return b; }
/* Mat background, the way the designers choose it:
   - a colour the order or the instructions name wins, except the portal's default black when the artwork
     itself sits on a clear colour (designers keep the artwork's coloured backdrop);
   - with no order colour, artwork on white or a light neutral goes on the style's black, otherwise on the
     artwork's own background colour. Picking a background by hand always wins. */
function decideBg(){ const p=pal(); S.bgNote="";
  if(S.bgSrc==="user"||S.bgSrc==="instr") return;
  if(S.bgSrc!=="order" && S.tplMat){ const m=nearestYarn(p,S.tplMat); S.bg=m.yarn.label; S.bgNote="Mat "+S.bg+" taken from the customer's template (Designer's Choice)."; return; }
  const a=S.clusters.find(c=>c.panel)||S.clusters.find(c=>c.bg);
  if(S.bgSrc==="order"){ const oy=yarnBy(p,S.bgOrder); if(!oy){ S.bgSrc=null; return decideBg(); }
    const isBlack=oy===extremeYarn(p,true); // the portal's default
    /* a coloured card standing on a white page (Owlett-Jaton 5186400: blue rounded box with a white rim on white) is part of the
       logo, not the backdrop: the designer kept the order's black and drew the blue box on it */
    const pg=S.clusters.find(c=>c.bg && !c.panel);
    if(isBlack && a && a.panel && pg && pg.lab[0]>85 && chromaOf(pg.lab)<10 && chromaOf(a.lab)>20){ a.panel=false; a.bg=false; S.bg=oy.label; S.bgNote="Coloured box kept as part of the logo on the order's "+oy.label+"."; return; }
    /* the same box on a transparent page (CK 5187428: red rounded box, "ilman taustaa" = without background; designer: plain
       black mat, red box, white CK). A full-bleed picture with no transparency still gives its colour to the mat. */
    if(isBlack && a && chromaOf(a.lab)>20 && S.work && (S.trN||0)>=0.005*S.work.w*S.work.h && !S.clusters.some(c=>c.bg && c!==a)){ a.panel=false; a.bg=false; S.bg=oy.label; S.bgNote="Coloured box on a transparent page kept as part of the logo on the order's "+oy.label+"."; return; }
    /* the customer filled in the logo colours as well (Flair Blinds 5192114: 108 Black, logo 308 Mid Grey + 140 White, photo of a green
       sign): the black was chosen, not left as the default; the designer kept it */
    if(S.matFromArt && a){ const all=YARNS[p].filter(y=>!y.manual && !(S.negYarns||[]).includes(y.label)).map(y=>[de2000(a.lab,y.lab),y]).sort((u,v)=>u[0]-v[0]);
      if(all.length){ S.bg=all[0][1].label; S.bgNote="Mat "+S.bg+": nearest to the picture's background, as the instructions ask"+((S.negYarns||[]).length?" (not "+S.negYarns.join(", ")+", already tried)":"")+"."; return; } }
    const filled= S.orderLogo && a && ![...(S.logoSet||[]), S.logoYarn].some(l=>{ const y=l&&yarnBy(p,l); return y && de2000(y.lab,a.lab)<15; });
    if(isBlack && a && !filled && chromaOf(a.lab)>20 && a.lab[0]>25 && a.lab[0]<92){ S.bg=a.yarn; S.bgNote="Background "+a.yarn+" taken from the artwork (the order showed the default black)."; }
    else S.bg=oy.label; return; }
  if(!a){ if(!S.bg || !yarnBy(p,S.bg)) S.bg=extremeYarn(p,true).label; return; }
  if(a.lab[0]>85 && chromaOf(a.lab)<10){ S.bg=extremeYarn(p,true).label; S.bgNote="Artwork on white: placed on "+S.bg+" (no background colour in the order)."; }
  else S.bg=a.yarn;
}
/* A logo colour that would vanish into the mat (black text on a black mat) switches to white or black. */
function contrastSwap(){ const p=pal(), bg=yarnBy(p,S.innerPanel||S.bg); if(!bg) return; S.swapped=[];
  // a colour whose edge touches other logo colours (not the page) almost everywhere is a fill inside an outline
  const enclosed=c=>logoTouch(c)>=0.85;
  // the customer's own artwork already shows the logo on this mat colour (black ship on dark grey, El Galeón 5159724): keep it
  { const page=S.clusters.find(c=>c.bg&&!c.panel); if(page && !S.innerPanel && de2000(page.lab,bg.lab)<12) return; }
  const orderCols=(S.logoYarn==="set"?S.logoSet:S.logoYarn!=="auto"?[S.logoYarn]:[]).map(l=>yarnBy(p,l)).filter(y=>y && de2000(y.lab,bg.lab)>=10);
  // A colour of about the mat's lightness: dark green on a brown mat (Cafés do Brasil 5166838), cobalt and dark green on
  // dark grey (Ergeny 5169389). Designers take the same hue a step lighter on a dark mat (darker on a light one).
  if(S.logoYarn==="auto" && !S.orderLogo && window.HUE_LIFT!==false){ const up=bg.lab[0]<50, hue=l=>Math.atan2(l[2],l[1]);
    for(const c of S.clusters){ if(c.bg||c.hole) continue; const y=yarnBy(p,c.yarn); if(!y || chromaOf(y.lab)<15 || chromaOf(c.lab)<15 || chromaOf(c.lab)>=60) continue; // a vivid colour (red berries on brown) stands out anyway
      if(Math.abs(y.lab[0]-bg.lab[0])>=8 || de2000(y.lab,bg.lab)>=40) continue;
      const fam=colourFamily(c.hex); if(fam!=='green' && fam!=='blue') continue; /* seen on greens and blues; a dark red on grey is kept (Cara 5175841) */ let b=null,bd=1e9; for(const z of YARNS[p]){ if(z.manual||chromaOf(z.lab)<15||colourFamily(z.hex)!==fam) continue; // the same colour name: a green stays a green
        if((up? z.lab[0]-bg.lab[0] : bg.lab[0]-z.lab[0])<6) continue; const d=Math.hypot(c.lab[0]-z.lab[0],c.lab[1]-z.lab[1],c.lab[2]-z.lab[2]); if(d<bd){ bd=d; b=z; } } /* plain Lab distance keeps the saturation: light blue, not lavender */
      if(b){ S.swapped.push(c.yarn+" → "+b.label+" (contrast with the mat)"); c.yarn=b.label; c.de=de2000(c.lab,b.lab); } } }
  for(const c of S.clusters){ if(c.bg||(c.hole&&c.yarn===S.bg&&!S.innerPanel)) continue; const y=yarnBy(p,c.yarn); if(!y) continue;
    // also grey on a near-black (or near-white) mat of almost the same lightness: dark grey crest on black (Freemen's 5157281)
    const lowL= Math.abs(y.lab[0]-bg.lab[0])<18 && chromaOf(y.lab)<12 && chromaOf(bg.lab)<12;
    if(S.orderLogo && S.logoYarn==='set' && S.logoSet.includes(c.yarn) && c.yarn===bg.label) continue;
    if(c.yarn===bg.label && enclosed(c)) continue; // mat-coloured fill inside an outline of another colour: the mat shows through (Gransier 5169659: red letters outlined in black on a red mat) // the order lists the mat colour as a logo colour: lettering filled in mat colour inside its outline (Top Shop 5168744)
    if(c.yarn===bg.label || de2000(y.lab,bg.lab)<10 || lowL){ const to=orderCols[0]||extremeYarn(p,bg.lab[0]>50);
      // a mat-coloured bar holding white lettering (Le Comptoir 5176812): turned white it would swallow the lettering. Leave it in the mat colour.
      if(to && touchYarns(c).has(to.label)) continue;
      if(to && to.label!==c.yarn){ S.swapped.push(c.yarn+" → "+to.label); c.yarn=to.label; c.de=de2000(c.lab,to.lab); } } } }
function assignPixels(data,N,cents){
  const idx=new Uint8Array(N), cache=new Map();
  for(let i=0;i<N;i++){ const p=i*4; if(data[p+3]<128){ idx[i]=255; continue; }
    const key=(data[p]>>2)<<12|(data[p+1]>>2)<<6|(data[p+2]>>2); let ci=cache.get(key);
    if(ci===undefined){ const L=rgbToLab(data[p],data[p+1],data[p+2]); let bd=1e9; ci=0; for(let k=0;k<cents.length;k++){ const c=cents[k].lab, dd=(c[0]-L[0])**2+(c[1]-L[1])**2+(c[2]-L[2])**2; if(dd<bd){bd=dd;ci=k;} } cache.set(key,ci); }
    idx[i]=ci; }
  return idx;
}
// A colour that sits on the line between two other logo colours and has almost no solid interior
// is anti-aliasing fringe (e.g. gold text blended into white), not a real ink. Drop it.
function fringeClusters(idx,w,h,cents){
  const K=cents.length, tot=new Float64Array(K), inner=new Float64Array(K), d=2;
  for(let y=d;y<h-d;y++) for(let x=d;x<w-d;x++){ const i=y*w+x, v=idx[i]; if(v===255) continue; tot[v]++;
    if(idx[i-d]===v&&idx[i+d]===v&&idx[i-d*w]===v&&idx[i+d*w]===v) inner[v]++; }
  const all=tot.reduce((a,b)=>a+b,0)||1, out=new Set();
  for(let c=0;c<K;c++){ if(tot[c]/all>0.15 || inner[c]/(tot[c]||1)>0.4) continue;
    const C=cents[c].lab;
    for(let a=0;a<K&&!out.has(c);a++) for(let b=a+1;b<K;b++){ if(a===c||b===c||out.has(a)||out.has(b)) continue;
      const A=cents[a].lab,B=cents[b].lab, ab=[B[0]-A[0],B[1]-A[1],B[2]-A[2]], L2=ab[0]**2+ab[1]**2+ab[2]**2; if(L2<1) continue;
      const t=((C[0]-A[0])*ab[0]+(C[1]-A[1])*ab[1]+(C[2]-A[2])*ab[2])/L2; if(t<0.12||t>0.88) continue;
      const res=Math.hypot(A[0]+t*ab[0]-C[0],A[1]+t*ab[1]-C[1],A[2]+t*ab[2]-C[2]);
      if(res<Math.max(6,0.12*Math.sqrt(L2))){ out.add(c); break; } } }
  return out;
}
function labHex(L){ // Lab -> sRGB hex
  const fy=(L[0]+16)/116, fx=fy+L[1]/500, fz=fy-L[2]/200, inv=t=>t**3>0.008856? t**3 : (t-16/116)/7.787;
  const x=inv(fx)*0.95047, y=inv(fy), z=inv(fz)*1.08883;
  let r=x*3.2404542+y*-1.5371385+z*-0.4985314, g=x*-0.9692660+y*1.8760108+z*0.0415560, b=x*0.0556434+y*-0.2040259+z*1.0572252;
  const gam=v=>{ v=Math.max(0,Math.min(1,v)); return 255*(v<=0.0031308?12.92*v:1.055*Math.pow(v,1/2.4)-0.055); };
  return rgbToHex(gam(r),gam(g),gam(b));
}
function kmeans(S_,K,rand){
  const n=S_.length; if(!n) return [{lab:[100,0,0],n:1}];
  const cents=[S_[Math.floor(rand()*n)].slice()], dist=new Float64Array(n).fill(1e18);
  while(cents.length<K){ const c=cents[cents.length-1]; let tot=0;
    for(let i=0;i<n;i++){ const s=S_[i], dd=(s[0]-c[0])**2+(s[1]-c[1])**2+(s[2]-c[2])**2; if(dd<dist[i]) dist[i]=dd; tot+=dist[i]; }
    if(tot===0) break; let r=rand()*tot, i=0; for(;i<n-1;i++){ r-=dist[i]; if(r<=0) break; } cents.push(S_[i].slice()); }
  const as=new Int32Array(n);
  for(let it=0;it<14;it++){ const acc=cents.map(()=>[0,0,0,0]);
    for(let i=0;i<n;i++){ const s=S_[i]; let bd=1e18,bk=0; for(let k=0;k<cents.length;k++){ const c=cents[k], dd=(s[0]-c[0])**2+(s[1]-c[1])**2+(s[2]-c[2])**2; if(dd<bd){bd=dd;bk=k;} } as[i]=bk; const a=acc[bk]; a[0]+=s[0];a[1]+=s[1];a[2]+=s[2];a[3]++; }
    for(let k=0;k<cents.length;k++){ const a=acc[k]; if(a[3]) cents[k]=[a[0]/a[3],a[1]/a[3],a[2]/a[3]]; } }
  const ns=new Array(cents.length).fill(0); for(let i=0;i<n;i++) ns[as[i]]++;
  return cents.map((c,k)=>({lab:c,n:ns[k]})).filter(c=>c.n>0).sort((a,b)=>b.n-a.n);
}
const MERGE_DE=9; // colours closer than this are one colour; light greys next to white keep apart down to 6 (CD Equipement's grey C on a white page)
function mergeClose(cs,total){
  cs=cs.map(c=>({lab:c.lab.slice(),n:c.n}));
  let merged=true;
  while(merged && cs.length>1){ merged=false; let bi=-1,bj=-1,bd=1e9;
    const pale=l=>l[0]>78 && Math.hypot(l[1],l[2])<8;
    for(let i=0;i<cs.length;i++) for(let j=i+1;j<cs.length;j++){ let d=de2000(cs[i].lab,cs[j].lab); if(pale(cs[i].lab)&&pale(cs[j].lab)&&d>=6) d+=3; if(d<bd){bd=d;bi=i;bj=j;} }
    const small=cs.findIndex(c=>c.n<0.006*total);
    if(bd<MERGE_DE || small>=0){ let i=bi,j=bj;
      if(bd>=MERGE_DE){ j=small; let b2=1e9; cs.forEach((c,k)=>{ if(k!==small){ const d=de2000(c.lab,cs[small].lab); if(d<b2){b2=d;i=k;} } }); }
      const a=cs[i], b=cs[j], n=a.n+b.n; const keep = a.n>=b.n? a : b;
      cs[i]={lab:keep.lab, n}; cs.splice(j,1); merged=true; } }
  return cs.sort((a,b)=>b.n-a.n);
}
function modeFilter(idx,w,h,K){
  const src=idx.slice(), cnt=new Uint8Array(256);
  for(let y=1;y<h-1;y++) for(let x=1;x<w-1;x++){ const i=y*w+x; const own=src[i];
    let best=own,bc=0; const nb=[i-w-1,i-w,i-w+1,i-1,i,i+1,i+w-1,i+w,i+w+1];
    for(const q of nb) cnt[src[q]]++;
    for(const q of nb){ const v=src[q]; if(cnt[v]>bc){bc=cnt[v];best=v;} }
    if(cnt[own]<3) idx[i]=best;
    for(const q of nb) cnt[src[q]]=0; }
}
function computeBBox(){
  /* a colour that comes out as the mat's own yarn is invisible: it does not size the logo (Frameworks 5185882: the dark card
     around the logo became the mat colour, but still counted, so the logo was placed at a third of the mat) */
  const {w,h}=S.work, idx=S.idx; const isBg=v=>v===255 || (S.clusters[v]&&(S.clusters[v].bg || (S.clusters[v].yarn===S.bg && !S.photo && !S.roundBadge)));
  let x0=w,y0=h,x1=-1,y1=-1;
  for(let y=0;y<h;y++) for(let x=0;x<w;x++){ if(!isBg(idx[y*w+x])){ if(x<x0)x0=x; if(x>x1)x1=x; if(y<y0)y0=y; if(y>y1)y1=y; } }
  S.bbox = x1<0? {x:0,y:0,w:w,h:h} : {x:x0,y:y0,w:x1-x0+1,h:y1-y0+1};
  /* A round badge on a circular mat (Fluid Dynamics 5186363, "circular mat please"): the designer made the badge the mat, its
     navy disc filling the whole circle. The logo is a badge when one colour fills its circle edge to edge and nothing is outside. */
  if(S.corner==="circle" && !S.roundBadge && x1>x0+40 && Math.abs((x1-x0)-(y1-y0))<0.04*(x1-x0)){ const cx=(x0+x1)/2, cy=(y0+y1)/2, r=Math.min(x1-x0,y1-y0)/2;
    const ring=new Map(); let rn=0, outInk=0, outN=0;
    for(let y=y0;y<=y1;y+=2) for(let x=x0;x<=x1;x+=2){ const d=Math.hypot(x-cx,y-cy)/r, v=idx[y*w+x];
      if(d>1.04){ outN++; if(!isBg(v)) outInk++; } else if(d>0.9 && d<0.98){ rn++; if(!isBg(v)) ring.set(v,(ring.get(v)||0)+1); } }
    const top=[...ring.entries()].sort((a,b)=>b[1]-a[1])[0];
    if(top && rn && top[1]>=0.85*rn && outN && outInk<0.03*outN){ const c=S.clusters[top[0]]; S.roundBadge=c.yarn;
      if(S.bgSrc!=="user" && S.bgSrc!=="instr"){ S.bg=c.yarn; S.bgNote="Round badge fills the circular mat: mat "+c.yarn+" (the badge's own colour)."; } } }
  // A logo inside a rectangular frame (Parc Fermé 5175873): the frame is the mat's border line, designers put it close to the edge.
  // Frame = the logo's outer rows and columns are inked along most of their length, and the inside is mostly empty.
  S.frameLogo=false;
  if(x1>x0+20 && y1>y0+20){ const band=Math.max(2,Math.round(0.02*Math.min(x1-x0,y1-y0))); let ok=0;
    const rowInk=(y)=>{ let n=0; for(let x=x0;x<=x1;x++) if(!isBg(idx[y*w+x])) n++; return n/(x1-x0+1); }, colInk=(x)=>{ let n=0; for(let y=y0;y<=y1;y++) if(!isBg(idx[y*w+x])) n++; return n/(y1-y0+1); };
    const side=(f,a,b,dir)=>{ let m=0; for(let i=0;i<=band;i++) m=Math.max(m,f(dir>0? a+i : b-i)); return m; };
    if(side(rowInk,y0,y1,1)>0.85) ok++; if(side(rowInk,y0,y1,-1)>0.85) ok++; if(side(colInk,x0,x1,1)>0.85) ok++; if(side(colInk,x0,x1,-1)>0.85) ok++;
    let inner=0, tot=0; for(let y=y0+3*band;y<=y1-3*band;y+=2) for(let x=x0+3*band;x<=x1-3*band;x+=2){ tot++; if(!isBg(idx[y*w+x])) inner++; }
    S.frameLogo= ok===4 && tot>0 && inner/tot<0.4; }
}

/* ---------- yarn map UI ---------- */
function renderYarnMap(){
  const box=$("ymap"); box.innerHTML="";
  if(S.plain){ box.innerHTML='<div class="photoNote">Plain mat: only the background colour is used.</div>'; $("yarnCount").textContent=""; return; }
  if(S.photo){ box.innerHTML='<div class="photoNote">Kept as a photo: the image is placed as it is, without tracing or yarn colours. Untick “Keep as a photo” to trace it instead.</div>'; $("yarnCount").textContent="photo"; return; }
  if(!S.clusters.length){ box.innerHTML='<div class="empty">Colours found in the logo appear here once it is loaded.</div>'; return; }
  const total=S.clusters.reduce((a,c)=>a+c.count,0)||1, p=pal();
  S.clusters.forEach((c,k)=>{
    const shown = c.bg ? (yarnBy(p,S.bg)||yarnBy(p,c.yarn)) : yarnBy(p,c.yarn);
    const y=shown; const row=document.createElement("div"); row.className="yrow"+(c.bg?" isbg":"");
    const de=c.de<5?["good","close"]:c.de<12?["ok","fair"]:["far","far"];
    const byOrder = !c.bg && S.logoYarn!=="auto" && c.yarn===S.logoYarn;
    row.innerHTML=`<span class="orig" style="background:${c.hex}" title="Logo colour ${c.hex}"></span><span class="arrow" aria-hidden="true">→</span><span class="chip" style="background:${y.hex}"></span>`;
    const sel=document.createElement("select"); sel.id="yarn-"+k; sel.setAttribute("aria-label","Yarn for logo colour "+(k+1));
    fillSelect(sel, YARNS[p].map(o=>[o.label,o.label]), y.label); if(c.bg){ sel.disabled=true; sel.title="Set in Work order → Background colour"; }
    if(c.grad){ row.querySelector(".orig").style.background=`linear-gradient(90deg,${c.grad.stops.map(st=>st.hex).join(",")})`; row.title="Gradient kept as a gradient. Pick a yarn to make it one flat colour."; }
    sel.addEventListener("change",()=>{ c.yarn=sel.value; c.grad=null; c.de=de2000(c.lab,yarnBy(p,c.yarn).lab); renderYarnMap(); retrace(); });
    row.appendChild(sel);
    const meta=document.createElement("div"); meta.className="meta";
    meta.innerHTML=`<label><input type="checkbox" id="bg-${k}" ${c.bg?"checked":""}> Mat background</label><span>${(100*c.count/total).toFixed(1)}% ${c.bg?"":byOrder?'<span class="de set" title="Logo colour from the work order">set by order</span>':`<span class="de ${de[0]}" title="Colour difference ΔE2000 = ${c.de.toFixed(1)}">ΔE ${c.de.toFixed(1)} ${de[1]}</span>`}</span>`;
    meta.querySelector("input").addEventListener("change",e=>{ c.bg=e.target.checked; if(c.bg && S.bgSrc!=="user" && S.bgSrc!=="instr"){ S.bg=c.yarn; fillYarnSelects(); } if(!c.bg) applyLogoYarn(); computeBBox(); renderYarnMap(); retrace(); });
    row.appendChild(meta); box.appendChild(row);
  });
  const used=new Set(S.clusters.filter(c=>!c.bg).map(c=>c.yarn)); $("yarnCount").textContent=used.size+" logo yarn"+(used.size===1?"":"s");
}

/* ---------- tracing (in a worker) ---------- */
let worker=null;
function getWorker(){
  if(worker) return worker;
  const src=window.MATSTUDIO_WORKER? "" : $("tracerSrc").textContent + "\n" + $("fitSrc").textContent + `
  self.onmessage=function(e){ var m=e.data, T=self.ImageTracer, w=m.w, h=m.h, out=[];
    var o=T.checkoptions(m.opts);
    function fitLayer(ins){ return ins.map(function(p){ var pts=p.points.map(function(q){ return {x:q.x,y:q.y}; });
        var segs=FIT.fitClosed(pts,m.fit)||[]; return {segments:segs,isholepath:p.isholepath,holechildren:p.holechildren}; }); }
    for(var L=0;L<m.masks.length;L++){ var mk=m.masks[L], arr=new Array(h+2);
      for(var j=0;j<h+2;j++){ var row=new Array(w+2); row.fill(-1); if(j>0&&j<=h){ var off=(j-1)*w; for(var i=0;i<w;i++) row[i+1]=mk[off+i]; } arr[j]=row; }
      var ii={array:arr,palette:[{r:0,g:0,b:0,a:255},{r:255,g:255,b:255,a:255}]};
      out.push(fitLayer(T.internodes(T.pathscan(T.layeringstep(ii,1),o.pathomit),o)));
      self.postMessage({job:m.job,progress:L+1,of:m.masks.length}); }
    self.postMessage({job:m.job,layers:out}); };`;
  worker= window.MATSTUDIO_WORKER ? new Worker(window.MATSTUDIO_WORKER) : new Worker(URL.createObjectURL(new Blob([src],{type:"text/javascript"})));
  worker.onmessage=onTrace; worker.onerror=e=>{ busy(null); toast("Tracing failed: "+(e.message||"worker error")); };
  return worker;
}
let retraceT=0;
function retrace(){ clearTimeout(retraceT); retraceT=setTimeout(doTrace,60); render(); }
function doTrace(){
  if(S.photo && S.work){ S.layers=[]; if(S.photoFit==="cut") computeBBox(); else S.bbox={x:0,y:0,w:S.work.w,h:S.work.h}; S.traceJob++; busy(null); preparePhoto(); renderYarnMap(); render(); updateSpec(); return; }
  if(!S.idx) return;
  const {w,h}=S.work, N=w*h, p=pal();
  const groups=new Map();
  S.clusters.forEach((c,k)=>{ if(c.bg) return; const key=gradKey(c,k); let g=groups.get(key); if(!g){ g={yarn:c.yarn,grad:c.grad||null,ks:[],count:0}; groups.set(key,g);} g.ks.push(k); g.count+=c.count; });
  const order=[...groups.values()].sort((a,b)=>b.count-a.count);
  const layerOf=new Int16Array(256).fill(-1); order.forEach((g,li)=>g.ks.forEach(k=>layerOf[k]=li));
  const lay=layout(), mmPerPx=lay.k||1, dpx=S.minDetail/mmPerPx;
  // each colour's own pixels; thin strokes of even width (outlines, script, rules) are redrawn as one even line first
  const own=order.map((g,li)=>{ const m=new Uint8Array(N); for(let i=0;i<N;i++) m[i]= layerOf[S.idx[i]]===li ? 1:0; return m; });
  /* a small mark made of two colours (OCO 5192668: the thin, pale strokes of the (R) went light grey, the rest orange) is one colour in
     the designer's file: a piece under 5% of the logo's size takes its main colour throughout */
  if(window.SMALL_ONE!==false && own.length>=2){ const nl=own.length, lyr=new Int8Array(N).fill(-1); for(let li=0;li<nl;li++){ const m=own[li]; for(let i=0;i<N;i++) if(m[i]) lyr[i]=li; }
    const cc=components(w,h,i=>lyr[i]>=0,()=>true); let X0=w,Y0=h,X1=-1,Y1=-1; for(let q=1;q<=cc.n;q++){ if(cc.x0[q]<X0)X0=cc.x0[q]; if(cc.y0[q]<Y0)Y0=cc.y0[q]; if(cc.x1[q]>X1)X1=cc.x1[q]; if(cc.y1[q]>Y1)Y1=cc.y1[q]; }
    const L=Math.max(X1-X0,Y1-Y0), small=new Uint8Array(cc.n+1); let anyS=0; for(let q=1;q<=cc.n;q++) if(cc.size[q]>=20 && Math.max(cc.x1[q]-cc.x0[q],cc.y1[q]-cc.y0[q])<=0.05*L){ small[q]=1; anyS=1; }
    if(anyS){ /* a ring and the letter inside it (the circle and the R of a (R)) are one mark */
      const par=Int32Array.from({length:cc.n+1},(_,k)=>k), fnd=k=>{ while(par[k]!==k){ par[k]=par[par[k]]; k=par[k]; } return k; }, sm=[]; for(let q=1;q<=cc.n;q++) if(small[q]) sm.push(q);
      for(const a of sm) for(const b of sm){ if(b<=a) continue; if(cc.x0[b]>=cc.x0[a]-1 && cc.x1[b]<=cc.x1[a]+1 && cc.y0[b]>=cc.y0[a]-1 && cc.y1[b]<=cc.y1[a]+1 || cc.x0[a]>=cc.x0[b]-1 && cc.x1[a]<=cc.x1[b]+1 && cc.y0[a]>=cc.y0[b]-1 && cc.y1[a]<=cc.y1[b]+1) par[fnd(a)]=fnd(b); }
      const ct=new Float64Array((cc.n+1)*nl), cq=new Float64Array((cc.n+1)*nl), pe=new Float64Array((cc.n+1)*nl); for(let i=0;i<N;i++){ const q=cc.lab[i]; if(!q || !small[q]) continue; ct[fnd(q)*nl+lyr[i]]++; cq[q*nl+lyr[i]]++;
        const x=i%w; if((x>0&&lyr[i-1]<0)||(x<w-1&&lyr[i+1]<0)||(i>=w&&lyr[i-w]<0)||(i<N-w&&lyr[i+w]<0)) pe[q*nl+lyr[i]]++; }
      /* an outline: one piece holding both colours whose outer edge is mostly the neutral one (La Salvetat's white-rimmed orange accent) */
      const outl=new Uint8Array(cc.n+1); for(const q of sm){ let used=0,tot=0,pt=0; for(let li=0;li<nl;li++){ if(cq[q*nl+li]>0) used++; tot+=cq[q*nl+li]; pt+=pe[q*nl+li]; } if(used<2 || !pt) continue;
        for(let li=0;li<nl;li++) if(pe[q*nl+li]>=0.7*pt && cq[q*nl+li]<0.95*tot) outl[fnd(q)]=1; }
      const chr=order.map(g=>{ const y=yarnBy(pal(),g.yarn), c=S.clusters[g.ks[0]]; return y? chromaOf(y.lab) : c? chromaOf(c.lab) : 0; });
      const to=new Int16Array(cc.n+1).fill(-1); for(const q of sm){ if(fnd(q)!==q) continue; let b=0,tot=0,used=0; for(let li=0;li<nl;li++){ const v=ct[q*nl+li]; tot+=v; if(v>0) used++; if(v>ct[q*nl+b]) b=li; }
        if(used!==2) continue; let o=-1; for(let li=0;li<nl;li++) if(li!==b && ct[q*nl+li]>0) o=li;
        /* thin strokes fade toward the page: when one colour is neutral and the other vivid, the vivid one is the mark's colour */
        if(!outl[q] && chr[b]<12 && chr[o]>=25 && ct[q*nl+o]>=0.25*tot) to[q]=o; /* only the faded case: an outline of another colour (La Salvetat's white round teal letters) stays */ }
      for(let i=0;i<N;i++){ const q=cc.lab[i]; if(!q || !small[q]) continue; const r=to[fnd(q)]; if(r>=0 && lyr[i]!==r){ own[lyr[i]][i]=0; own[r][i]=1; } } } }
  // A line of lettering too small to tuft (Mason Brewing 5185628: "BREWERY · TAPROOM · CORNWALL" at about 2 cm under a 10 cm
  // "M"): designers leave it out. The top or bottom line, under 24 mm high and under 0.3 of the logo's biggest lettering, goes.
  /* v47: only lines too small to tuft at all. J&H 5186515 "INDEPENDENT VEHICLE SPECIALIST" (10 mm) was dropped and the designer
     called it missing; the Mason designer had dropped a 16 mm line. A missing line is the worse fault, so keep from 8 mm up. */
  /* unless the customer allows it: "If the small text is not visible, please remove it" (TruckFix 5166203) -> lines under 24 mm go */
  /* grain: a logo photographed on a textured page (Gemma Atkin 5191445: white script on grey felt) leaves dozens of specks of a few
     source pixels around the strokes; the designer's lines are clean. Many such specks = texture: drop them all. */
  S.grainDropped=0; if(!S.keepThin && !S.keepAll && window.GRAIN_DROP!==false){ const up=Math.max(1,S.upscale||1), maxA=Math.max(6,10*up*up);
    for(const m of own){ const cc=components(w,h,i=>m[i]===1,()=>true), tiny=[]; for(let q=1;q<=cc.n;q++) if(cc.size[q]<=maxA && Math.max(cc.x1[q]-cc.x0[q],cc.y1[q]-cc.y0[q])<=4*up) tiny.push(q);
      if(tiny.length>=400 && tiny.length>=0.5*cc.n){ /* only real texture: a JPEG's few dozen specks can include a comma (KRAPEtrans 5190801) */ const kill=new Uint8Array(cc.n+1); for(const q of tiny) kill[q]=1; for(let i=0;i<w*h;i++) if(m[i] && kill[cc.lab[i]]) m[i]=0; S.grainDropped+=tiny.length;
        /* the grain also sits on the strokes' edges as hairs: open the mask by one pixel, then drop the specks that leaves */
        const op=morph(morph(m,w,h,false,1),w,h,true,1); for(let i=0;i<w*h;i++) m[i]=m[i]&&op[i]?1:0;
        const c2=components(w,h,i=>m[i]===1,()=>true), k2=new Uint8Array(c2.n+1); for(let q=1;q<=c2.n;q++) if(c2.size[q]<=maxA) k2[q]=1; for(let i=0;i<w*h;i++) if(m[i] && k2[c2.lab[i]]) m[i]=0; } } }
  const TINY_MM= S.dropSmallOk? 24 : 8; S.tinyDropped=null;
  if(!S.keepThin && window.TINY_DROP!==false){ const any=new Uint8Array(w*h); for(const m of own) for(let i=0;i<w*h;i++) if(m[i]) any[i]=1;
    const cc=components(w,h,i=>any[i]===1,()=>true), items=[]; for(let q=1;q<=cc.n;q++){ const hh=cc.y1[q]-cc.y0[q]+1; if(cc.size[q]>=6 && hh>=3) items.push({q,x0:cc.x0[q],x1:cc.x1[q],y0:cc.y0[q],y1:cc.y1[q],h:hh,cy:(cc.y0[q]+cc.y1[q])/2}); }
    items.sort((a,b)=>a.x0-b.x0); const lines=[];
    for(const o of items){ let L=lines.find(l=>Math.abs(l.cy-o.cy)<0.35*l.h && o.h<1.6*l.h && o.h>0.5*l.h && o.x0-l.x1<2.5*l.h); if(!L){ L={cy:o.cy,h:o.h,x0:o.x0,x1:o.x1,y0:o.y0,y1:o.y1,qs:[],hs:[]}; lines.push(L); } L.qs.push(o.q); L.hs.push(o.h); L.x1=Math.max(L.x1,o.x1); L.y0=Math.min(L.y0,o.y0); L.y1=Math.max(L.y1,o.y1); }
    const text=lines.filter(l=>l.qs.length>=6).map(l=>{ const a=l.hs.slice().sort((x,y)=>x-y); l.med=a[a.length>>1]; return l; });
    const words=lines.filter(l=>l.qs.length>=3).map(l=>{ const a=l.hs.slice().sort((x,y)=>x-y); return a[a.length>>1]; });
    if(text.length>=1 && words.length>=2){ const big=Math.max(...words), top=Math.min(...items.map(o=>o.y0)), bot=Math.max(...items.map(o=>o.y1));
      for(const L of text){ const mm=L.med*mmPerPx; if(mm>=TINY_MM || L.med>=0.3*big) continue; const edge= L.y1>=bot-2 || L.y0<=top+2; if(!edge) continue;
        const kill=new Set(L.qs); for(const o of items) if(o.x0>=L.x0-2&&o.x1<=L.x1+2&&o.y0>=L.y0-2&&o.y1<=L.y1+2) kill.add(o.q);
        for(const m of own) for(let i=0;i<w*h;i++) if(m[i] && kill.has(cc.lab[i])) m[i]=0; S.tinyDropped=(S.tinyDropped?S.tinyDropped+"; ":"")+L.qs.length+" letters, "+Math.round(mm)+" mm high"; } } }
  const keeps=own.map(m=>S.keepThin? null : smallSymbols(m,w,h,30/mmPerPx)), pre= keeps.some(Boolean)? own.map(m=>m.slice()) : null;
  S.evenDbg=[]; if(!S.keepThin && window.EVEN_STROKES!==false) own.forEach(m=>S.evenDbg.push(evenStrokes(m,w,h,MIN_STROKE_MM/2/mmPerPx)));
  if(pre){ const R=Math.ceil(MIN_STROKE_MM/2/mmPerPx)+1; for(const kp of keeps) if(kp) for(const [x0,y0,x1,y1] of kp) for(let y=Math.max(0,y0-R);y<=Math.min(h-1,y1+R);y++) for(let x=Math.max(0,x0-R);x<=Math.min(w-1,x1+R);x++){ const i=y*w+x; own.forEach((m,li)=>m[i]=pre[li][i]); } }
  const masks=own.map(m=>m.slice()); if(S.build==="stacked") for(let li=masks.length-2;li>=0;li--){ const a=masks[li], b=masks[li+1]; for(let i=0;i<N;i++) if(b[i]) a[i]=1; }
  // Designers never leave a stroke thinner than about 4-5 mm on the mat (it would not tuft): thin lines, hairline
  // rings and light lettering are thickened to the minimum; strokes already thicker are untouched.
  if(!S.keepThin){ // a small ® or © keeps its own drawing in every layer: thickened, it fills in to a dot (Burger King 5168479)
    const R=Math.ceil(MIN_STROKE_MM/2/mmPerPx)+1, boxes=[].concat(...keeps.filter(Boolean)).map(([x0,y0,x1,y1])=>[Math.max(0,x0-R),Math.max(0,y0-R),Math.min(w-1,x1+R),Math.min(h-1,y1+R)]);
    const saved=masks.map(m=>boxes.map(([x0,y0,x1,y1])=>{ const a=[]; for(let y=y0;y<=y1;y++) for(let x=x0;x<=x1;x++) a.push(m[y*w+x]); return a; }));
    masks.forEach(m=>thickenThin(m,w,h,MIN_STROKE_MM/2/mmPerPx));
    masks.forEach((m,li)=>boxes.forEach(([x0,y0,x1,y1],b)=>{ const a=saved[li][b]; let j=0; for(let y=y0;y<=y1;y++) for(let x=x0;x<=x1;x++) m[y*w+x]=a[j++]; })); }
  const opts={pathomit:Math.max(8,Math.round(dpx*3)),rightangleenhance:false};
  const rs=Math.max(w,h)/1400; // detail windows scale with the working resolution
  // enlarged low-res artwork: one source pixel is several work pixels, so JPEG ripples along edges are that big too;
  // fitting tolerances grow with the enlargement so straight edges come out straight (Ressos 5157439)
  const fitScale=Math.min(window.FIT_SCALE_MAX||5, Math.max(window.FIT_BASE||1, 1+(window.FIT_SCALE_K||1.0)*((S.upscale||1)-1))); // JPEG ripples on curves: designers want smooth arcs (METRO 5159552)
  const fit={round:S.roundMM>0? S.roundMM/mmPerPx : 0, tol:(0.45+S.smooth*0.15)*fitScale, lineTol:0.6*fitScale, lineBias:0.06, minLine:Math.max(Math.round(14*rs),Math.round(6/mmPerPx)), trim:Math.round(3*rs), k:Math.round(4*rs), cornerAngle:1.0, cornerCut:1.2*rs, capAngle:1.75, keepAngle:0.9, capLen:S.roundMM>0? 2.6*S.roundMM/mmPerPx : 0, smoothPasses:Math.round(4*rs*(window.SMOOTH_K||1)), sharp:(S.upscale||1)<=(window.SHARP_UP||4)};
  S.pendingOrder=order; S.traceJob++; busy("Tracing "+order.length+" colour layer"+(order.length===1?"":"s")+"…");
  if(!order.length){ S.layers=[]; busy(null); render(); updateSpec(); return; }
  getWorker().postMessage({job:S.traceJob,w,h,masks,opts,fit});
}
function onTrace(e){
  const m=e.data; if(m.job!==S.traceJob || S.plain) return;
  if(m.progress){ busy("Tracing layer "+m.progress+" of "+m.of+"…"); return; }
  const p=pal();
  S.layers=m.layers.map((tl,li)=>{ const y=yarnBy(p,S.pendingOrder[li].yarn); return {yarn:y, grad:S.pendingOrder[li].grad||null, paths:geomFromTrace(tl)}; }).filter(l=>l.yarn||l.grad); // a style change while tracing can leave a yarn of the old range

  S.enlarged=enlargeSmallText(S.layers, layout().k||1);
  snapGeometry(S.layers, layout().k||1);
  S.layers.forEach(L=>{ L.d=L.paths.map(contoursToD).join(" "); L.p2d=new Path2D(L.d); });
  busy(null); render(); updateSpec();
}
function geomFromTrace(tl){
  const fwd=p=>{ const s=p.segments; return {x0:s[0].x1,y0:s[0].y1,segs:s.map(g=>g.type==="C"?["C",g.x2,g.y2,g.x3,g.y3,g.x4,g.y4]:g.type==="Q"?["Q",g.x2,g.y2,g.x3,g.y3]:["L",g.x2,g.y2])}; };
  const endOf=g=>g.type==="C"?[g.x4,g.y4]:g.type==="Q"?[g.x3,g.y3]:[g.x2,g.y2];
  const rev=p=>{ const s=p.segments, st=endOf(s[s.length-1]); const segs=[];
    for(let i=s.length-1;i>=0;i--){ const g=s[i]; segs.push(g.type==="C"?["C",g.x3,g.y3,g.x2,g.y2,g.x1,g.y1]:g.type==="Q"?["Q",g.x2,g.y2,g.x1,g.y1]:["L",g.x1,g.y1]); } return {x0:st[0],y0:st[1],segs}; };
  const out=[]; for(const p of tl){ if(p.isholepath||!p.segments.length) continue; const cs=[fwd(p)]; for(const hi of p.holechildren){ const hp=tl[hi]; if(hp&&hp.segments.length) cs.push(rev(hp)); } out.push(cs); }
  return out;
}
/* Alignment pass: near-horizontal/vertical straight edges become exact, and horizontal edges that sit at
   almost the same height across letters (baseline, cap height, serif bottoms) snap to one shared line. */
function snapGeometry(layers, mmPerPx){
  const angTol=Math.tan(3*Math.PI/180), minLen=Math.max(4, 2/mmPerPx), yTol=Math.max(1.5, 1.5/mmPerPx);
  // point access: point i of a contour (0..m), where point m == point 0
  const ptOf=(ct,i)=>{ const m=ct.segs.length; if(i===0||i===m) return [ct.x0,ct.y0]; const s=ct.segs[i-1]; return s[0]==="C"?[s[5],s[6]]:[s[1],s[2]]; };
  const shiftEnd=(s,dx,dy)=>{ if(s[0]==="C"){ s[3]+=dx; s[4]+=dy; s[5]+=dx; s[6]+=dy; } else { s[1]+=dx; s[2]+=dy; } };
  const shiftStartHandle=(s,dx,dy)=>{ if(s[0]==="C"){ s[1]+=dx; s[2]+=dy; } };
  const movePt=(ct,i,dx,dy)=>{ const m=ct.segs.length; if(!dx&&!dy) return;
    if(i===0||i===m){ ct.x0+=dx; ct.y0+=dy; shiftEnd(ct.segs[m-1],dx,dy); shiftStartHandle(ct.segs[0],dx,dy); }
    else { shiftEnd(ct.segs[i-1],dx,dy); shiftStartHandle(ct.segs[i],dx,dy); } };
  const contours=[]; for(const L of layers) for(const cs of L.paths) for(const ct of cs) contours.push(ct);
  const H=[];
  for(const ct of contours){ const m=ct.segs.length;
    for(let j=0;j<m;j++){ if(ct.segs[j][0]!=="L") continue; const a=ptOf(ct,j), b=ptOf(ct,j+1), dx=b[0]-a[0], dy=b[1]-a[1], len=Math.hypot(dx,dy);
      if(len<minLen) continue;
      if(Math.abs(dy)<=angTol*Math.abs(dx)) H.push({ct,j,y:(a[1]+b[1])/2,len});
      else if(Math.abs(dx)<=angTol*Math.abs(dy)){ const x=(a[0]+b[0])/2; movePt(ct,j,x-a[0],0); movePt(ct,j+1,x-b[0],0); } } }
  // cluster horizontal edges by height (length-weighted)
  H.sort((p,q)=>p.y-q.y); const groups=[];
  for(const e of H){ const g=groups[groups.length-1]; if(g && e.y-g.lastY<=yTol && e.y-g.firstY<=yTol*2){ g.items.push(e); g.lastY=e.y; } else groups.push({items:[e],firstY:e.y,lastY:e.y}); }
  for(const g of groups){ const W=g.items.reduce((s,e)=>s+e.len,0), y=g.items.reduce((s,e)=>s+e.y*e.len,0)/W;
    for(const e of g.items){ const a=ptOf(e.ct,e.j), b=ptOf(e.ct,e.j+1); movePt(e.ct,e.j,0,y-a[1]); movePt(e.ct,e.j+1,0,y-b[1]); } }
}
const f2=v=>Math.round(v*100)/100;
function contoursToD(cs){ return cs.map(c=>"M"+f2(c.x0)+" "+f2(c.y0)+c.segs.map(s=>s[0]==="C"?"C"+s.slice(1).map(f2).join(" "):s[0]==="Q"?"Q"+f2(s[1])+" "+f2(s[2])+" "+f2(s[3])+" "+f2(s[4]):"L"+f2(s[1])+" "+f2(s[2])).join("")+"Z").join(""); }

/* ---------- mat outline (shared by preview and every export) ---------- */
const KAPPA=0.5523;
function shapeOutline(L,inset){
  const W=L.matW, H=L.matH, i=inset||0, K=KAPPA, segs=[]; let x0=0,y0=0;
  const ell=(cx,cy,rx,ry)=>{ x0=cx+rx; y0=cy;
    segs.push(["C",cx+rx,cy+K*ry,cx+K*rx,cy+ry,cx,cy+ry],["C",cx-K*rx,cy+ry,cx-rx,cy+K*ry,cx-rx,cy],["C",cx-rx,cy-K*ry,cx-K*rx,cy-ry,cx,cy-ry],["C",cx+K*rx,cy-ry,cx+rx,cy-K*ry,cx+rx,cy]); };
  if(S.corner==="oval") ell(W/2,H/2,W/2-i,H/2-i);
  else if(S.corner==="circle"){ const r=Math.min(W,H)/2-i; ell(W/2,H/2,r,r); }
  else if(S.corner==="arch"){ // flat bottom, half-ellipse top (e.g. "1/2 rond 1m40 diameter, 1m radius" = 140 × 100 cm)
    const rx=W/2-i, ry=H-2*i, cx=W/2, by=H-i; x0=cx-rx; y0=by;
    segs.push(["L",cx+rx,by],["C",cx+rx,by-K*ry,cx+K*rx,by-ry,cx,by-ry],["C",cx-K*rx,by-ry,cx-rx,by-K*ry,cx-rx,by]); }
  else { const r=S.corner==="rounded"? Math.max(0,Math.min(W,H)*0.06-i) : 0, x=i, y=i, w=W-2*i, h=H-2*i;
    if(r<=0){ x0=x; y0=y; segs.push(["L",x+w,y],["L",x+w,y+h],["L",x,y+h],["L",x,y]); }
    else { const k=K*r; x0=x+r; y0=y;
      segs.push(["L",x+w-r,y],["C",x+w-r+k,y,x+w,y+r-k,x+w,y+r],["L",x+w,y+h-r],["C",x+w,y+h-r+k,x+w-r+k,y+h,x+w-r,y+h],
        ["L",x+r,y+h],["C",x+r-k,y+h,x,y+h-r+k,x,y+h-r],["L",x,y+r],["C",x,y+r-k,x+r-k,y,x+r,y]); } }
  return {x0,y0,segs};
}
function tracePath(ctx,o){ ctx.beginPath(); ctx.moveTo(o.x0,o.y0); for(const g of o.segs){ if(g[0]==="L") ctx.lineTo(g[1],g[2]); else ctx.bezierCurveTo(g[1],g[2],g[3],g[4],g[5],g[6]); } ctx.closePath(); }
// polygon points of a contour (curves flattened), mapped through map(x,y)
function flattenContour(ct,map,step){
  const pts=[map(ct.x0,ct.y0)]; let x=ct.x0,y=ct.y0;
  for(const g of ct.segs){
    if(g[0]==="L"){ x=g[1]; y=g[2]; pts.push(map(x,y)); }
    else if(g[0]==="C"){ const [_,ax,ay,bx,by,ex,ey]=g; const P0=map(x,y),P1=map(ax,ay),P2=map(bx,by),P3=map(ex,ey);
      const len=Math.hypot(P1[0]-P0[0],P1[1]-P0[1])+Math.hypot(P2[0]-P1[0],P2[1]-P1[1])+Math.hypot(P3[0]-P2[0],P3[1]-P2[1]); const n=Math.max(4,Math.min(96,Math.ceil(len/step)));
      for(let k=1;k<=n;k++){ const t=k/n, mt=1-t, a=mt*mt*mt, b=3*mt*mt*t, c=3*mt*t*t, d=t*t*t; pts.push([a*P0[0]+b*P1[0]+c*P2[0]+d*P3[0], a*P0[1]+b*P1[1]+c*P2[1]+d*P3[1]]); } x=ex; y=ey; }
    else { const [_,qx,qy,ex,ey]=g; const n=8; for(let k=1;k<=n;k++){ const t=k/n,a=(1-t)*(1-t),b=2*(1-t)*t,c=t*t; pts.push(map(a*x+b*qx+c*ex,a*y+b*qy+c*ey)); } x=ex; y=ey; } }
  return pts;
}

/* ---------- layout (all in mm) ---------- */
function layout(){
  const matW=S.w*10, matH=S.h*10, bw=S.border!=="none"? S.borderW*10 : 0, edge=S.edgeCm? S.edgeCm*10 : null;
  /* "FOTO REALISTA PONER EN TODO EL FELPUDO" on a clean logo (5166210): the photo is not used (reqPhoto), so neither is the
     whole-mat fill that came with it; the designer drew the logo at its normal size */
  const fillOn=S.fill && !(S.photoReq && !S.photo);
  let margin= edge!=null && !S.innerPanel ? edge : Math.min(matW,matH)*(fillOn||S.frameLogo?0.03:0.07), panel=null, off=bw;
  if(S.innerPanel && !S.plain){ const e=edge!=null? edge : Math.min(matW,matH)*0.1; panel={x:bw+e,y:bw+e,w:matW-2*(bw+e),h:matH-2*(bw+e),yarn:S.innerPanel}; off=bw+e; margin=Math.min(panel.w,panel.h)*0.12; }
  let frame=null; if(S.frameLine && !S.innerPanel){ const fi=Math.min(50,Math.min(matW,matH)*0.06), fw=Math.max(8,Math.min(matW,matH)*0.01); frame={x:bw+fi,y:bw+fi,w:matW-2*(bw+fi),h:matH-2*(bw+fi),t:fw}; off=bw+fi+fw; margin=Math.min(frame.w,frame.h)*0.08; }
  /* the mat drawn on the customer's sheet is the mat: it fills it, edge to edge, everything where the customer put it (Kyriad 5190842: the K runs off the mat's edge) */
  const bb= S.matMockFull && S.work && (!S.bigger||S.bigger===1) && !S.logoCm ? {x:0,y:0,w:S.work.w,h:S.work.h} : (S.bbox||{x:0,y:0,w:1,h:1}), a=bb.w/bb.h;
  let aw=matW-2*(off+margin), ah=matH-2*(off+margin), ccy=matH/2;
  if(S.corner==="oval"||S.corner==="circle"){ // largest box of the logo's proportions inside the ellipse
    const rx=(S.corner==="circle"?Math.min(matW,matH):matW)/2-bw, ry=(S.corner==="circle"?Math.min(matW,matH):matH)/2-bw;
    const v=1/Math.sqrt(a*a/(rx*rx)+1/(ry*ry)); aw=2*a*v*0.88; ah=2*v*0.88; }
  else if(S.corner==="arch"){ // box standing on the flat bottom, under the half-ellipse
    const rx=matW/2-bw, ry=matH-2*bw, t=1/Math.sqrt(a*a/(4*rx*rx)+1/(ry*ry)); aw=a*t*0.82; ah=t*0.82; ccy=matH-bw-t*0.5; }
  let k=Math.max(1e-6,Math.min(aw/bb.w, ah/bb.h))*(fillOn||S.frameLogo?Math.max(S.scale,1):S.scale);
  { const kMax=Math.min((matW-2*(off+Math.min(matW,matH)*0.02))/bb.w,(matH-2*(off+Math.min(matW,matH)*0.02))/bb.h); // never closer than 2% to the edge
    if(S.logoCm && S.logoCm.v>0){ k=Math.min(kMax, S.logoCm.v*10/(S.logoCm.dim==="h"? bb.h : bb.w)); }
    else if(S.bigger && S.bigger!==1) k=Math.min(kMax, k*S.bigger);
    if(S.corner==="circle" && S.roundBadge) k=(Math.min(matW,matH)-2*bw)/Math.max(bb.w,bb.h); /* the badge's edge is the mat's edge */ }
  if(S.matMockFull && S.work && (!S.bigger||S.bigger===1) && !S.logoCm && bb.w===S.work.w) k=Math.min((matW-2*bw)/bb.w,(matH-2*bw)/bb.h);
  /* a corner placement ("logo en haut à droite", Eiffage 5192060) means a small logo in that corner: the designer made it about 0.4 of the mat wide */
  if(S.alignX && S.alignY && !S.logoCm && (!S.bigger||S.bigger===1) && !fillOn) k=Math.min(k, 0.42*matW/bb.w, 0.42*matH/bb.h);
  let cx=matW/2+S.dx/100*matW, cy=ccy+S.dy/100*matH;
  if(S.corner==="square"||S.corner==="rounded"){ const lw=bb.w*k, lh=bb.h*k, m0=off+margin;
    if(S.alignX==="left") cx=m0+lw/2+S.dx/100*matW; else if(S.alignX==="right") cx=matW-m0-lw/2+S.dx/100*matW;
    if(S.alignY==="top") cy=m0+lh/2+S.dy/100*matH; else if(S.alignY==="bottom") cy=matH-m0-lh/2+S.dy/100*matH; }
  if(S.photo && S.photoFit==="bleed" && S.srcCanvas && !S.plain){ k=Math.max((matW-2*bw)/bb.w,(matH-2*bw)/bb.h); cx=matW/2; cy=matH/2; }
  return {matW,matH,bw,k,panel,frame,tx:cx-(bb.x+bb.w/2)*k,ty:cy-(bb.y+bb.h/2)*k,logoW:bb.w*k,logoH:bb.h*k,
    radius:S.corner==="rounded"? Math.min(matW,matH)*0.06 : 0};
}

/* ---------- textures ---------- */
const TEX={};
function fiberTile(size,n,len,curl,alpha,seed){
  const c=document.createElement("canvas"); c.width=c.height=size; const x=c.getContext("2d"); const r=rng(seed);
  x.fillStyle="#808080"; x.fillRect(0,0,size,size); x.lineCap="round";
  for(let i=0;i<n;i++){ const px=r()*size, py=r()*size, a=r()*Math.PI*2, l=len*(0.5+r());
    x.strokeStyle= r()<0.5? `rgba(255,255,255,${alpha*(0.5+r())})` : `rgba(0,0,0,${alpha*(0.5+r())})`; x.lineWidth=0.8+r()*1.2;
    for(const ox of [-size,0,size]) for(const oy of [-size,0,size]){ x.beginPath(); x.moveTo(px+ox,py+oy);
      x.bezierCurveTo(px+ox+Math.cos(a+curl)*l*0.5, py+oy+Math.sin(a+curl)*l*0.5, px+ox+Math.cos(a-curl)*l*0.8, py+oy+Math.sin(a-curl)*l*0.8, px+ox+Math.cos(a)*l, py+oy+Math.sin(a)*l); x.stroke(); } }
  return c;
}
function speckTile(size,seed){
  const c=document.createElement("canvas"); c.width=c.height=size; const x=c.getContext("2d"); const r=rng(seed);
  x.fillStyle="#808080"; x.fillRect(0,0,size,size);
  for(let i=0;i<size*size/6;i++){ x.fillStyle= r()<0.5?`rgba(255,255,255,${0.12*r()})`:`rgba(0,0,0,${0.18*r()})`; x.fillRect(r()*size,r()*size,1+r()*1.5,1+r()*1.5); }
  return c;
}
function tex(name){
  if(TEX[name]) return TEX[name];
  if(name==="impression") TEX[name]={tile:fiberTile(256,1700,12,1.4,0.32,11),mm:70,alpha:0.85};
  else if(name==="pile") TEX[name]={tile:fiberTile(256,2600,6,0.6,0.22,5),mm:35,alpha:0.7};
  else if(name==="pileHD") TEX[name]={tile:fiberTile(256,3200,4,0.5,0.16,9),mm:28,alpha:0.55};
  else TEX[name]={tile:speckTile(256,3),mm:40,alpha:0.9};
  return TEX[name];
}

/* ---------- rendering ---------- */
function matPath(ctx,x,y,w,h,r){ ctx.beginPath(); if(r>0 && ctx.roundRect) ctx.roundRect(x,y,w,h,r); else ctx.rect(x,y,w,h); }
function cssVar(n){ return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); }
function drawMat(ctx, px, ox, oy, mode){ // px = canvas pixels per mm
  const L=layout(), p=pal(), st=STYLES[S.style];
  const bg=yarnBy(p,S.bg)||YARNS[p][0], bd=S.border==="none"?null:yarnBy(p,S.border);
  ctx.save(); ctx.translate(ox,oy); ctx.scale(px,px);
  // shadow
  const outer=shapeOutline(L,0), inner=bd?shapeOutline(L,L.bw):null;
  if(mode==="mockup"){ ctx.save(); ctx.shadowColor="rgba(0,0,0,.35)"; ctx.shadowBlur=14; ctx.shadowOffsetY=5;
    tracePath(ctx,outer); ctx.fillStyle=bd?bd.hex:bg.hex; ctx.fill(); ctx.restore(); }
  ctx.save(); tracePath(ctx,outer); ctx.clip();
  ctx.fillStyle=bd?bd.hex:bg.hex; ctx.fillRect(0,0,L.matW,L.matH);
  if(bd){ ctx.fillStyle=bg.hex; tracePath(ctx,inner); ctx.fill(); }
  if(L.panel){ const py=yarnBy(p,L.panel.yarn); if(py){ ctx.fillStyle=py.hex; ctx.fillRect(L.panel.x,L.panel.y,L.panel.w,L.panel.h); } }
  { const fy=frameYarn(p); if(L.frame && fy && !S.plain){ const f=L.frame; ctx.fillStyle=fy.hex; ctx.beginPath(); ctx.rect(f.x,f.y,f.w,f.h); ctx.rect(f.x+f.t,f.y+f.t,f.w-2*f.t,f.h-2*f.t); ctx.fill("evenodd"); } }
  // logo
  ctx.save(); ctx.transform(L.k,0,0,L.k,L.tx,L.ty);
  if(mode==="mockup" && st.tex==="impression" && !S.plain){
    for(const ly of S.layers){ ctx.save(); ctx.translate(0.7/L.k,0.9/L.k); ctx.fillStyle="rgba(0,0,0,.35)"; ctx.fill(ly.p2d,"evenodd"); ctx.restore(); }
  }
  if(!S.plain) for(const ly of S.layers){ if(!ly.grad&&!ly.yarn) continue; ctx.fillStyle=ly.grad? gradFill(ctx,ly.grad) : ly.yarn.hex; ctx.fill(ly.p2d,"evenodd"); }
  if(S.photo && S.srcCanvas && !S.plain){ ctx.imageSmoothingQuality="high"; const bb=S.bbox; ctx.drawImage(photoSource(),bb.x,bb.y,bb.w,bb.h); }
  ctx.restore();
  if(mode==="mockup"){
    const t=tex(st.tex), pat=ctx.createPattern(t.tile,"repeat"), s=t.mm/t.tile.width;
    pat.setTransform(new DOMMatrix().scale(s));
    ctx.globalCompositeOperation="overlay"; ctx.globalAlpha=t.alpha; ctx.fillStyle=pat; ctx.fillRect(0,0,L.matW,L.matH);
    ctx.globalCompositeOperation="source-over"; ctx.globalAlpha=1;
    if(st.tex==="scrape") drawHoles(ctx,L);
    // pile edge darkening
    const g=ctx.createLinearGradient(0,0,0,L.matH); g.addColorStop(0,"rgba(255,255,255,.06)"); g.addColorStop(1,"rgba(0,0,0,.10)"); ctx.fillStyle=g; ctx.fillRect(0,0,L.matW,L.matH);
    if(bd){ ctx.strokeStyle="rgba(0,0,0,.25)"; ctx.lineWidth=2; tracePath(ctx,inner); ctx.stroke(); }
  }
  ctx.restore();
  if(mode==="mockup"){ ctx.strokeStyle="rgba(0,0,0,.35)"; ctx.lineWidth=1.2; tracePath(ctx,outer); ctx.stroke(); }
  ctx.restore();
  return L;
}
function drawHoles(ctx,L){
  const sp=32, r=4.2, inset=Math.max(L.bw,14);
  for(let y=inset+sp/2, row=0; y<L.matH-inset; y+=sp*0.866, row++){
    for(let x=inset+(row%2?sp/2:0)+sp/4; x<L.matW-inset; x+=sp){
      ctx.beginPath(); ctx.ellipse(x,y,r,r*0.8,0,0,Math.PI*2); ctx.fillStyle="rgba(0,0,0,.62)"; ctx.fill();
      ctx.beginPath(); ctx.ellipse(x,y,r,r*0.8,0,0.1*Math.PI,0.9*Math.PI); ctx.strokeStyle="rgba(255,255,255,.22)"; ctx.lineWidth=0.8; ctx.stroke(); } }
}
function render(){
  const cv=$("cv"), stage=$("stage"), dpr=Math.min(2,window.devicePixelRatio||1);
  const W=stage.clientWidth; const L0=layout(); const pad=S.view==="proof"?54:26;
  const H=Math.min(Math.max(240, (W-2*pad)*L0.matH/L0.matW+2*pad), Math.max(320, window.innerHeight*0.7));
  cv.width=Math.round(W*dpr); cv.height=Math.round(H*dpr); cv.style.height=H+"px";
  const ctx=cv.getContext("2d"); ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,W,H);
  const px=Math.min((W-2*pad)/L0.matW,(H-2*pad)/L0.matH), ox=(W-L0.matW*px)/2, oy=(H-L0.matH*px)/2;
  const L=drawMat(ctx,px,ox,oy,S.view);
  if(S.view==="proof") drawDims(ctx,L,px,ox,oy);
  $("stageTitle").textContent=`${S.sizeMissing?"size needed":S.w+" × "+S.h+" cm"} · ${STYLES[S.style].label}`;
  const shapes=S.layers.reduce((a,l)=>a+l.paths.length,0);
  $("stats").innerHTML = S.plain? "<span>Plain mat, no logo</span>" : S.photo&&S.srcCanvas? `<span>Photo <b>${(L.logoW/10).toFixed(1)} × ${(L.logoH/10).toFixed(1)} cm</b></span><span>Placed as an image</span>` : S.idx? `<span>Logo <b>${(L.logoW/10).toFixed(1)} × ${(L.logoH/10).toFixed(1)} cm</b></span><span>Logo yarns <b>${S.layers.length}</b></span><span>Vector shapes <b>${shapes}</b></span><span>Smallest detail kept <b>${S.minDetail} mm</b></span>` : "<span>Load a logo to start.</span>";
}
function drawDims(ctx,L,px,ox,oy){
  const ink=cssVar("--muted")||"#555", acc=cssVar("--accent")||"#17646C";
  ctx.save(); ctx.strokeStyle=ink; ctx.fillStyle=ink; ctx.lineWidth=1; ctx.font="500 12px "+cssVar("--f-mono");
  const x0=ox,x1=ox+L.matW*px,y0=oy,y1=oy+L.matH*px, ty=y0-22, tx=x0-22;
  ctx.beginPath(); ctx.moveTo(x0,ty); ctx.lineTo(x1,ty); ctx.moveTo(x0,ty-5); ctx.lineTo(x0,ty+5); ctx.moveTo(x1,ty-5); ctx.lineTo(x1,ty+5);
  ctx.moveTo(tx,y0); ctx.lineTo(tx,y1); ctx.moveTo(tx-5,y0); ctx.lineTo(tx+5,y0); ctx.moveTo(tx-5,y1); ctx.lineTo(tx+5,y1); ctx.stroke();
  const lab=(t,x,y,rot)=>{ ctx.save(); ctx.translate(x,y); if(rot) ctx.rotate(-Math.PI/2); const w=ctx.measureText(t).width+10; ctx.fillStyle=cssVar("--stage"); ctx.fillRect(-w/2,-9,w,18); ctx.fillStyle=ink; ctx.textAlign="center"; ctx.textBaseline="middle"; ctx.fillText(t,0,0); ctx.restore(); };
  lab(S.w+" cm",(x0+x1)/2,ty); lab(S.h+" cm",tx,(y0+y1)/2,true);
  if(S.layers.length){ const bx=ox+(L.tx+S.bbox.x*L.k)*px, by=oy+(L.ty+S.bbox.y*L.k)*px, bw=L.logoW*px, bh=L.logoH*px;
    ctx.setLineDash([4,3]); ctx.strokeStyle=acc; ctx.strokeRect(bx,by,bw,bh); ctx.setLineDash([]);
    ctx.fillStyle=acc; ctx.textAlign="left"; ctx.textBaseline="top"; const t=`logo ${(L.logoW/10).toFixed(1)} × ${(L.logoH/10).toFixed(1)} cm`;
    const w=ctx.measureText(t).width+8; ctx.fillStyle=cssVar("--panel"); ctx.fillRect(bx,by+bh+4,w,17); ctx.fillStyle=acc; ctx.fillText(t,bx+4,by+bh+6); }
  ctx.restore();
}

/* ---------- photo mode ---------- */
// the image used when "Keep as a photo" is on: the original artwork (or selection), at most 3000 px on the long side
function photoSource(){
  const src=S.photoSrc||S.srcCanvas; if(!src) return null; return src; }
function preparePhoto(){
  const base=S.cropSrc||S.fullSrc||S.srcCanvas; if(!base){ S.photoSrc=null; return; }
  const bb=S.bbox, sx=base.width/S.work.w, sy=base.height/S.work.h, cw=bb.w*sx, ch=bb.h*sy;
  const k=Math.min(1,3000/Math.max(cw,ch)); const c=document.createElement("canvas"); c.width=Math.max(1,Math.round(cw*k)); c.height=Math.max(1,Math.round(ch*k));
  const x=c.getContext("2d"); x.imageSmoothingQuality="high"; x.drawImage(base,bb.x*sx,bb.y*sy,cw,ch,0,0,c.width,c.height);
  if(S.photoFit==="cut" && S.bgConn){ // cut the plain backdrop away (only the part connected to the image edge)
    const m=document.createElement("canvas"); m.width=bb.w; m.height=bb.h; const mx=m.getContext("2d"), id=mx.createImageData(bb.w,bb.h), W=S.work.w;
    for(let y=0;y<bb.h;y++) for(let xx=0;xx<bb.w;xx++){ id.data[(y*bb.w+xx)*4+3]= S.bgConn[(bb.y+y)*W+bb.x+xx]? 0 : 255; }
    mx.putImageData(id,0,0); x.globalCompositeOperation="destination-in"; x.imageSmoothingEnabled=true; x.drawImage(m,0,0,c.width,c.height); x.globalCompositeOperation="source-over"; }
  S.photoSrc=c; }
function photoJPEG(maxPx,q){ const src=photoSource(); const k=Math.min(1,maxPx/Math.max(src.width,src.height)); const c=document.createElement("canvas"); c.width=Math.round(src.width*k); c.height=Math.round(src.height*k);
  const x=c.getContext("2d"); const bgY=yarnBy(pal(),S.bg); x.fillStyle=bgY?bgY.hex:"#ffffff"; x.fillRect(0,0,c.width,c.height); x.drawImage(src,0,0,c.width,c.height);
  const b64=c.toDataURL("image/jpeg",q||0.92).split(",")[1]; return {w:c.width,h:c.height,b64,bin:atob(b64),canvas:c}; }

/* ---------- exports ---------- */
// Designers' files are drawn at 1:10 — 1 mm on the artboard = 1 cm on the mat (internal geometry is in real mm).
const FILE_SCALE=0.1;
const num=v=>{ const s=(Math.round(v*1000)/1000).toString(); return s==="-0"?"0":s; };
function specText(){
  const L=layout(), p=pal(), bg=yarnBy(p,S.bg), bd=S.border==="none"?null:yarnBy(p,S.border);
  const total=S.layers.length? S.clusters.filter(c=>!c.bg).reduce((a,c)=>a+c.count,0) : 0;
  const lines=[`Design ID:   ${S.id}`,`Style:       ${STYLES[S.style].label}`,`Mat size:    ${S.w} x ${S.h} cm`,`Mat shape:   ${({square:"rectangle",rounded:"rectangle, rounded corners",oval:"oval",circle:"circle",arch:"arch (half-round top)"})[S.corner]||S.corner}`,`File scale:  1:10 (1 mm in file = 1 cm on mat)`,
    `Background:  ${bg?bg.label:"-"}`,`Border:      ${bd? bd.label+" / "+S.borderW+" cm":"None"}`,`Logo colour: ${S.logoYarn==="auto"?"From logo":S.logoYarn==="set"?"Order colours "+S.logoSet.join(", "):S.logoYarn}`,
    `Logo size:   ${(L.logoW/10).toFixed(1)} x ${(L.logoH/10).toFixed(1)} cm`,`Corners:     ${S.roundMM>0? "rounded "+S.roundMM+" mm" : "sharp"}`, ``, `Logo yarns (share of logo area):`];
  for(const ly of S.layers){ const share=S.clusters.filter(c=>!c.bg&&(ly.grad? c.grad===ly.grad : !c.grad&&c.yarn===ly.yarn.label)).reduce((a,c)=>a+c.count,0);
    const name= ly.grad? "Gradient "+ly.grad.stops.map(st=>st.hex).join(" > ") : ly.yarn.label;
    lines.push(`  ${name.padEnd(22)} ${total? (100*share/total).toFixed(1).padStart(5)+"%":""}`); }
  if(S.plain){ lines.splice(lines.indexOf("Logo yarns (share of logo area):")-1); lines.push("","Plain mat: no logo."); }
  else if(S.photo&&S.srcCanvas){ lines.splice(lines.indexOf("Logo yarns (share of logo area):")-1); lines.push("",S.photoFit==="bleed"?"Artwork kept as a photo, filling the whole mat.":"Artwork kept as a photo, its plain backdrop cut away."); }
  else if(!S.layers.length) lines.push("  (no logo loaded)");
  const auto=[S.enlarged&&!S.photo? `Small text enlarged to about ${TARGET_TEXT_MM/10} cm high (${S.enlarged} line${S.enlarged>1?"s":""} under ${MIN_TEXT_MM[S.style]/10} cm).`:"", S.cleanup&&!S.photo? "Artwork is a photo or textured scan: cleaned up to the logo shapes only - check the lettering.":S.cleanupHint&&!S.photo? "Artwork looks like a photo or textured scan: try “Clean up a photo or scan”, or redraw.":"", S.bgNote,S.swapped&&S.swapped.length&&!S.photo? "Colour too close to the background, switched: "+S.swapped.join(", ")+".":""].filter(Boolean);
  if(auto.length) lines.push("",...auto);
  if(S.orderNotes&&S.orderNotes.length) lines.push("",...S.orderNotes);
  return lines.join("\n");
}
function updateSpec(){ $("spec").textContent=specText(); $("packNames").textContent=`${S.id}.ai, ${S.id}.wmf`; }

function buildSVG(){
  const L=layout(), p=pal(), bg=yarnBy(p,S.bg), bd=S.border==="none"?null:yarnBy(p,S.border);
  const shp=(inset,fill,id)=>`<path id="${id}" fill="${fill}" d="${contoursToD([shapeOutline(L,inset)])}"/>`;
  let s=`<?xml version="1.0" encoding="UTF-8"?>\n<!-- Design ${S.id} · ${STYLES[S.style].label} · ${S.w}x${S.h} cm · drawn 1:10 (1 mm = 1 cm on the mat) -->\n`;
  s+=`<svg xmlns="http://www.w3.org/2000/svg" width="${num(L.matW*FILE_SCALE)}mm" height="${num(L.matH*FILE_SCALE)}mm" viewBox="0 0 ${L.matW} ${L.matH}">\n<title>${S.id}</title>\n`;
  s+=`<g id="Mat">`+(bd? shp(0,bd.hex,"Border_"+safeId(bd.label)) + shp(L.bw,bg.hex,"Background_"+safeId(bg.label)) : shp(0,bg.hex,"Background_"+safeId(bg.label)))+`</g>\n`;
  if(L.panel){ const py=yarnBy(p,L.panel.yarn); if(py) s+=`<rect id="Panel_${safeId(py.label)}" x="${num(L.panel.x)}" y="${num(L.panel.y)}" width="${num(L.panel.w)}" height="${num(L.panel.h)}" fill="${py.hex}"/>\n`; }
  { const fy=frameYarn(p), F=L.frame; if(F && fy && !S.plain) s+=`<path id="Frame_${safeId(fy.label)}" fill-rule="evenodd" fill="${fy.hex}" d="M${num(F.x)} ${num(F.y)}h${num(F.w)}v${num(F.h)}h${num(-F.w)}z M${num(F.x+F.t)} ${num(F.y+F.t)}h${num(F.w-2*F.t)}v${num(F.h-2*F.t)}h${num(-(F.w-2*F.t))}z"/>\n`; }
  if(S.plain) return s+`</svg>\n`;
  s+=`<g id="Logo" transform="matrix(${L.k} 0 0 ${L.k} ${L.tx} ${L.ty})">\n`;
  if(S.photo && photoSource()){ const j=photoJPEG(3000,0.92); s+=`<image id="Photo" x="${S.bbox.x}" y="${S.bbox.y}" width="${S.bbox.w}" height="${S.bbox.h}" preserveAspectRatio="none" href="data:image/jpeg;base64,${j.b64}"/>\n`; }
  else S.layers.forEach((ly,li)=>{ let fill=ly.yarn.hex;
    if(ly.grad){ const g=ly.grad; s+=`<linearGradient id="G${li}" gradientUnits="userSpaceOnUse" x1="${num(g.x0)}" y1="${num(g.y0)}" x2="${num(g.x1)}" y2="${num(g.y1)}">${g.stops.map(st=>`<stop offset="${num(st.t)}" stop-color="${st.hex}"/>`).join("")}</linearGradient>\n`; fill=`url(#G${li})`; }
    s+=`<path id="${safeId(ly.grad?"Gradient_"+li:ly.yarn.label)}" data-yarn="${ly.grad?"gradient":ly.yarn.label}" fill="${fill}" fill-rule="evenodd" d="${ly.d}"/>\n`; });
  return s+`</g>\n</svg>\n`;
}
const safeId=t=>t.replace(/[^A-Za-z0-9]+/g,"_");

function pdfText(t){ return "("+[...t].map(ch=>{ const c=ch.charCodeAt(0); return c<32||c>126? "\\"+(c&255).toString(8).padStart(3,"0") : "()\\".includes(ch)? "\\"+ch : ch; }).join("")+")"; }
const SRGB_ICC="AAACTGxjbXMEQAAAbW50clJHQiBYWVogB+oACgAcAA8AJgAPYWNzcEFQUEwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPbWAAEAAAAA0y1sY21zAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALZGVzYwAAAQgAAAA2Y3BydAAAAUAAAABMd3RwdAAAAYwAAAAUY2hhZAAAAaAAAAAsclhZWgAAAcwAAAAUYlhZWgAAAeAAAAAUZ1hZWgAAAfQAAAAUclRSQwAAAggAAAAgZ1RSQwAAAggAAAAgYlRSQwAAAggAAAAgY2hybQAAAigAAAAkbWx1YwAAAAAAAAABAAAADGVuVVMAAAAaAAAAHABzAFIARwBCACAAYgB1AGkAbAB0AC0AaQBuAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAADAAAAAcAE4AbwAgAGMAbwBwAHkAcgBpAGcAaAB0ACwAIAB1AHMAZQAgAGYAcgBlAGUAbAB5WFlaIAAAAAAAAPbWAAEAAAAA0y1zZjMyAAAAAAABDEIAAAXe///zJQAAB5MAAP2Q///7of///aIAAAPcAADAblhZWiAAAAAAAABvoAAAOPUAAAOQWFlaIAAAAAAAACSfAAAPhAAAtsNYWVogAAAAAAAAYpcAALeHAAAY2XBhcmEAAAAAAAMAAAACZmYAAPKnAAANWQAAE9AAAApbY2hybQAAAAAAAwAAAACj1wAAVHsAAEzNAACZmgAAJmYAAA9c";
function pdfName(t){ return "/"+[...t].map(ch=>{ const c=ch.charCodeAt(0); return (c>32&&c<127&&!"#()<>[]{}/%".includes(ch))? ch : "#"+(c&255).toString(16).padStart(2,"0"); }).join(""); }
/* the frame line takes the logo's colour: the order's logo yarn, else the biggest logo layer */
function frameYarn(p){ const y=S.logoYarn&&S.logoYarn!=="auto"&&S.logoYarn!=="set"? yarnBy(p,S.logoYarn) : null; if(y) return y; if(S.logoSet&&S.logoSet.length){ const z=yarnBy(p,S.logoSet[0]); if(z) return z; } let best=null,ba=-1; for(const ly of (S.layers||[])){ const a=ly.area||0; if(ly.yarn && a>ba){ ba=a; best=ly.yarn; } } return best; }
function buildPDF(){
  const L=layout(), p=pal(), bg=yarnBy(p,S.bg), bd=S.border==="none"?null:yarnBy(p,S.border);
  const PT=72/25.4*FILE_SCALE, Wp=L.matW*PT, Hp=L.matH*PT;
  // Plain RGB fills in an sRGB space, like the designers' files (spot colours made Illustrator open the file as CMYK).
  // Each yarn goes on its own layer named after the yarn.
  const rgb=y=>"/RGB cs "+y.rgb.map(v=>num(v/255)).join(" ")+" scn\n";
  const layers=[]; const layer=name=>{ layers.push(name); return "/OC /L"+(layers.length-1)+" BDC\n"; };
  const pathOps=ct=>{ let o=`${num(ct.x0)} ${num(ct.y0)} m\n`; for(const g of ct.segs) o+= g[0]==="L"? `${num(g[1])} ${num(g[2])} l\n` : `${num(g[1])} ${num(g[2])} ${num(g[3])} ${num(g[4])} ${num(g[5])} ${num(g[6])} c\n`; return o+"h\n"; };
  // exact scale: 3-decimal rounding of 0.2834646 made every mat 0.17% small (200 x 130 cm came out 199.67 x 129.78)
  const n6=v=>{ const t=(Math.round(v*1e6)/1e6).toString(); return t==="-0"?"0":t; };
  let c=`q 1 0 0 -1 0 ${n6(Hp)} cm ${n6(PT)} 0 0 ${n6(PT)} 0 0 cm\n`;
  if(bd){ c+=layer("Border "+bd.label)+rgb(bd)+pathOps(shapeOutline(L,0))+"f\nEMC\n"; c+=layer("Background "+bg.label)+rgb(bg)+pathOps(shapeOutline(L,L.bw))+"f\nEMC\n"; }
  else c+=layer("Background "+bg.label)+rgb(bg)+pathOps(shapeOutline(L,0))+"f\nEMC\n";
  if(L.panel){ const py=yarnBy(p,L.panel.yarn); if(py) c+=layer("Panel "+py.label)+rgb(py)+`${n6(L.panel.x)} ${n6(L.panel.y)} ${n6(L.panel.w)} ${n6(L.panel.h)} re f\nEMC\n`; }
  { const fy=frameYarn(p); if(L.frame && fy && !S.plain){ const f=L.frame; c+=layer("Frame "+fy.label)+rgb(fy)+`${n6(f.x)} ${n6(f.y)} ${n6(f.w)} ${n6(f.h)} re ${n6(f.x+f.t)} ${n6(f.y+f.t)} ${n6(f.w-2*f.t)} ${n6(f.h-2*f.t)} re f*\nEMC\n`; } }
  c+=`q ${n6(L.k)} 0 0 ${n6(L.k)} ${n6(L.tx)} ${n6(L.ty)} cm\n`;
  let img=null; if(!S.plain && S.photo && photoSource()){ img=photoJPEG(3000,0.92); c+=layer("Photo")+`q ${num(S.bbox.w)} 0 0 ${num(-S.bbox.h)} ${num(S.bbox.x)} ${num(S.bbox.y+S.bbox.h)} cm /Im0 Do Q\nEMC\n`; }
  const shadings=[];
  for(const ly of (S.plain||img?[]:S.layers)){ c+=layer(ly.grad? "Gradient "+ly.grad.stops[0].hex+" to "+ly.grad.stops[ly.grad.stops.length-1].hex : ly.yarn.label)+(ly.grad? "q\n" : rgb(ly.yarn));
    for(const cs of ly.paths) for(const ct of cs){ let x=ct.x0,y=ct.y0; c+=`${num(x)} ${num(y)} m\n`;
      for(const sg of ct.segs){ if(sg[0]==="L"){ x=sg[1]; y=sg[2]; c+=`${num(x)} ${num(y)} l\n`; }
        else if(sg[0]==="C"){ c+=`${num(sg[1])} ${num(sg[2])} ${num(sg[3])} ${num(sg[4])} ${num(sg[5])} ${num(sg[6])} c\n`; x=sg[5]; y=sg[6]; }
        else { const qx=sg[1],qy=sg[2],ex=sg[3],ey=sg[4]; c+=`${num(x+2/3*(qx-x))} ${num(y+2/3*(qy-y))} ${num(ex+2/3*(qx-ex))} ${num(ey+2/3*(qy-ey))} ${num(ex)} ${num(ey)} c\n`; x=ex; y=ey; } }
      c+="h\n"; }
    if(ly.grad){ shadings.push(ly.grad); c+=`W* n /Sh${shadings.length-1} sh Q\nEMC\n`; } else c+="f*\nEMC\n"; }
  c+="Q Q\n";
  const objs=[]; const add=s=>{ objs.push(s); return objs.length; };
  const cat=add(null), pages=add(null);
  const iccBin=atob(SRGB_ICC), icc=add(`<< /N 3 /Alternate /DeviceRGB /Length ${iccBin.length} >>\nstream\n${iccBin}\nendstream`);
  const ocgs=layers.map(n=>add(`<< /Type /OCG /Name ${pdfText(n)} >>`));
  const shObjs=shadings.map(g=>{ const st=g.stops, f=(a,b)=>`<< /FunctionType 2 /Domain [0 1] /C0 [${a.rgb.map(v=>num(v/255)).join(" ")}] /C1 [${b.rgb.map(v=>num(v/255)).join(" ")}] /N 1 >>`;
    const fn= st.length===2? f(st[0],st[1]) : `<< /FunctionType 3 /Domain [0 1] /Functions [${st.slice(0,-1).map((a,j)=>f(a,st[j+1])).join(" ")}] /Bounds [${st.slice(1,-1).map(a=>num((a.t-st[0].t)/(st[st.length-1].t-st[0].t))).join(" ")}] /Encode [${st.slice(0,-1).map(()=>"0 1").join(" ")}] >>`;
    const t0=st[0].t, t1=st[st.length-1].t, X=(t)=>[g.x0+(g.x1-g.x0)*t, g.y0+(g.y1-g.y0)*t], A=X(t0), B=X(t1);
    return add(`<< /ShadingType 2 /ColorSpace /DeviceRGB /Coords [${num(A[0])} ${num(A[1])} ${num(B[0])} ${num(B[1])}] /Function ${fn} /Extend [true true] >>`); });
  const content=add(`<< /Length ${c.length} >>\nstream\n${c}endstream`);
  const imgObj=img? add(`<< /Type /XObject /Subtype /Image /Width ${img.w} /Height ${img.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${img.bin.length} >>\nstream\n${img.bin}\nendstream`) : 0;
  const page=add(`<< /Type /Page /Parent ${pages} 0 R /MediaBox [0 0 ${num(Wp)} ${num(Hp)}] /Resources << /ColorSpace << /RGB [/ICCBased ${icc} 0 R] >> /Properties << ${ocgs.map((o,i)=>`/L${i} ${o} 0 R`).join(" ")} >>${shObjs.length?` /Shading << ${shObjs.map((o,i)=>`/Sh${i} ${o} 0 R`).join(" ")} >>`:""}${imgObj?` /XObject << /Im0 ${imgObj} 0 R >>`:""} >> /Contents ${content} 0 R >>`);
  objs[cat-1]=`<< /Type /Catalog /Pages ${pages} 0 R /OCProperties << /OCGs [${ocgs.map(o=>o+" 0 R").join(" ")}] /D << /Order [${ocgs.map(o=>o+" 0 R").join(" ")}] /ON [${ocgs.map(o=>o+" 0 R").join(" ")}] >> >> >>`; objs[pages-1]=`<< /Type /Pages /Kids [${page} 0 R] /Count 1 >>`;
  const info=add(`<< /Title (${S.id.replace(/[()\\]/g,"")}) /Subject (${STYLES[S.style].label} ${S.w}x${S.h} cm) /Creator (Logo Mat Proof Studio ${(document.querySelector('.ver')||{}).textContent||''}) >>`);
  let out="%PDF-1.5\n%\xE2\xE3\xCF\xD3\n"; const offs=[];
  objs.forEach((o,i)=>{ offs.push(out.length); out+=`${i+1} 0 obj\n${o}\nendobj\n`; });
  const xref=out.length; out+=`xref\n0 ${objs.length+1}\n0000000000 65535 f \n`+offs.map(o=>String(o).padStart(10,"0")+" 00000 n \n").join("");
  out+=`trailer\n<< /Size ${objs.length+1} /Root ${cat} 0 R /Info ${info} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  const bytes=new Uint8Array(out.length); for(let i=0;i<out.length;i++) bytes[i]=out.charCodeAt(i)&255; return bytes;
}

function buildWMF(){
  const L=layout(), p=pal(), bg=yarnBy(p,S.bg), bd=S.border==="none"?null:yarnBy(p,S.border);
  const INCH=288, U=INCH/25.4*FILE_SCALE; // same units as the designers' Illustrator WMF export (288 per inch, 1:10)
  const W=Math.round(L.matW*U), H=Math.round(L.matH*U);
  const recs=[]; let maxRec=0;
  const rec=(fn,words)=>{ const size=3+words.length; maxRec=Math.max(maxRec,size); recs.push({size,fn,words}); };
  const s16=v=>{ v=Math.round(v); return v<0? (v+65536)&65535 : v&65535; };
  const color=rgb=>[ (rgb[1]<<8|rgb[0])&65535, rgb[2]&255 ];
  rec(0x0103,[8]); rec(0x020B,[0,0]); rec(0x020C,[s16(H),s16(W)]); rec(0x0106,[1,0]); rec(0x0102,[1]);
  rec(0x02FA,[5,0,0,0,0]); rec(0x012D,[0]); // null pen, select (object 0)
  const fillPolys=(rgb,polys)=>{ if(!polys.length) return; rec(0x02FC,[0,...color(rgb),0]); rec(0x012D,[1]);
    // split into records of <= 8000 points
    let batch=[],n=0; const flush=()=>{ if(!batch.length) return; const w=[batch.length,...batch.map(q=>q.length)]; for(const q of batch) for(const [x,y] of q){ w.push(s16(x),s16(y)); } rec(0x0538,w); batch=[]; n=0; };
    for(const poly of polys){ if(poly.length<3) continue; if(n+poly.length>8000) flush(); batch.push(poly); n+=poly.length; }
    flush(); rec(0x01F0,[1]); };
  const dedupe=pts=>{ const dd=[]; for(const q of pts){ const r=[Math.round(q[0]),Math.round(q[1])]; const l=dd[dd.length-1]; if(!l||l[0]!==r[0]||l[1]!==r[1]) dd.push(r); } return dd; };
  const M=(x,y)=>[x*U,y*U];
  if(bd){ fillPolys(bd.rgb,[dedupe(flattenContour(shapeOutline(L,0),M,2.5))]); fillPolys(bg.rgb,[dedupe(flattenContour(shapeOutline(L,L.bw),M,2.5))]); }
  else fillPolys(bg.rgb,[dedupe(flattenContour(shapeOutline(L,0),M,2.5))]);
  if(L.panel){ const py=yarnBy(p,L.panel.yarn), P=L.panel; if(py) fillPolys(py.rgb,[dedupe([M(P.x,P.y),M(P.x+P.w,P.y),M(P.x+P.w,P.y+P.h),M(P.x,P.y+P.h)])]); }
  { const fy=frameYarn(p), F=L.frame; if(F && fy && !S.plain){ const r=(x,y,w,h)=>dedupe([M(x,y),M(x+w,y),M(x+w,y+h),M(x,y+h)]); fillPolys(fy.rgb,[r(F.x,F.y,F.w,F.h), r(F.x+F.t,F.y+F.t,F.w-2*F.t,F.h-2*F.t)]); } }
  const T=(x,y)=>[(L.tx+x*L.k)*U,(L.ty+y*L.k)*U];
  if(!S.plain && S.photo && photoSource()){ // photo: embedded 24-bit bitmap (META_STRETCHDIB)
    const j=photoJPEG(1600,0.92), cx=j.canvas.getContext("2d"), d=cx.getImageData(0,0,j.w,j.h).data, row=(j.w*3+3)&~3, bytes=new Uint8Array(40+row*j.h), bv=new DataView(bytes.buffer);
    bv.setUint32(0,40,true); bv.setInt32(4,j.w,true); bv.setInt32(8,j.h,true); bv.setUint16(12,1,true); bv.setUint16(14,24,true); bv.setUint32(20,row*j.h,true);
    for(let yy=0;yy<j.h;yy++){ const o=40+(j.h-1-yy)*row; for(let xx=0;xx<j.w;xx++){ const p=(yy*j.w+xx)*4; bytes[o+xx*3]=d[p+2]; bytes[o+xx*3+1]=d[p+1]; bytes[o+xx*3+2]=d[p]; } }
    const [x0,y0]=T(S.bbox.x,S.bbox.y), [x1,y1]=T(S.bbox.x+S.bbox.w,S.bbox.y+S.bbox.h);
    const words=[0x0020,0x00CC,0, s16(j.h),s16(j.w),0,0, s16(y1-y0),s16(x1-x0),s16(y0),s16(x0)];
    for(let q=0;q<bytes.length;q+=2) words.push(bytes[q]|((bytes[q+1]||0)<<8));
    rec(0x0F43,words);
  } else if(!S.plain) for(const ly of S.layers){ const polys=[];
    for(const cs of ly.paths) for(const ct of cs) polys.push(dedupe(flattenContour(ct,T,2.5)));
    fillPolys(ly.yarn.rgb,polys); }
  rec(0x01F0,[0]); rec(0x0000,[]);
  const bodyWords=9+recs.reduce((a,r)=>a+r.size,0);
  const buf=new ArrayBuffer(22+bodyWords*2), dv=new DataView(buf); let o=0;
  const u16=v=>{dv.setUint16(o,v,true);o+=2;}, u32=v=>{dv.setUint32(o,v,true);o+=4;};
  u32(0x9AC6CDD7); u16(0); u16(0); u16(0); u16(s16(W)); u16(s16(H)); u16(INCH); u32(0);
  let cs=0; for(let i=0;i<20;i+=2) cs^=dv.getUint16(i,true); u16(cs);
  u16(1); u16(9); u16(0x0300); u32(bodyWords); u16(2); u32(maxRec); u16(0);
  for(const r of recs){ u32(r.size); u16(r.fn); for(const w of r.words) u16(w); }
  return new Uint8Array(buf);
}

function mockupPNG(){
  return new Promise(res=>{ const L=layout(), px=3000/Math.max(L.matW,L.matH);
    const c=document.createElement("canvas"); c.width=Math.round(L.matW*px); c.height=Math.round(L.matH*px);
    drawMat(c.getContext("2d"),px,0,0,"mockup"); c.toBlob(b=>res(b),"image/png"); });
}
/* ZIP (store only) */
const CRC=(()=>{ const t=new Uint32Array(256); for(let n=0;n<256;n++){ let c=n; for(let k=0;k<8;k++) c= c&1? 0xEDB88320^(c>>>1) : c>>>1; t[n]=c>>>0; } return t; })();
function crc32(b){ let c=0xFFFFFFFF; for(let i=0;i<b.length;i++) c=CRC[(c^b[i])&255]^(c>>>8); return (c^0xFFFFFFFF)>>>0; }
function zip(files){
  const enc=new TextEncoder(), parts=[], cen=[]; let off=0;
  for(const f of files){ const name=enc.encode(f.name), data=f.data, crc=crc32(data);
    const h=new DataView(new ArrayBuffer(30)); h.setUint32(0,0x04034b50,true); h.setUint16(4,20,true); h.setUint16(6,0x0800,true); h.setUint16(8,0,true);
    h.setUint16(10,0,true); h.setUint16(12,0x21,true); h.setUint32(14,crc,true); h.setUint32(18,data.length,true); h.setUint32(22,data.length,true); h.setUint16(26,name.length,true); h.setUint16(28,0,true);
    parts.push(new Uint8Array(h.buffer),name,data);
    const c=new DataView(new ArrayBuffer(46)); c.setUint32(0,0x02014b50,true); c.setUint16(4,20,true); c.setUint16(6,20,true); c.setUint16(8,0x0800,true); c.setUint16(10,0,true);
    c.setUint16(12,0,true); c.setUint16(14,0x21,true); c.setUint32(16,crc,true); c.setUint32(20,data.length,true); c.setUint32(24,data.length,true); c.setUint16(28,name.length,true); c.setUint32(42,off,true);
    cen.push(new Uint8Array(c.buffer),name); off+=30+name.length+data.length; }
  const cenSize=cen.reduce((a,b)=>a+b.length,0); const e=new DataView(new ArrayBuffer(22));
  e.setUint32(0,0x06054b50,true); e.setUint16(8,files.length,true); e.setUint16(10,files.length,true); e.setUint32(12,cenSize,true); e.setUint32(16,off,true);
  return new Blob([...parts,...cen,new Uint8Array(e.buffer)],{type:"application/zip"});
}

let downloadsNs; const dlReady=(async()=>{ try{ downloadsNs = window.claude&&window.claude.use ? await window.claude.use("downloads") : null; }catch(_){ downloadsNs=null; } })();
async function saveFile(filename,blob){
  await Promise.race([dlReady,new Promise(r=>setTimeout(r,300))]);
  if(downloadsNs){ try{ await downloadsNs.save({filename,data:blob}); toast("Saved "+filename); }
    catch(e){ const code=e&&e.code; toast(code==="declined"?"Save cancelled.":code==="rate_limited"?"Another save is waiting for your answer.":"Could not save "+filename+(e&&e.message?": "+e.message:"")); } return; }
  const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=filename; document.body.appendChild(a); a.click(); setTimeout(()=>{URL.revokeObjectURL(a.href); a.remove();},1500);
}
function needLogo(){ if(S.sizeMissing && !(+$("matW").value>0 && +$("matH").value>0)){ toast("Type the mat size first: it was not found on the order."); $("matW").focus(); return true; } S.sizeMissing=false;
  if(S.plain) return false; if(S.photo && S.srcCanvas) return false; if(!S.layers.length){ toast(S.tracing?"Still tracing, try again in a moment.":"Load a logo first."); return true; } return false; }
const fname=ext=>(S.id||"design").replace(/[^\w.-]+/g,"_")+ext;
$("bSvg").onclick=()=>{ if(needLogo())return; saveFile(fname(".svg"),new Blob([buildSVG()],{type:"image/svg+xml"})); };
$("bPdf").onclick=()=>{ if(needLogo())return; saveFile(fname(".pdf"),new Blob([buildPDF()],{type:"application/pdf"})); };
$("bPng").onclick=async()=>{ if(needLogo())return; saveFile(fname("_mockup.png"),await mockupPNG()); };
$("bZip").onclick=async()=>{ if(needLogo())return; const enc=new TextEncoder(), png=new Uint8Array(await (await mockupPNG()).arrayBuffer());
  const files=[{name:fname(".ai"),data:buildPDF()},{name:fname(".wmf"),data:buildWMF()},{name:fname(".svg"),data:enc.encode(buildSVG())},{name:fname("_mockup.png"),data:png},{name:fname("_spec.txt"),data:enc.encode(specText()+"\n")}];
  saveFile(fname("_pack.zip"),zip(files)); };
$("bAi").onclick=()=>{ if(needLogo())return; saveFile(fname(".ai"),new Blob([buildPDF()],{type:"application/postscript"})); };
$("bWmf").onclick=()=>{ if(needLogo())return; saveFile(fname(".wmf"),new Blob([buildWMF()],{type:"image/wmf"})); };

/* ---------- order lookup by design number (needs the Mat Studio launcher, which can read the portal) ---------- */
let apiOk=null, apiPortal=null, apiExt=false;
const apiReady=(location.protocol==="http:"||location.protocol==="https:"||location.protocol==="chrome-extension:")
  ? fetch("api/ping",{cache:"no-store"}).then(r=>r.ok?r.json():null).then(j=>{ apiOk=!!(j&&j.ok); apiPortal=j&&j.portal||null; apiExt=!!(j&&j.ext); if(apiExt){ $("bmBox").hidden=true; $("qFind").textContent="Read portal queue"; $("qZip").textContent="Download all ready"; } if(apiOk) $("aiBtns").hidden=false; return apiOk; }).catch(()=>{ apiOk=false; return false; })
  : Promise.resolve(apiOk=false);
const esc=t=>String(t==null?"":t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
function lookupMsg(t){ const m=$("lookupMsg"); m.hidden=!t; m.textContent=t||""; }
function renderOrder(o){
  const card=$("orderCard"); card.hidden=false;
  const rows=o.fields.map(([l,v])=>`<dt>${esc(l)}</dt><dd>${esc(v)||"–"}</dd>`).join("");
  const arts=o.artwork.length? o.artwork.map((a,i)=>`<div class="art"><span>${esc(a.name||a.label)}</span><button type="button" class="btn small" data-art="${i}">Load</button><a href="${esc(a.url)}" target="_blank" rel="noopener">Original</a></div>`).join("") : '<p class="sub">No artwork attached to this order.</p>';
  const sim=o.similar.length? `<p class="sub">Similar designs: ${o.similar.map(x=>`<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.label||x.url)}</a>`).join(", ")}</p>` : "";
  card.innerHTML=`<div><h3>${esc(o.number)} · ${esc(o.name)}</h3><div class="sub">${esc(o.product)}</div><div class="sub">${esc(o.customer)}${o.account?" · account "+esc(o.account):""}</div></div>
    <dl>${rows}</dl>${o.special&&!/^none\.?$/i.test(o.special)?`<div class="sp"><b>Special instructions:</b> ${esc(o.special)}</div>`:""}
    <div><b>Customer artwork</b>${arts}</div>${sim}<a href="${esc(o.url)}" target="_blank" rel="noopener">Open in the portal</a>`;
  card.querySelectorAll("[data-art]").forEach(b=>b.onclick=()=>loadArtwork(o.artwork[+b.dataset.art]));
}
async function loadArtwork(a){
  busy("Downloading "+(a.name||"artwork")+"…");
  try{ const r=await fetch("api/file?u="+encodeURIComponent(a.url)); if(!r.ok){ const j=await r.json().catch(()=>({})); throw new Error(j.error||("HTTP "+r.status)); }
    const blob=await r.blob(); busy(null); await loadFromBlob(blob,a.name||"artwork"); }
  catch(e){ busy(null); lookupMsg("Artwork: "+e.message+" Use “Original” to download it, then drop it in."); }
}
/* Read the portal's "NEW Design Instructions" page: a column of labels ("Size:") beside a column of values. */
function parseOrderHtml(htmlText,n){
  const d=new DOMParser().parseFromString(htmlText,"text/html"), base=apiPortal||"https://designupload.logomatsllc.com";
  d.querySelectorAll("[data-cfemail]").forEach(e=>{ const h=e.getAttribute("data-cfemail"), k=parseInt(h.slice(0,2),16); let t=""; for(let i=2;i<h.length;i+=2) t+=String.fromCharCode(parseInt(h.slice(i,i+2),16)^k); e.textContent=t; });
  d.querySelectorAll("script,style").forEach(e=>e.remove());
  d.querySelectorAll("p,div,h1,h2,h3,h4,h5,h6,li,br,tr").forEach(e=>{ e.insertAdjacentText("beforebegin","\n"); e.insertAdjacentText("afterend","\n"); });
  const clean=t=>String(t||"").replace(/\s*\n\s*/g,"\n").replace(/[ \t ]+/g," ").trim();
  const lines=clean(d.body?d.body.textContent:"").split("\n").map(l=>l.trim()).filter(Boolean);
  if(!lines.some(l=>/Design Instructions|Design Number/i.test(l))) throw new Error("The portal has no order "+n+".");
  const after=label=>{ const re1=new RegExp("^"+label+"\\s*:?$","i"), re2=new RegExp("^"+label+"\\s*:\\s*(.+)$","i");
    for(let i=0;i<lines.length;i++){ if(re1.test(lines[i]) && i+1<lines.length) return lines[i+1]; const m=lines[i].match(re2); if(m) return m[1].trim(); } return ""; };
  const fields=[]; let fieldsGuessed=false;
  for(const box of d.querySelectorAll("div")){ const ps=[...box.children].filter(c=>c.tagName==="P"), labels=ps.map(p=>clean(p.textContent));
    if(labels.length>=3 && labels.every(l=>l.endsWith(":")) && labels.some(l=>/^(size|background colou?r|style)\s*:/i.test(l))){ /* the order details, not the customer block (Name, Email, Account) */ const nx=box.nextElementSibling, vals=nx? [...nx.children].filter(c=>c.tagName==="P").map(p=>clean(p.textContent).replace(/\n/g," ")) : [];
      const L=labels.map(l=>l.replace(/:$/,"").trim());
      if(vals.length===L.length) L.forEach((l,j)=>fields.push([l,vals[j]]));
      else { // the portal leaves blank values out: place each value by what it looks like
        const got={}, rest=[];
        for(const v of vals){ const k= /\d\s*cm\s*[x×]/i.test(v)&&!got["Size"]? "Size" : /-->|landscape|portrait/i.test(v)? "Style" : /^(square|round)/i.test(v)? "Mat Corner" : /border/i.test(v)? "Border" : (/^\d+([.,]\d+)?\s*(cm)?\s*[x×]\s*\d/i.test(v)||/^none$/i.test(v))&&!got["Size Note"]? "Size Note" : null;
          if(k && L.includes(k) && !got[k]) got[k]=v; else rest.push(v); }
        const open=L.filter(l=>!got[l]); rest.forEach((v,j)=>{ const l=open[open.length-rest.length+j]; if(l) got[l]=v; });
        L.forEach(l=>fields.push([l,got[l]||""])); fieldsGuessed=true; }
      break; } }
  let special="";
  for(const p of d.querySelectorAll("p")){ if(/^Special Instructions\s*:?$/i.test(clean(p.textContent)) && p.parentElement){ special=clean(p.parentElement.textContent).replace(/^Special Instructions\s*:?\s*/i,"").replace(/\n/g," "); break; } }
  const artwork=[], similar=[];
  for(const a of d.querySelectorAll("a[href]")){ let href; try{ href=new URL(a.getAttribute("href"),base+"/").href; }catch(e){ continue; }
    const label=clean(a.textContent);
    if(/\/attachment\//.test(href)){ const segs=href.replace(/\/+$/,"").split("/"), seg=decodeURIComponent(/download$/i.test(segs[segs.length-1])? segs[segs.length-2] : segs[segs.length-1]);
      artwork.push({label, name:seg.replace(/_[0-9a-fA-F-]{36}$/,""), url:href}); }
    else if(/designNumber=\d+/i.test(href) && !href.includes("designNumber="+n)) similar.push({label, url:href}); }
  const product=lines.find(l=>/^\d+\s*-\s*.*(impression|colou?r\s*star|promo|scrape)/i.test(l))||"";
  const o={number:after("NEW Design Number")||String(n), name:after("Design Name"), customer:after("Name"), email:after("Email"), account:after("Customer Account #"),
    product, fields, fieldsGuessed, special, artwork, similar, url:base+"/Design/ViewDesignHtml?designNumber="+n};
  o.text=["NEW Design Number: "+o.number,"Design Name: "+o.name,product,...fields.map(([l,v])=>l+": "+v),"Special Instructions: "+(special||"None")].join("\n");
  return o;
}
async function lookupOrder(n){
  n=String(n).replace(/\D/g,""); if(!n){ lookupMsg("Type a sketch / design number."); return; }
  await apiReady;
  if(!apiOk){ lookupMsg("Looking up orders works when the studio is opened from the Mat Studio launcher on your computer (the portal does not let other websites read it). Here, paste the order page text below instead."); $("pasteBox").open=true; return; }
  lookupMsg("Reading order "+n+"…"); $("bGo").disabled=true;
  try{ const r=await fetch("api/page?n="+n,{cache:"no-store"});
    if(r.status===403 || r.status===502){ // the portal only lets a real browser in: open the order there, the bookmark sends it back
      window.open(PORTAL_ORDER+n,"_blank");
      lookupMsg("The order is opening in a new tab. When it has loaded, click the “Send to Mat Studio” bookmark there."+(hasBookmark()?"":" (First time: add the bookmark, steps below.)"));
      $("bmBox").open=!hasBookmark(); return; }
    if(!r.ok){ const j=await r.json().catch(()=>({})); throw new Error(j.error||("HTTP "+r.status)); }
    await useOrder(parseOrderHtml(await r.text(),n));
  }catch(e){ lookupMsg(e.message); }
  finally{ $("bGo").disabled=false; }
}
const PORTAL_ORDER="https://designupload.logomatsllc.com/Design/ViewDesignHtml?designNumber=";
const ART_PREF=[/no-?effects/i,/reviewed/i];
/* Which of several customer files is the best artwork: enough pixels, and clean flat colour like a logo file rather than
   a photo of a shop front or a mat (a 12 MP photo must not beat a crisp 1 MP logo). Clean files (most pixels in a few flat colours) come first; among them, more pixels and flatter colour win. */
// the portal's mat mock-ups: "noeffects-artwork", and files named with the mat size ("KAVAZ s.r.o. 90x90.png", "…_80X100H_…")
/* also the customer's own layout template ("vorlage.png", Geiss 5186605: a mat mock-up with a thin border line that was traced) */
const TEMPLATE=/vorlage|template|maquette|muster|bozza|plantilla|voorbeeld/i;
/* the most common opaque colour of a picture, in Lab */
async function dominantLab(b){ const bm=await createImageBitmap(b), s=Math.min(1,128/Math.max(bm.width,bm.height)), cv=document.createElement("canvas"); cv.width=Math.max(1,Math.round(bm.width*s)); cv.height=Math.max(1,Math.round(bm.height*s)); const g=cv.getContext("2d"); g.drawImage(bm,0,0,cv.width,cv.height); const d=g.getImageData(0,0,cv.width,cv.height).data, hm=new Map(); for(let i=0;i<d.length;i+=4){ if(d[i+3]<200) continue; const k=(d[i]>>4)<<8|(d[i+1]>>4)<<4|(d[i+2]>>4); hm.set(k,(hm.get(k)||0)+1); } const top=[...hm.entries()].sort((a,b)=>b[1]-a[1])[0]; if(!top) return null; const k=top[0]; let r=0,gg=0,bb=0,n=0; for(let i=0;i<d.length;i+=4){ if(d[i+3]<200) continue; if(((d[i]>>4)<<8|(d[i+1]>>4)<<4|(d[i+2]>>4))!==k) continue; r+=d[i]; gg+=d[i+1]; bb+=d[i+2]; n++; } return rgbToLab(Math.round(r/n),Math.round(gg/n),Math.round(bb/n)); }
const MOCKUP=/no-?effects|\b\d{2,3}\s*[x×]\s*\d{2,3}\s*[hw]?\b|_\d{2,3}x\d{2,3}|vorlage|template|maquette|muster|bozza|plantilla|voorbeeld/i;
async function artScore(blob){
  try{ const bm=await createImageBitmap(blob), w=bm.width, h=bm.height, sc=Math.min(1,256/Math.max(w,h)), cw=Math.max(1,Math.round(w*sc)), ch=Math.max(1,Math.round(h*sc));
    const c=document.createElement("canvas"); c.width=cw; c.height=ch; const g=c.getContext("2d"); g.drawImage(bm,0,0,cw,ch); const d=g.getImageData(0,0,cw,ch).data;
    const hist=new Map(); let n=0; for(let i=0;i<d.length;i+=4){ if(d[i+3]<128) continue; n++; const k=(d[i]>>4)<<8|(d[i+1]>>4)<<4|(d[i+2]>>4); hist.set(k,(hist.get(k)||0)+1); }
    const top=[...hist.values()].sort((a,b)=>b-a).slice(0,6).reduce((a,b)=>a+b,0); let flat=n? top/n : 0;
    const blank= hist.size<2 ? 1 : 0;
    // The resolution that counts is the logo's, not the file's: the portal's mat mock-ups ("KAVAZ 90x90.png",
    // noeffects-artwork) are bigger files with the logo shrunk inside a frame and a mat. Peel off up to two
    // plain surrounds (frame, then mat) and measure what is left.
    let bx0=0,by0=0,bx1=cw-1,by1=ch-1; const key=i=>(d[i]>>4)<<8|(d[i+1]>>4)<<4|(d[i+2]>>4);
    let trE=0, allE=0; for(let x=0;x<cw;x++) for(const y of [0,ch-1]){ allE++; if(d[(y*cw+x)*4+3]<128) trE++; } for(let y=0;y<ch;y++) for(const x of [0,cw-1]){ allE++; if(d[(y*cw+x)*4+3]<128) trE++; }
    const transparent= trE>0.4*allE;
    if(transparent){ let x0=cw,y0=ch,x1=-1,y1=-1; for(let y=0;y<ch;y++) for(let x=0;x<cw;x++) if(d[(y*cw+x)*4+3]>=128){ if(x<x0)x0=x; if(x>x1)x1=x; if(y<y0)y0=y; if(y>y1)y1=y; } if(x1>=x0){ bx0=x0; by0=y0; bx1=x1; by1=y1; } }
    const surs=[];
    for(let lvl=0;lvl<(transparent?0:2);lvl++){ const eh=new Map(); let en=0;
      const addE=(x,y)=>{ const i=(y*cw+x)*4; if(d[i+3]<128) return; const k=key(i); eh.set(k,(eh.get(k)||0)+1); en++; };
      for(let x=bx0;x<=bx1;x++){ addE(x,by0); addE(x,by1); } for(let y=by0;y<=by1;y++){ addE(bx0,y); addE(bx1,y); }
      if(!en) break; const [ek]=[...eh.entries()].sort((a,b)=>b[1]-a[1])[0];
      /* the second surround may be a photographed mat (Paradiso 5185868: noisy green around a photo of the sign): allow a wider spread there */
      const tol= lvl===0? 1 : 2, nk=k=>Math.abs((k>>8)-(ek>>8))<=tol && Math.abs(((k>>4)&15)-((ek>>4)&15))<=tol && Math.abs((k&15)-(ek&15))<=tol;
      let ec=0; for(const [k,v] of eh) if(nk(k)) ec+=v; if(ec<0.6*en) break; surs.push([((ek>>8)&15)*16+8,((ek>>4)&15)*16+8,(ek&15)*16+8]);
      const near=i=>nk(key(i));
      let x0=cw,y0=ch,x1=-1,y1=-1; for(let y=by0;y<=by1;y++) for(let x=bx0;x<=bx1;x++){ const i=(y*cw+x)*4; if(d[i+3]<128||near(i)) continue; if(x<x0)x0=x; if(x>x1)x1=x; if(y<y0)y0=y; if(y>y1)y1=y; }
      if(x1<x0) break; const inner=(x1-x0+1)*(y1-y0+1), outer=(bx1-bx0+1)*(by1-by0+1); bx0=x0; by0=y0; bx1=x1; by1=y1; if(inner>0.8*outer && lvl===0) continue; if(inner>0.8*outer) break; }
    const lw=(bx1-bx0+1)/cw*w, lh=(by1-by0+1)/ch*h, logoPx=Math.max(1,lw*lh);
    /* clean or photo-like is judged on the logo part: a small mock-up with a big plain mat around a photo of the logo measured
       "clean" and beat the 1920 px photo inside the PDF (Paradiso 5185868) */
    if(bx1-bx0>8 && by1-by0>8 && (bx1-bx0+1)*(by1-by0+1)<0.85*cw*ch){ const ih=new Map(); let inn=0; for(let y=by0;y<=by1;y++) for(let x=bx0;x<=bx1;x++){ const i=(y*cw+x)*4; if(d[i+3]<128) continue; inn++; const k=key(i); ih.set(k,(ih.get(k)||0)+1); }
      if(inn>64){ const fi=[...ih.values()].sort((a,b)=>b-a).slice(0,6).reduce((a,b)=>a+b,0)/inn; if(fi<flat) flat=fi; } }
    /* rows of content (text lines and the logo), for an order that asks for added text: a file that already has the extra lines is the one (Elis 5191434) */
    let rows=0; { const lk=surs.length? surs[surs.length-1] : null, bgk= lk? ((lk[0]>>4)<<8|(lk[1]>>4)<<4|(lk[2]>>4)) : (transparent? -1 : [...hist.entries()].sort((a,b)=>b[1]-a[1])[0][0]);
      let inRow=false, gap=9; for(let y=by0;y<=by1;y++){ let has=0; for(let x=bx0;x<=bx1;x++){ const i=(y*cw+x)*4; if(d[i+3]<128) continue; const k=key(i); if(bgk>=0 && Math.abs((k>>8)-(bgk>>8))<=1 && Math.abs(((k>>4)&15)-((bgk>>4)&15))<=1 && Math.abs((k&15)-(bgk&15))<=1) continue; has++; }
        if(has>0){ if(!inRow && gap>=2) rows++; inRow=true; gap=0; } else { inRow=false; gap++; } } }
    return {w,h,flat,surs,logoW:Math.round(lw),logoH:Math.round(lh),rows,score: (flat>=0.75?100:0) + 3*Math.log2(Math.min(logoPx,6e6)+1) + 8*flat - 200*blank}; } /* a clean logo file always beats a photo-like one; among clean files the most logo pixels wins (Azahara 5169106: thin cream text on transparent measures 0.78 flat, its mat mock-up 0.98) */
  catch(e){ return {w:0,h:0,flat:0,score:-1}; } }
async function useOrder(o){
  lookupMsg(o.fieldsGuessed? "Some fields are blank on the portal page: check size and colours below." : ""); $("lookupNo").value=o.number;
  renderOrder(o); $("orderText").value=o.text; fillFromOrder(o.text);
  if(!o.artwork.length){ toast("Order filled. No artwork attached: plain mat or add the logo by hand."); return; }
  // approval forms and proofs of an earlier mat are not the logo: use them only when nothing else is attached
  /* a PDF named after another design number is that design's proof sheet (Enigma 5185870: "5147370.pdf", attached for its frame;
     the studio traced the proof page and the logo went missing) */
  const PROOF=/approv|proof|visual|mock-?up|quotation|invoice|\bform\b/i, otherDesign=x=>{ const m=x.name.match(/^(\d{6,8})\.pdf$/i); return !!m && m[1]!==String(o.number); };
  const arts=o.artwork.filter(x=>!PROOF.test(x.name) && !otherDesign(x)); let pool=arts.length?arts:o.artwork;
  if(arts.length<o.artwork.length) toast("Skipped "+(o.artwork.length-arts.length)+" approval/proof file(s); use Load to pick one.");
  let a=pool[0]; for(const re of ART_PREF){ const m=pool.find(x=>re.test(x.name)); if(m){ a=m; break; } }
  let vec=pool.find(x=>/\.(pdf|ai|svg)$/i.test(x.name)); if(vec) a=vec;
  if(!apiOk){ lookupMsg("Order filled. Download the artwork with “Original” and drop it in."); return; }
  // A PDF that only holds a picture (a photo of the old mat, "Felpudo.pdf" 5159710; a photo of the logo, 5165065) is not
  // vector artwork: it competes with the other files like any picture.
  let pdfPic=null;
  if(vec && /\.pdf$/i.test(vec.name) && pool.length>1){ try{ busy("Checking "+vec.name+"…"); const r=await fetch("api/file?u="+encodeURIComponent(vec.url)); const b=await r.blob(); const lib=await getPdfjs();
      const doc=await lib.getDocument({data:new Uint8Array(await b.arrayBuffer()),isEvalSupported:false}).promise; const cv=await renderPdfPage(doc,1);
      let proofPdf=false; try{ const tc=await (await doc.getPage(1)).getTextContent(); proofPdf=/customer signature|signature du client|design:\s*\d{6,}/i.test(tc.items.map(t=>t.str).join(" ")); }catch(e){}
      if(proofPdf && pool.length>1){ const gone=vec; pool=pool.filter(x=>x!==gone); if(a===gone) a=pool[0]; vec=null; } /* a portal proof sheet of a mat, not the logo */
      else if(cv.imageOnly){ pdfPic={x:vec, b:await new Promise(res=>cv.toBlob(res,"image/png"))}; vec=null; } }catch(e){} busy(null); }
  if(!vec && pool.length>1){ // several pictures: use the best one (clean logo files first, then the sharpest), like the designers pick the best file
    busy("Comparing "+pool.length+" artwork files…"); let best=null,bs=-1,tpl=null; const cands=[];
    for(const x of pool){ try{ let b; if(pdfPic && x===pdfPic.x) b=pdfPic.b; else { if(/\.(pdf|ai|svg)$/i.test(x.name)) continue; const r=await fetch("api/file?u="+encodeURIComponent(x.url)); if(!r.ok) continue; b=await r.blob(); }
      const sc=await artScore(b); if(MOCKUP.test(x.name)) sc.score-=3;
      /* a picture of the finished mat: its surround is the order's mat colour (GT Solutions 5188066: navy letters on the 404 True Blue
         mat inside a rubber edge, chosen over the clean original on white; the letters then vanished into the mat) */
      /* only the mat colour inside a different outer edge (the rubber border) marks a mat picture: a logo whose own page is black
         on a black mat is not one (Elan Hair 5189476: every real file lost to the portal's tiny reviewed copy) */
      if(TEMPLATE.test(x.name)) tpl=b; cands.push({x,b,sc}); }catch(e){} }
    /* a picture whose surround is the order's mat colour, when another file of the order shows the logo on something else, is a
       picture of the finished mat (GT Solutions 5188066); when every file is on that colour it is just the logo's own page
       (Elan Hair 5189476: all on black, black mat) */
    { const my=S.bgOrder&&yarnBy(pal(),S.bgOrder), L=c=>rgbToLab(c[0],c[1],c[2]), onMat=sc=>!!(my && sc.surs && sc.surs.some(c=>de2000(L(c),my.lab)<12));
      if(my && cands.some(c=>c.sc.surs && c.sc.surs.length && !onMat(c.sc))) for(const c of cands) if(onMat(c.sc)) c.sc.score-=8; /* the other file must show a page of another colour, not just none */
      /* added text asked for: prefer a file with more rows than the others (the customer's own layout with the text already in it) */
      if(S.addText && cands.length>1){ const mn=Math.min(...cands.map(c=>c.sc.rows||0)); for(const c of cands) if((c.sc.rows||0)>=mn+S.addText.length && c.sc.flat>=0.75){ c.sc.score+=40; c.hasText=true; } }
      for(const c of cands) if(c.sc.score>bs){ bs=c.sc.score; best=c; } if(best && best.hasText) S.addTextHave=true; }
    /* Designer's Choice with the customer's own template (Geiss 5186605 vorlage.png: anthracite mat): the template's mat colour is the mat */
    if(best && tpl && tpl!==best.b && !S.bgOrder){ try{ S.tplMat=await dominantLab(tpl); }catch(e){} }
    busy(null); if(best){ lookupMsg(pool.length+" artwork files: using "+best.x.name+" (logo "+best.sc.logoW+" × "+best.sc.logoH+" px, "+(best.sc.flat>=0.75?"clean logo":"photo-like")+"). Use Load to pick another."); await loadFromBlob(best.b, best.x===(pdfPic&&pdfPic.x)? best.x.name.replace(/\.pdf$/i,".png") : best.x.name); return; } }
  await loadArtwork(a);
}
function hasBookmark(){ try{ return localStorage.getItem("matstudio.bm")==="1"; }catch(e){ return false; } }
/* The bookmark runs on the portal page (where the browser is already let in) and hands the page to this studio. */
function bookmarkCode(){
  const target=location.origin+location.pathname;
  // on the queue page it sends the list of sketches; on an order page it sends that order
  return "javascript:(function(){if(/ViewQueue/i.test(location.pathname)){var r=[],a=document.querySelectorAll('a[href*=\"designNumber=\"]');"
    +"for(var i=0;i<a.length;i++){var m=a[i].href.match(/designNumber=(\\d+)/),u=a[i].closest('ul'),c=u?u.children:[],t=function(k){return c[k]?c[k].textContent.trim():'';};if(m)r.push([m[1],t(2),t(3),t(4),t(5)]);}"
    +"if(!r.length){alert('No sketches in the queue.');return;}window.open('"+target+"#queue='+encodeURIComponent(JSON.stringify(r)),'matstudio');return;}"
    +"var m=location.search.match(/designNumber=(\\d+)/);if(!m||!/Design Number/i.test(document.body.innerText)){alert('Open the design queue or a NEW Design Instructions page first.');return;}"
    +"window.open('"+target+"#portal='+m[1]+'&html='+encodeURIComponent(document.documentElement.outerHTML),'matstudio');})();";
}
async function readHash(){
  const h=location.hash;
  if(h==="#autoqueue"){ history.replaceState(null,"",location.pathname+location.search); await apiReady; $("queue").open=true; await qFind(); if(Q.items.some(i=>i.status==="new")) await qRunAll(); return; }
  if(h.startsWith("#queue=")){ history.replaceState(null,"",location.pathname+location.search);
    try{ localStorage.setItem("matstudio.bm","1"); }catch(e){}
    let rows=[]; try{ rows=JSON.parse(decodeURIComponent(h.slice(7))); }catch(e){ return; }
    await apiReady; qFromPortal(rows); return; }
  if(!h.startsWith("#portal=")) return;
  const p=new URLSearchParams(h.slice(1)), n=p.get("portal"), html=p.get("html");
  history.replaceState(null,"",location.pathname+location.search);
  if(!n||!html) return;
  try{ localStorage.setItem("matstudio.bm","1"); }catch(e){}
  await apiReady;
  try{ await useOrder(parseOrderHtml(html,n)); }catch(e){ lookupMsg(e.message); }
}
window.addEventListener("hashchange",readHash);
/* ---------- order queue: find new sketch numbers, design them one after another, list them for review ---------- */
const Q={items:[], files:new Map(), running:false, timer:null}, QKEY="matstudio.queue";
function qMsg(t){ $("qMsg").textContent=t; }
function qLoad(){ try{ const j=JSON.parse(localStorage.getItem(QKEY)||"{}"); Q.items=(j.items||[]).map(i=>Object.assign(i, i.status==="designing"?{status:"new"}:{})); if(j.next) $("qFrom").value=j.next; }catch(e){} }
function qSave(){ try{ localStorage.setItem(QKEY,JSON.stringify({items:Q.items.slice(-200), next:$("qFrom").value})); }catch(e){} }
function qItem(n){ let it=Q.items.find(i=>i.n===n); if(!it){ it={n, status:"new", name:"", note:""}; Q.items.push(it); } return it; }
const Q_LABEL={new:"new", designing:"designing…", ready:"ready", check:"check", failed:"failed", done:"done"};
function qRender(){
  const g=$("qGrid"); g.innerHTML="";
  for(const it of [...Q.items].reverse()){ const f=Q.files.get(it.n), c=document.createElement("div"); c.className="qcard"+(it.status==="done"?" isdone":"");
    c.innerHTML=`<div class="qimg">${f&&f.thumb?`<img alt="Proof for ${esc(it.n)}" src="${f.thumb}">`:(it.status==="designing"?"designing…":"no proof yet")}</div>
      <h4>${esc(it.n)} <span title="${esc(it.name||"")}">${esc(it.name||"")}</span></h4>${it.style||it.division?`<div class="hint">${esc([it.style,it.division,it.date].filter(Boolean).join(" · "))}</div>`:""}
      <div><span class="qst ${it.status}">${Q_LABEL[it.status]||it.status}</span> <span class="hint">${esc(it.size||"")}</span></div>
      <div class="qnote">${esc(it.note||"")}</div>
      <div class="qbtns"><button type="button" class="btn" data-q="open">Open</button>${f&&f.ai?`<button type="button" class="btn" data-q="ai">.ai</button><button type="button" class="btn" data-q="wmf">.wmf</button>`:`<button type="button" class="btn" data-q="redo"${Q.running?" disabled":""}>Design</button>`}
      <a class="btn" href="${esc((apiPortal||"https://designupload.logomatsllc.com")+"/Design/Upload/"+it.n)}" target="_blank" rel="noopener">Upload</a><button type="button" class="btn" data-q="done">${it.status==="done"?"Undo done":"Done"}</button><button type="button" class="btn" data-q="del" aria-label="Remove ${esc(it.n)} from the list">×</button></div>`;
    c.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>qAction(it,b.dataset.q)); g.appendChild(c); }
  $("qRun").disabled=Q.running; $("qFind").disabled=Q.running;
}
async function qAction(it,a){
  const f=Q.files.get(it.n);
  if(a==="open"){ window.scrollTo({top:0,behavior:"smooth"}); $("lookupNo").value=it.n; await lookupOrder(it.n); }
  else if(a==="ai"&&f) saveFile(it.n+".ai",new Blob([f.ai],{type:"application/postscript"}));
  else if(a==="wmf"&&f) saveFile(it.n+".wmf",new Blob([f.wmf],{type:"image/wmf"}));
  else if(a==="redo"){ it.status="new"; await qRunAll([it]); }
  else if(a==="done"){ it.status= it.status==="done" ? (f&&f.ai?(it.note?"check":"ready"):"new") : "done"; }
  else if(a==="del"){ Q.items=Q.items.filter(x=>x!==it); Q.files.delete(it.n); }
  qSave(); qRender();
}
async function qFind(){
  await apiReady;
  if(apiExt && !$("qList").value.trim()){ qMsg("Reading the portal's design queue…");
    try{ const r=await fetch("api/queue",{cache:"no-store"}); const j=await r.json(); if(!r.ok) throw new Error(j.error||("HTTP "+r.status));
      const before=Q.items.length; qFromPortal(j.rows, true); return Q.items.length-before; }
    catch(e){ qMsg(e.message); return 0; } }
  if(!apiOk){ qMsg("The queue needs the studio opened from Mat Studio (the hosted link or the launcher)."); return 0; }
  const listed=($("qList").value.match(/\d{6,10}/g)||[]);
  let found=0;
  if(listed.length){ for(const n of listed){ if(!Q.items.some(i=>i.n===n)){ qItem(n); found++; } } $("qList").value=""; qMsg(found+" sketch number(s) added."); qSave(); qRender(); return found; }
  const from=parseInt($("qFrom").value,10), count=+$("qCount").value;
  if(!(from>0)){ qMsg("Type the number to scan from (the next sketch number you expect), or paste a list."); $("qFrom").focus(); return 0; }
  qMsg("Looking at "+from+"–"+(from+count-1)+" on the portal…"); $("qFind").disabled=true;
  try{ const r=await fetch(`api/scan?from=${from}&count=${count}`,{cache:"no-store"});
    if(r.status===404){ qMsg("This launcher can't scan the portal. Paste the sketch numbers instead, or use the hosted link or the Python launcher."); return 0; }
    const j=await r.json(); if(!r.ok) throw new Error(j.error||("HTTP "+r.status));
    if(j.blocked){ qMsg("The portal blocked "+j.blocked+" of the look-ups (Cloudflare). Paste the sketch numbers instead."); }
    let last=0; for(const x of j.results){ if(!x.ok) continue; last=Math.max(last,+x.n); if(!Q.items.some(i=>i.n===x.n)){ const it=qItem(x.n); it.name=x.name; if(!x.artwork) it.note="No artwork attached"; found++; } }
    // next scan starts after the last order found; if nothing was found, keep the start so newer orders are not skipped
    if(last) $("qFrom").value=String(last+1);
    if(!j.blocked) qMsg(found? found+" new order(s) found. Press “Design all new”." : "No new orders between "+from+" and "+(from+count-1)+".");
  }catch(e){ qMsg("Scan failed: "+e.message); }
  finally{ $("qFind").disabled=Q.running; qSave(); qRender(); }
  return found;
}
function qWait(ms){ return new Promise(r=>setTimeout(r,ms)); }
async function qWaitDesigned(limit){ const t0=Date.now(); let ok=0;
  while(Date.now()-t0<limit){ await qWait(300);
    const done=S.srcName && $("busy").hidden && !S.tracing && (S.layers.length>0 || S.photo || S.plain);
    ok= done? ok+1 : 0; if(ok>=3) return true; }
  return false; }
async function qDesign(it){
  it.status="designing"; it.note=""; qRender();
  S.layers=[]; S.srcName=""; S.plain=false;
  const r=await fetch("api/page?n="+it.n,{cache:"no-store"});
  if(!r.ok) throw new Error(r.status===403?"portal blocked the look-up":"portal error "+r.status);
  const o=parseOrderHtml(await r.text(),it.n); it.name=o.name;
  const notes=[];
  await useOrder(o);
  it.size=S.sizeMissing?"size missing":`${S.w} × ${S.h} cm`;
  if(!o.artwork.length){ it.status="check"; it.note="No artwork attached: plain mat or add the logo by hand."; return; }
  if(!(await qWaitDesigned(120000))) throw new Error("design took too long");
  if(S.sizeMissing) notes.push("Size missing on the order: type it, then download.");
  if(o.fieldsGuessed) notes.push("Some order fields were blank: check size and colours.");
  if(o.special && !/^none\.?$/i.test(o.special.trim())) notes.push("Has special instructions: “"+o.special.slice(0,90)+(o.special.length>90?"…":"")+"”");
  if(S.bgNote) notes.push(S.bgNote);
  const L=layout(), px=Math.min(1.2, 420/Math.max(L.matW,L.matH)), c=document.createElement("canvas");
  c.width=Math.max(1,Math.round(L.matW*px)); c.height=Math.max(1,Math.round(L.matH*px)); drawMat(c.getContext("2d"),px,0,0,"proof");
  const f={thumb:c.toDataURL("image/png")};
  if(!S.sizeMissing){ f.ai=buildPDF(); f.wmf=buildWMF(); }
  Q.files.set(it.n,f); it.note=notes.join(" "); it.status=notes.length?"check":"ready";
  if(window.matstudioSeen) window.matstudioSeen(it.n);
}
async function qRunAll(list){
  if(Q.running) return; Q.running=true; qRender();
  const todo=(list||Q.items.filter(i=>i.status==="new"||i.status==="failed"));
  let n=0; for(const it of todo){ n++; qMsg(`Designing ${it.n} (${n} of ${todo.length})…`);
    try{ await qDesign(it); }catch(e){ it.status="failed"; it.note=e.message||String(e); }
    qSave(); qRender(); }
  Q.running=false; qRender();
  const rd=Q.items.filter(i=>i.status==="ready").length, ck=Q.items.filter(i=>i.status==="check").length;
  qMsg(todo.length? `Finished: ${rd} ready, ${ck} to check. Open each proof to review it before uploading.` : "Nothing new to design.");
}
/* The portal's design queue (behind its log-in) arrives from the bookmark: add new sketches, retire ones that left the queue, design the new ones. */
function qFromPortal(rows,noRun){
  const nums=new Set(); let added=0;
  for(const [n,name,style,date,div] of rows){ if(!/^\d{4,10}$/.test(n)) continue; nums.add(n);
    let it=Q.items.find(i=>i.n===n); if(!it){ it=qItem(n); added++; } Object.assign(it,{name:it.name||name, style, date, division:div, fromQueue:true}); }
  let gone=0; for(const it of Q.items) if(it.fromQueue && !nums.has(it.n) && it.status!=="done" && it.status!=="designing"){ it.status="done"; it.note="No longer in the portal queue (uploaded)."; gone++; }
  $("queue").open=true; qSave(); qRender(); window.scrollTo({top:0,behavior:"smooth"});
  qMsg(`${nums.size} sketches in the portal queue: ${added} new${gone?", "+gone+" left the queue":""}.`+(added&&!noRun?" Designing the new ones…":""));
  if(added && !noRun) qRunAll();
}
$("qFind").onclick=qFind;
$("qRun").onclick=()=>qRunAll();
$("qZip").onclick=async()=>{ if(apiExt){ let k=0; for(const it of Q.items){ const f=Q.files.get(it.n); if(f&&f.ai&&it.status!=="done"&&!f.saved){ await saveFile(it.n+".ai",new Blob([f.ai])); await saveFile(it.n+".wmf",new Blob([f.wmf])); f.saved=true; k++; } }
    qMsg(k? k+" design(s) saved to Downloads/MatStudio." : "Nothing new to download."); return; }
  const files=[]; for(const it of Q.items){ const f=Q.files.get(it.n); if(f&&f.ai&&it.status!=="done"){ files.push({name:it.n+".ai",data:f.ai},{name:it.n+".wmf",data:f.wmf}); } }
  if(!files.length){ qMsg("No designed proofs to download yet."); return; } saveFile("mat-studio-queue.zip",zip(files)); };
$("qAuto").onchange=e=>{ clearInterval(Q.timer); Q.timer=null; if(e.target.checked){ const tick=async()=>{ if(Q.running) return; await qFind(); if(Q.items.some(i=>i.status==="new")) await qRunAll(); }; Q.timer=setInterval(tick,10*60*1000); tick(); } };
qLoad(); qRender(); if(Q.items.length) $("queue").open=true;

$("bmCopy").onclick=()=>{ const code=bookmarkCode();
  navigator.clipboard.writeText(code).then(()=>toast("Bookmark copied. Now add it to the bookmarks bar (steps below)."),()=>{ const t=document.createElement("textarea"); t.value=code; document.body.appendChild(t); t.select(); try{ document.execCommand("copy"); toast("Bookmark copied. Now add it to the bookmarks bar (steps below)."); }catch(e){ toast("Copy failed: select the text in the box and press Ctrl+C."); } t.remove(); }); };
try{ if(!window.name) window.name="matstudio"; }catch(e){}
readHash();
$("lookup").addEventListener("submit",e=>{ e.preventDefault(); lookupOrder($("lookupNo").value); });
{ const q=new URLSearchParams(location.search).get("design"); if(q){ $("lookupNo").value=q; lookupOrder(q); } }
$("bCopy").onclick=()=>{ const t=specText(); navigator.clipboard.writeText(t).then(()=>toast("Colour spec copied"),()=>{ const r=document.createRange(); r.selectNodeContents($("spec")); const s=getSelection(); s.removeAllRanges(); s.addRange(r); toast("Press Ctrl+C to copy the selected spec"); }); };

/* ---------- fill from the order page ---------- */
function findYarn(p,text){
  if(!text) return null; const t=text.trim().toLowerCase().replace(/\s+/g," "); if(!t) return null; const Y=YARNS[p], first=t.split(" ")[0];
  const exact=Y.find(y=>y.label.toLowerCase()===t); if(exact) return exact;
  // a code with a name that is not this range's name for it ("C04 Dark Grey" on a ColorStar HD order, where C04 is Coral:
  // Winterplateau 5175945): the name wins when this range has a yarn of that name
  const rest=t.split(" ").slice(1).join(" "), byName=rest? (Y.find(y=>y.name && y.name.toLowerCase()===rest) || Y.find(y=>y.name && rest.includes(y.name.toLowerCase()))) : null;
  const byCode=Y.find(y=>y.code.toLowerCase()===first && /\d/.test(first));
  if(byCode && byName && byCode!==byName && !byCode.name.toLowerCase().includes(rest)) return byName;
  return byCode || Y.find(y=>y.name && y.name.toLowerCase()===t) || Y.find(y=>y.name && t.includes(y.name.toLowerCase())) || null;
}
/* Yarn codes written in free text: "c11", "C5", "J01", "B8", "394 Champagne". Letter codes are matched anywhere;
   plain numbers (Classic Impression) only when the yarn's name follows or a colour word comes before. */
/* Common Pantone coated inks as sRGB (approximate published values), for instructions that give Pantone numbers. */
const PANTONE={"533":"#1F2A44","7408":"#F6BE00","187":"#A6192E","186":"#C8102E","485":"#DA291C","032":"#EF3340","021":"#FE5000","151":"#FF8200",
 "116":"#FFCD00","109":"#FFD100","123":"#FFC72C","7406":"#F1C400","871":"#84754E","872":"#85714D","877":"#8A8D8F","280":"#012169","286":"#0033A0",
 "287":"#003087","288":"#002D72","289":"#0C2340","2945":"#004C97","300":"#005EB8","299":"#00A3E0","2925":"#009CDE","3005":"#0077C8","7462":"#00558C",
 "541":"#003C71","655":"#002454","2768":"#071D49","282":"#041E42","354":"#00B140","348":"#00843D","349":"#046A38","355":"#009639","361":"#43B02A",
 "375":"#97D700","376":"#84BD00","368":"#78BE20","3425":"#006341","7481":"#00B74F","266":"#753BBD","2685":"#330072","2597":"#5C068C","268":"#582C83",
 "process blue":"#0085CA","reflex blue":"#001489","warm red":"#F9423A","black":"#2D2926","cool gray 11":"#53565A","cool gray 9":"#75787B","425":"#54585A",
 "431":"#5B6770","7545":"#425563","1795":"#D22630","200":"#BA0C2F","202":"#862633","201":"#9D2235","7621":"#AB2328","1505":"#FF6900","165":"#FF6720",
 "144":"#ED8B00","137":"#FFA300","7548":"#FFC600","102":"#FCE300","yellow":"#FEDD00","3125":"#00AEC7","320":"#009CA6","7704":"#0085AD","312":"#00A9CE",
 "2995":"#00A9E0","7690":"#005776","7469":"#005F86","476":"#4E3629","4625":"#4F2C1D","7533":"#4B3D2A","7527":"#D6D2C4","7506":"#EFDBB2","465":"#B9975B",
 "7502":"#CEB888","7753":"#C1A01E","219":"#DA1884","213":"#E31C79","rhodamine red":"#E10098","7417":"#E04E39","369":"#64A70B","7741":"#44883E",
 "293":"#003DA5","2935":"#0057B8","285":"#0072CE","2728":"#0047BB","072":"#10069F","2736":"#1E22AA","301":"#004B87","302":"#003B5C","303":"#002A3A",
 "7546":"#253746","433":"#1D252D","7547":"#131E29","5463":"#071D25","426":"#25282A","7409":"#F0B323","1235":"#FFB81C","130":"#F2A900","124":"#EAAA00",
 "1225":"#FFC845","7405":"#F2CD00","7739":"#319B42","356":"#007A33","357":"#215732","3435":"#154734","7732":"#007041","347":"#009A44","7740":"#3A913F",
 "1805":"#AF272F","1797":"#CB333B","7427":"#97233F","208":"#861F41","209":"#6F263D","7420":"#9B2242","2602":"#87189D","2612":"#702F8A","2623":"#5F2167",
 "7684":"#385E9D","7685":"#204C8A","7686":"#1D4F91","7687":"#1D428A","2747":"#001A70","2758":"#001E60","7455":"#3A5DAE","7461":"#0077C0","801":"#009ACE"};
function findCodes(p,text){
  const out=[], seen=new Set(), Y=YARNS[p]; if(!text) return out;
  const norm=c=>{ const m=String(c).toUpperCase().match(/^([A-Z]{0,2})0*(\d+)$/); return m? m[1]+"|"+(+m[2]) : null; };
  const byCode=new Map(); for(const y of Y){ const k=norm(y.code.replace(/\(.*$/,"")); if(k && !y.manual && !byCode.has(k)) byCode.set(k,y); }
  const re=/(^|[^A-Za-z0-9])([A-Za-z]{1,2})\s?0*(\d{1,3})(?![\dA-Za-z])|(^|[^A-Za-z0-9.,])(\d{3})(?![\d.,]|\s*(?:cm|mm|m\b|x))/g; let m;
  while((m=re.exec(text))){
    let y=null; if(/pantone\s*[^a-z0-9]?$/i.test(text.slice(Math.max(0,m.index-10),m.index+1))) continue; // "Pantone 116 C" is not yarn 116
    if(m[2]){ y=byCode.get(m[2].toUpperCase()+"|"+(+m[3]));
      // a code followed by a colour that is not that yarn's colour is another range's code ("A1 Black" on a ColorStar HD
      // order, where A01 is Light Yellow, Lichfield 5169814): the colour word wins
      if(y){ const nw=(text.slice(m.index+m[0].length).match(/^\s*([a-zà-ÿ]+)/i)||[])[1]; if(nw && /^(black|white|grey|gray|red|blue|green|yellow|gold|orange|brown|beige|pink|purple|navy|silver|noir|blanc|negro|blanco|schwarz|wei(ss|ß)|nero|bianco|zwart|wit)$/i.test(nw) && !y.name.toLowerCase().includes(nw.toLowerCase())) y=null; } }
    else { let cand=byCode.get("|"+(+m[5]));
      // a code of another range with its name ("419 Pebble Grey" on a ColorStar order, Bene-fit 5175961): that yarn's nearest here
      if(!cand){ for(const q of Object.keys(YARNS)){ if(q===p) continue; const o=YARNS[q].find(y=>!y.manual && /^\d+$/.test(y.code) && +y.code===+m[5]); if(o){ const after=text.slice(m.index+m[0].length, m.index+m[0].length+24).toLowerCase(); if(after.trim().startsWith(o.name.toLowerCase().split(" ")[0])){ const nn=nearestYarn(p,o.lab).yarn; if(nn && !seen.has(nn.label)){ seen.add(nn.label); out.push({yarn:nn, at:m.index}); } break; } } } }
      if(cand){ const after=text.slice(m.index+m[0].length, m.index+m[0].length+24).toLowerCase(), before=text.slice(Math.max(0,m.index-24), m.index).toLowerCase();
        if(after.trim().startsWith(cand.name.toLowerCase().split(" ")[0]) || /colou?r|couleur|farbe|kleur|color|fond|logo|texte?|[ée]criture|lettres|letras|writing|schrift|cod\.?|code/.test(before)) y=cand; } }
    if(y && !seen.has(y.label)){ seen.add(y.label); out.push({yarn:y, at:m.index}); }
  }
  // yarns written by name ("cool anthracite" = F03 Cool Anthracite); the longest name wins, so "anthracite" alone
  // doesn't also match. One-word everyday colour names count only next to a colour word.
  const low=" "+text.toLowerCase().replace(/[^a-z0-9à-ÿ]+/g," ")+" ", colourCtx=/colou?r|couleur|farbe|kleur|fond|background|logo|text|mat\b/i.test(text);
  const named=Y.filter(y=>!y.manual && y.name && y.name.length>=3).map(y=>({y,n:" "+y.name.toLowerCase().replace(/[^a-z0-9à-ÿ]+/g," ").trim()+" "}))
    .filter(o=>low.includes(o.n) && (o.n.trim().includes(" ") || colourCtx)).sort((a,b)=>b.n.length-a.n.length);
  const used=[];
  for(const o of named){ const at=low.indexOf(o.n); if(used.some(([a,b])=>at<b && at+o.n.length>a)) continue; used.push([at,at+o.n.length]);
    if(!seen.has(o.y.label)){ seen.add(o.y.label); out.push({yarn:o.y, at:Math.max(0,at-1)}); } }
  // Pantone references ("Pantone 533 C", "PMS 187"): the nearest yarn to that ink (MINOVA 5159628)
  for(const pm of text.matchAll(/(?:pantone|pms)\s*(\d{3,4}|process blue|reflex blue|warm red|cool gr[ae]y \d{1,2}|black|yellow|rhodamine red)\s*(?:c\b|c(?=[A-Z])|u\b)?/gi)){
    const hex=PANTONE[pm[1].toLowerCase().replace("grey","gray")]; if(!hex) continue;
    const y=nearestYarn(p,rgbToLab(...hexToRgb(hex))).yarn; if(y && !seen.has(y.label)){ seen.add(y.label); out.push({yarn:y, at:pm.index, pantone:pm[1]}); } }
  return out.sort((a,b)=>a.at-b.at);
}
const COLOUR_WORDS=[["blue",/\b(blue|bleu|blau|azul|blu|blauw|niebiesk\w*)\b/],["red",/\b(red|rouge|rot|rojo|rosso|rood|czerwon\w*)\b/],["green",/\b(green|vert|grün|gruen|verde|groen|zielon\w*)\b/],
  ["yellow",/\b(yellow|jaune|gelb|amarillo|giallo|geel)\b/],["orange",/\b(orange|naranja|arancione|oranje)\b/],["purple",/\b(purple|violet|lila|morado|viola|paars)\b/],
  ["pink",/\b(pink|rose|rosa|roze)\b/],["gold",/\b(gold|golden|doré|dorado|oro|goud)\b/],["silver",/\b(silver|argent|silber|plata|argento|zilver)\b/],
  ["white",/\b(white|blanc|weiss|weiß|blanco|bianco|wit)\b/],["black",/\b(black|noir|schwarz|negro|nero|zwart)\b/],["grey",/\b(gr[ae]y|gris|grau|grigio|grijs)\b/],["brown",/\b(brown|marron|braun|marrón|marrone|bruin)\b/]];
const COLOUR_HEX={blue:"#1F5FBF",red:"#C8102E",green:"#2E9E44",yellow:"#FFD100",orange:"#FF8200",purple:"#5C2D91",pink:"#E7759A",gold:"#C9A227",silver:"#A7A9AC",white:"#FFFFFF",black:"#1A1A1A",grey:"#808080",brown:"#6B4226"};
function colourFamily(hex){ const [r,g,b]=hexToRgb(hex).map(v=>v/255), mx=Math.max(r,g,b), mn=Math.min(r,g,b), d=mx-mn, sat=mx? d/mx : 0;
  if(sat<0.22) return mx>0.85?"white": mx<0.2?"black":"grey";
  let h= d===0?0 : mx===r? 60*(((g-b)/d)%6) : mx===g? 60*((b-r)/d+2) : 60*((r-g)/d+4); if(h<0) h+=360;
  if(h<15||h>=345) return mx<0.45?"brown":"red"; if(h<40) return mx<0.55?"brown":"orange"; if(h<65) return mx<0.75&&sat<0.75?"gold":"yellow"; if(h<170) return "green"; if(h<260) return "blue"; if(h<300) return "purple"; return "pink"; }
const BG_WORDS=/(\bmatt?\b(?!\s*(?:size|dimension))|\btapis\b|\bfelpudo\b|\balfombra\b|\bteppich\b|\bzerbino\b|colou?r preference|preferred colou?r|mat colou?r|colou?r of the mat|couleur du tapis|farbe der matte|fond|background|\bbg\b|hintergrund|fondo|fundo|achtergrond|pozad|háttér|hatter|tło|tlo|sfondo|bakgrund|baggrund|tausta|grund)/i;
const LOGO_WORDS=/(logo|texte?|text|schrift|lettering|letters|lettres|letras|lettere|writing|wording|[ée]criture|scritta|tekst|testo|texto|písmo|felirat|napis|szöveg)/i;
function readSpecial(p,sp){
  const res={bg:null, logo:[], shape:null, photo:false, keepAll:false, edgeCm:null, alignX:null, alignY:null, fill:false, neg:[], negWords:[], logoWord:null, colourMap:[], notes:[]}; if(!sp) return res;
  { const m=sp.match(/(\d+(?:[.,]\d+)?)\s*cm\s*(?:du|de|des|from(?: the)?|vom|van|dal|of(?: the)?)?\s*(?:bord|edge|border|rand|kant|bordo|margin|marge)/i) || sp.match(/(?:margin|marge|bord|edge|rand|abstand)\D{0,20}(\d+(?:[.,]\d+)?)\s*cm/i);
    if(m){ const v=parseFloat(m[1].replace(",",".")); if(v>0 && v<60){ res.edgeCm=v; res.notes.push("Margin "+v+" cm from the edge (from instructions)."); } } }
  { const SYN={noir:"black",schwarz:"black",negro:"black",nero:"black",zwart:"black",blanc:"white",weiss:"white","weiß":"white",blanco:"white",bianco:"white",wit:"white"};
    for(const m of sp.toLowerCase().matchAll(/(?:\bno|\bnot|\bsans|\bpas\s+de|\bkein\w*|\bohne|\bsin|\bsenza|\bgeen|\bzonder|\bwithout)\s+([a-zà-ÿß]+)/g)) res.negWords.push(SYN[m[1]]||m[1]); }
  /* "match the background as close as possible to the image" (Taste Perthshire 5192671): the mat is the picture's own backdrop */
  if(/\bmatch\w*\s+(?:the\s+)?(?:background|backround|mat|base)\b[^.]{0,60}\b(?:image|picture|photo|artwork|attached|screenshot)\b|\b(?:background|mat)\s+(?:colou?r\s+)?(?:as|like)\s+(?:in\s+)?the\s+(?:image|picture|photo|artwork)\b/i.test(sp)) res.matFromArt=true;
  const clauses=sp.split(/\n|\/(?![\d])|;|\.(?=\s)/).map(c=>c.trim()).filter(Boolean);
  // "No black in background": a colour named after a no / not / sans / kein is one the customer does not want (Bricomarché 5158205)
  /* "I tried mushroom but the customer has asked for a better match" (Taste Perthshire 5192671): a yarn already tried and turned down */
  const NEG=/(\bno|\bnot|\bsans|\bpas\s+(?:de|d'|en)|\bkein\w*|\bohne|\bsin|\bsenza|\bgeen|\bzonder|\bnon|\bwithout|\btried|\binstead\s+of|\brather\s+than|\bother\s+than|\bprobiert|\bessay[ée]|\bgeprobeerd)\s+(?:\w+\s+)?$/i;
  for(const cl of clauses){ const lcl=cl.toLowerCase(), posOf=c=>{ for(const k of [c.yarn.code, c.yarn.name, (c.yarn.name||"").split(" ").pop()]){ if(!k) continue; const i=lcl.indexOf(k.toLowerCase()); if(i>=0) return i; } return c.at; };
    const all=findCodes(p,cl), codes=all.filter(c=>{ const i=posOf(c); const neg=NEG.test(cl.slice(Math.max(0,i-18),i)); if(neg) res.neg.push(c.yarn.label); return !neg; }); if(!codes.length) continue;
    const bgPos=cl.search(BG_WORDS), lgPos=cl.search(LOGO_WORDS);
    if(bgPos>=0 && lgPos>=0){ // both named: each colour belongs to the word right after it ("grey on a light ash background") or else the last word before it
      const kw=[]; for(const [re,t] of [[new RegExp(BG_WORDS.source,"gi"),"bg"],[new RegExp(LOGO_WORDS.source,"gi"),"logo"]]){ let m; while((m=re.exec(cl))) kw.push({at:m.index,t,end:m.index+m[0].length}); }
      kw.sort((a,b)=>a.at-b.at);
      for(const c of codes){ const pv0=[...kw].reverse().find(k=>k.at<c.at); // "Matt in C34", "fond: c11": a colour right after its word belongs to that word
        if(pv0 && /^\s*(?:in|en|im|in der|de|del|di|à|a|auf|=|:|-|–)?\s*(?:the\s+|le\s+|la\s+)?(?:colou?r\s+|couleur\s+|farbe\s+)?$/i.test(cl.slice(pv0.end,c.at))){ if(pv0.t==="bg" && !res.bg) res.bg=c.yarn; else res.logo.push(c.yarn); continue; }
        const nx=kw.find(k=>k.at>c.at && k.at-c.at<30 && !/[,;:]/.test(cl.slice(c.at,k.at)) && !codes.some(o=>o!==c && o.at>c.at && o.at<k.at)), pv=[...kw].reverse().find(k=>k.at<c.at), t=(nx||pv||{t:"logo"}).t;
        if(t==="bg" && !res.bg) res.bg=c.yarn; else res.logo.push(c.yarn); } }
    else if(bgPos>=0){ res.bg=res.bg||codes[0].yarn; codes.slice(1).forEach(c=>res.logo.push(c.yarn)); }
    else codes.forEach(c=>res.logo.push(c.yarn)); }
  let t=sp.toLowerCase();
  // "change all the black text to white" (Petrarca 5165620): one colour of the artwork becomes another
  { const fam=w=>{ for(const [f,re] of COLOUR_WORDS) if(re.test(w)) return f; return null; };
    for(const m of t.matchAll(/(?:change|make|turn|replace|switch|chang\w*|cambi\w*|ändern|umfärben|cambiar|mettre|passer|zet)\s+(?:all\s+|tout\w*\s+|the\s+|le\s+|les\s+|la\s+|il\s+|el\s+|los\s+|das\s+|die\s+)*([a-zà-ÿß]+)\s+(?:[a-zà-ÿß]+\s+){0,2}?(?:to|into|in|en|a|zu|naar)\s+([a-zà-ÿß]+)/g)){
      const a=fam(m[1]), b=fam(m[2]); if(a && b && a!==b){ res.colourMap.push([a,b]); res.notes.push("Logo "+a+" changed to "+b+" (from instructions)."); } }
    /* "please use 419 for all the black parts" (Clubhouse 5189599): a yarn code for one colour of the artwork */
    for(const m of t.matchAll(/\b(?:use|make|in|put|do|mettre|utiliser|verwenden)\s+(?:the\s+|colou?r\s+|yarn\s+)?([a-z]?\d{1,3})\s+(?:for|on|pour|für)\s+(?:all\s+|tout\w*\s+)?(?:the\s+|les?\s+|la\s+|die\s+|alle\s+)?([a-zà-ÿß]+)\s+(?:parts?|elements?|bits?|areas?|text|lettering|lines?|parties|éléments|teile|bereiche)\b/g)){
      const a=fam(m[2]), y=findYarn(p,m[1].toUpperCase()); if(a && y){ res.colourMap.push([a,"#Y:"+y.label]); res.notes.push("Logo "+a+" parts in "+y.label+" (from instructions)."); } } }
  // "use the blue in text and logo": a plain colour word for the logo, matched later to that colour in the artwork (Nord Anglia 5159147)
  if(!res.logo.length){ for(const cl of clauses){ if(!LOGO_WORDS.test(cl)) continue; const lc=cl.toLowerCase();
      for(const [fam,re] of COLOUR_WORDS){ const m=lc.match(re); if(!m) continue; const before=lc.slice(Math.max(0,m.index-18),m.index);
        if(/(background|fond|fondo|hintergrund|achtergrond|tapis|felpudo|alfombra|matt?e?)(\W+[a-zà-ÿ]{1,4}){0,2}\W*$/.test(before) || NEG.test(before)) continue;
        if(/\b(keep|kept|garder|gardez|garde|behalten|beibehalten|mantener|mantenere|houden|leave)\W+(?:[a-zà-ÿ]+\W+){0,2}$/.test(before)) continue; /* "garder le rouge" = keep the red as it is, not a logo colour (GT Solutions 5188066) */ // "el fondo en gris oscuro" is the mat (Do Laundry 5176483)
        const after=lc.slice(m.index+m[0].length, m.index+m[0].length+16); if(/^\W*(background|fond|hintergrund|fondo|achtergrond)/.test(after)) continue;
        res.logoWord=fam; break; } if(res.logoWord) break; }
    if(res.logoWord) res.notes.push("Logo in "+res.logoWord+" (from instructions): the "+res.logoWord+" of the artwork, or the nearest yarn."); }
  if(/(half|1\/2|demi|halb|halv|semi)[^a-z]{0,3}\s*(round|rond|rund|circle|cercle|kreis|cirkel)|\barche?\b|\bbogen\b|\bdome\b|dôme/.test(t)) res.shape="arch";
  else if(/\b(ovale?|ovaal|oválne|ovális)\b/.test(t)) res.shape="oval";
  else if(/\b(circle|circular|round mat|rond|runde?|kreis|cirkel|kör|kruh|redond[ao]|rotond[ao]|circolare|okrągł\w*|kulat\w*)\b|diameter|diamètre|durchmesser|(^|\s)ø\s*\d/.test(t) && !/round(ed)?\s+corner/.test(t)) res.shape="circle";
  /* "pale pink base please with logo on top" (Ella's Belles 5188077): "on top" of the base is layering, not a place on the mat */
  /* a yarn named in words beside a mat word: "pale pink base" (Ella's Belles 5188077) -> B06 Pale Pink */
  if(!res.bg){ let best=null; for(const y of (YARNS[p]||[])){ const nm=y.label.replace(/^[A-Z]?\d{1,3}\s+/,"").replace(/\s*-\s*NS\d+$/i,"").toLowerCase(); if(nm.length<4) continue;
      const e=nm.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"), re=new RegExp("(?<![a-z])"+e+"(?![a-z])\\s+(?:[a-z]+\\s+){0,1}(?:base|background|backround|mat|matt|backdrop)\\b|\\b(?:base|background|mat|fond|fondo|hintergrund|tapis)\\s+(?:colou?r\\s+)?(?:in\\s+|en\\s+|of\\s+|:\\s*)?"+e+"(?![a-z])");
      if(re.test(t) && (!best || nm.length>best.n)) best={y,n:nm.length}; }
    if(best){ res.bg=best.y; res.notes.push("Mat "+best.y.label+" (named in the instructions)."); } }
  const t0=t; const layered=/\b(base|background|mat|backdrop|fond|fondo)\b[^.]{0,40}\b(logo|design|text)\s+(?:on top|on it|over it)\b/.test(t); if(layered) t=t.replace(/\b(logo|design|text)\s+on top\b/g,"$1 overlaid");
  { // placement: "le logo doit être placé à gauche" (Deco Cuisine 5157385); only when one side is named
    // the side must belong to the logo's placement, not describe a part of it ("including the little part on the left side",
    // Winterplateau 5175945): a placement or logo word shortly before it
    const P="(?:logo|design|emblem|text|place[ds]?|put|position\\w*|align\\w*|centr\\w*|plac[ée]\\w*|placer|mettre|mis|coloca\\w*|posiz\\w*|platzier\\w*|setzen|zet|links|upper half|lower half)", near=w=>new RegExp(P+"[^.()]{0,45}?(?:"+w+")").test(t);
    const L=near("\\b(?:left|links|izquierda|sinistra|esquerda)\\b|à gauche|a gauche"), R=near("\\b(?:right|rechts|derecha|destra|direita)\\b|à droite|a droite");
    const T=near("\\b(?:top|oben|arriba)\\b|en haut|in alto|bovenaan")||/upper half|top half|moitié supérieure|obere hälfte/.test(t), B=near("\\b(?:bottom|unten|abajo)\\b|en bas|in basso|onderaan")||/lower half|bottom half|moitié inférieure|untere hälfte/.test(t);
    if(L!==R) res.alignX=L?"left":"right"; if(T!==B) res.alignY=T?"top":"bottom";
    if(res.alignX||res.alignY) res.notes.push("Logo placed "+[res.alignY,res.alignX].filter(Boolean).join(" ")+" (from instructions): check the position and size."); }
  // "mettre le logo sur toute la dimension du tapis": the logo fills the mat, small margin
  // "the logo should be around 85cm wide" (5175810) / "logo ... 40 cm high": the logo's size on the mat
  { const m=t.match(/\b(?:logo|design|emblem|text|schriftzug|logotipo)\b[^.]{0,40}?(\d{2,3}(?:[.,]\d)?)\s*cm\s*(?:\(?\s*)?(wide|width|breit|breite|large|largeur|de large|ancho|de ancho|larg[ou]|high|height|tall|hoch|h[öo]he|haut|hauteur|alto|de alto)\b/) || t.match(/\b(wide|width|breite|largeur|ancho|high|height|h[öo]he|hauteur|alto)\b[^.]{0,12}?(?:of\s+)?(?:the\s+)?logo[^.]{0,12}?(\d{2,3}(?:[.,]\d)?)\s*cm/);
    if(m){ const a=/\d/.test(m[1])? [m[1],m[2]] : [m[2],m[1]], v=parseFloat(a[0].replace(",",".")); if(v>=10 && v<=400){ res.logoCm={v, dim:/high|height|tall|hoch|h[öo]he|haut|alto/.test(a[1])?"h":"w"}; res.notes.push("Logo "+v+" cm "+(res.logoCm.dim==="h"?"high":"wide")+" (from instructions)."); } } }
  /* "Please add the frame from the attached Design:5147370" (Enigma 5185870): the designer drew a thin rectangle in the logo
     colour about 5 cm in from the edge, 1 cm wide, logo inside it. */
  if(/\b(add|with|include|put|draw|ajouter|avec|mit|con|aggiungere|a[ñn]adir)\b[^.!]{0,40}\b(frame|border line|outline|cadre|rahmen|marco|cornice)\b/i.test(sp) && !/\b(remove|without|no|sans|ohne|sin|senza)\s+(the\s+)?(frame|border|cadre|rahmen|marco)/i.test(sp)){ res.frameLine=true; res.notes.push("Frame line in the logo colour, 5 cm in from the edge (from instructions)."); }
  // "logo bigger 20%" (5175711)
  { const m=t.match(/\b(?:bigger|larger|gr[öo]sser|größer|plus grand|m[áa]s grande|maior|pi[uù] grande|groter)\b[^.\d]{0,12}(\d{1,2})\s*%/) || t.match(/(\d{1,2})\s*%\s*(?:bigger|larger|gr[öo]sser|größer|plus grand|m[áa]s grande|maior|groter)/);
    if(m){ res.bigger=1+(+m[1])/100; res.notes.push("Logo "+m[1]+"% bigger (from instructions)."); } }
  // "I would like the symbol above in a larger size ... the text should be below" (Alingsåshem 5169405): stack the emblem over the text
  if(/\b(symbol|symbole|s[ií]mbolo|simbolo|symbolen|icon|icono|emblem|embl[eè]me|logo|logotipo|bild|picture|image)\b[^.]{0,40}\b(above|on top|over the text|au-dessus|en haut|encima|arriba|sopra|oben|ovanf[öo]r|ovanp[åa]|boven)\b/.test(t) && !(res.alignX && res.alignY) /* "logo en haut à droite du tapis" is a corner of the mat (Eiffage 5192060), not the emblem over the text */ || /\b(text|texte|texto|testo|schrift|texten|tekst)\b[^.]{0,40}\b(below|underneath|under|beneath|en dessous|au-dessous|debajo|abajo|sotto|unten|nedanf[öo]r|under|onder)\b/.test(t)){ res.stack=true; res.notes.push("Emblem placed above the text, larger (from instructions)."); }
  /* text to add to the artwork (TUVI 5191479: 'Compass in the centre with the following text below it in a basic font "Welcome To TUVI"';
     Elis 5191434: the portal's 'Added text information: Text: "Bienvenue à" Font: Arial Color: 405 Icy Grey Text: "Limousin" ...') */
  { const Q="[\"\u201c\u201d\u00ab\u00bb]", NQ="[^\"\u201c\u201d\u00ab\u00bb]", add=[];
    const re=new RegExp("\\bText:\\s*"+Q+"("+NQ+"{1,60})"+Q+"((?:(?!\\bText:).){0,90})","gi"); let m;
    while((m=re.exec(sp))){ const f=m[2].match(/Font:\s*([A-Za-z][\w \-]{1,30}?)\s*(?=Colou?r:|$)/i), c=m[2].match(/Colou?r:\s*([A-Z]?\d{2,3})\b/i); add.push({t:m[1].trim(),font:f?f[1].trim():null,yarn:c?c[1].toUpperCase():null,pos:null}); }
    if(!add.length){ const r2=new RegExp("\\b(?:text|texte|tekst|texto|testo|schrift)\\b[^.\"\u201c\u00ab]{0,50}?\\b(below|under|underneath|beneath|above|on top|over|en dessous|au-dessus|onder|boven|unter|über|debajo|encima)\\b[^\"\u201c\u00ab]{0,60}"+Q+"("+NQ+"{2,60})"+Q,"i"), m2=sp.match(r2);
      if(m2) add.push({t:m2[2].trim(),font:/basic|simple|plain|standard/i.test(sp)?null:null,yarn:null,pos:/below|under|beneath|dessous|onder|unter|debajo/i.test(m2[1])?"below":"above"}); }
    /* unquoted: "The wording Offsite to be added underneath the A&C Logo" (A+C 5194135) */
    if(!add.length){ const m3=sp.match(/\b(?:wording|word|words|text|tekst|texte)\s+([A-Z0-9][\w&'.-]*(?:\s+[A-Z0-9][\w&'.-]*){0,3})\s+(?:to\s+be\s+|should\s+be\s+|must\s+be\s+)?(?:added|placed|put|written|set)\s+(underneath|under|below|beneath|above|on\s+top\s+of|over)\b/);
      if(m3) add.push({t:m3[1].trim(),font:null,yarn:null,pos:/under|below|beneath/i.test(m3[2])?"below":"above"}); }
    if(add.length){ if(add.length===2 && !add[0].pos){ add[0].pos="above"; add[1].pos="below"; } for(const a of add) if(!a.pos) a.pos="below";
      res.addText=add; if(res.stack && !/\b(symbol|icon|emblem|logo|picture|image)\b[^.]{0,40}\b(above|on top)\b/i.test(t)){ res.stack=false; res.notes=res.notes.filter(n=>!/^Emblem placed above/.test(n)); }
      res.notes.push("Text to add: "+add.map(a=>"\u201c"+a.t+"\u201d "+a.pos+(a.yarn?" in "+a.yarn:"")).join(", ")+". Added in a plain sans if the artwork does not already have it: check the font."); } }
  if(/toute la (dimension|surface|largeur|taille)|tout le tapis|full (size|width|mat)|whole (mat|size)|entire mat|fill the (whole|mat|entire)|ganze[nr]? (matte|fläche|breite)|gesamte|todo el (tapete|felpudo|ancho)|tutta la (superficie|dimensione)|as much (of the )?(surface|space|area)|stretch it|as large as possible|as big as possible|so gro(ß|ss) wie m(ö|o)glich|lo m(á|a)s grande posible/.test(t)){ res.fill=true; res.notes.push("Logo enlarged to fill the mat (from instructions)."); }
  // "Ta bort 'Nära' och sträcket" (remove Nära and the dash): parts to take out by hand (ICA 5159135)
  if(/\b(remove|delete|leave out|take out|ta bort|entfern\w*|weglassen|supprim\w*|enlev\w*|retir\w*|quit\w*|elimin\w*|verwijder\w*|weghal\w*|rimuov\w*|togli\w*|fjern\w*|poista\w*|usuń\w*)\b/.test(t) && !/(do not|don't|dont|please don't|ne pas|nicht|no)\s+(remove|delete|supprim|entfern|quit|elimin|rimuov)/.test(t)){
    // the words to take out: quoted, or in capitals, next to the verb ("remove the text INVESTMENTS", 'delete the text "Friluftsfrämjandet"')
    const V="(?:remove|delete|leave out|take out|ta bort|entfern\\w*|weglassen|supprim\\w*|enlev\\w*|retir\\w*|quit\\w*|elimin\\w*|verwijder\\w*|rimuov\\w*|togli\\w*|fjern\\w*)";
    const q=sp.match(new RegExp(V+"[^.\"'“”‘’«»]{0,30}[\"'“”‘’«»]([^\"'“”‘’«»]{2,40})[\"'“”‘’«»]","i")) || sp.match(new RegExp(V+"[^.]{0,30}?\\b([A-ZÀ-Þ][A-ZÀ-Þ&'\\- ]{3,40}[A-ZÀ-Þ])\\b")) || sp.match(new RegExp("\\b([A-ZÀ-Þ][A-ZÀ-Þ&'\\-]{3,40})\\b[^.]{0,12}"+V));
    if(q){ res.removeWord=q[1].trim(); res.notes.push("Asked to remove \u201c"+res.removeWord+"\u201d: the studio takes out the line of text with that many letters. Check it."); }
    else res.notes.push("The instructions ask to remove part of the artwork: take it out by hand before uploading."); }
  { const Q="[\"'\u201c\u201d\u2018\u2019\u00ab\u00bb]", m=sp.match(new RegExp("(?:instead of|in place of|au lieu de|statt|anstatt|en lugar de|en vez de|invece di|in plaats van)\\s*"+Q+"([^\"'\u201c\u201d\u2018\u2019\u00ab\u00bb]{2,40})"+Q+"[^\"'\u201c\u201d\u2018\u2019\u00ab\u00bb]{0,25}?"+Q+"([^\"'\u201c\u201d\u2018\u2019\u00ab\u00bb]{2,40})"+Q,"i"))
      || sp.match(new RegExp("(?:replace|change|remplacer|ersetzen|cambiar|sostituire|vervang)\\s*(?:the\\s+(?:text|word)\\s*)?"+Q+"([^\"'\u201c\u201d\u2018\u2019\u00ab\u00bb]{2,40})"+Q+"\\s*(?:with|by|to|into|par|en|durch|mit|por|con|con|door)\\s*"+Q+"([^\"'\u201c\u201d\u2018\u2019\u00ab\u00bb]{2,40})"+Q,"i"));
    if(m){ res.removeWord=m[1].trim(); res.replaceWith=m[2].trim(); res.notes=res.notes.filter(n=>!/^Asked to remove/.test(n)); res.notes.push("Asked to change \u201c"+res.removeWord+"\u201d to \u201c"+res.replaceWith+"\u201d: the studio takes out that line and sets the new word in a bold sans. Check the font."); } }
  if(/photo\s*-?\s*realisti|foto\s*-?\s*realist|photoréalist|fotorealist|as a photo|print the photo/.test(t)) res.photo=true;
  if(/(do not|don't|dont|please don't)\s+(remove|delete|leave out)|include all|keep all|nothing removed|alle (texte|details)|nichts (weg|entfern)/.test(t)) res.keepAll=true;
  const old=t.match(/old mat\s*:?\s*(\d{6,})|re-?order|same (design )?as (before|last|old)|wie (die |das )?(alte|letzte)/); if(old) res.notes.push("Reorder"+(old[1]?" of mat "+old[1]:"")+": check the previous design first.");
  // "White text." with no other logo colour: the lettering (the artwork's black/grey) takes that colour, the coloured parts of
  // the emblem keep theirs (Stans & Press 5176836: yellow circle stays yellow, black lettering goes white)
  { const m=sp.match(/\b(white|black|grey|gray|silver|blanc|blanco|wei(?:ss|ß)|wit|zwart|noir|negro|schwarz)\s+(?:text|lettering|letters|writing|texte|schrift)\b|\b(?:text|lettering|letters|writing)\s+(?:(?:in|to|change[ds]?|should be|to be|must be|en)\s+){0,3}(white|black|grey|gray|silver)\b|(?<![a-zà-ÿ])(?:[eé]critures?|texte?s?|lettres?|lettrage|letras?|scritt[ae]|schrift(?:zug)?)\s+(?:en\s+|in\s+)?(blanc(?:he)?s?|noire?s?|gris(?:es?)?|blanc[oa]s?|negr[oa]s?|bianc[oa]|bianche|ner[oa]|nere|wei(?:ss|ß)e?r?|schwarze?r?)\b|(?<![a-zà-ÿ])(?:text|logo|schrift(?:zug)?|lettering|[eé]critures?|lettres|letters|letras)\b[^!?]{0,25}?\b(?:in|en)\s+(wei(?:ss|ß)|schwarz|white|black|blanc|noir)(?![a-zäöü])/i);
    /* German: "Bitte Text Logo etc. in weiß" (Geiss 5186605) */
    /* noun first, adjective after (Paradiso 5185868: "FOND 110 ECRITURE BLANCHE" = white writing; the designer did white) */
    if(m){ const raw=(m[1]||m[2]||m[3]||m[4]).toLowerCase(), word=/^blanc|^bianc|^wei/.test(raw)?"white":/^noir|^negr|^ner|^schwarz/.test(raw)?"black":/^gris/.test(raw)?"grey":raw, W={blanc:"white",blanco:"white",weiss:"white","weiß":"white",wit:"white",zwart:"black",noir:"black",negro:"black",schwarz:"black",gray:"grey"}[word]||word;
      const ty=res.logo.find(y=>(y.name||"").toLowerCase().includes(W)) || (W==="white"? extremeYarn(p,false) : W==="black"? extremeYarn(p,true) : null);
      if(ty && res.logo.length<=2 && !/\blogo\b/i.test(sp.replace(m[0],""))){ res.textYarn=ty; res.logo=[]; if(res.logoWord){ res.logoWord=null; res.notes=res.notes.filter(n=>!/^Logo in .* \(from instructions\): the /.test(n)); } /* other colours in such a note are about the paper or older requests (Regus 5176629: the designer kept the red dot) */ res.notes.push("Lettering in "+ty.label+", the emblem keeps its colours (from instructions)."); } } }
  // A hex colour ("our dark turquoise color is #245056. White text.", Stans & Press 5176836): the nearest yarn. With a separate
  // colour for the text and no logo word next to the hex, it is the mat colour, as the designer did.
  for(const m of sp.matchAll(/#([0-9a-f]{6})\b/gi)){ const rgb=hexToRgb("#"+m[1]), y=nearestYarn(p,rgbToLab(...rgb)).yarn; if(!y) continue;
    const before=sp.slice(Math.max(0,m.index-45),m.index).toLowerCase(), after=sp.slice(m.index+7,m.index+30).toLowerCase();
    const forLogo=/(logo|text|letter|lettering|writing|schrift|texte?)\W*(?:in|en|=|:)?\W*$/.test(before) || /^\W*(?:for|für|pour|para|voor)?\W*(?:the\s+)?(logo|text|letter)/.test(after);
    const textCol=/\b(white|black|grey|gray|gold|silver|blanc|blanco|wei(ss|ß)|wit|zwart|noir|negro)\s+(text|lettering|letters|writing|texte|schrift)\b|\b(text|lettering|letters)\s+(in\s+)?(white|black|grey|gray|gold|silver)\b/i.test(sp);
    const named=res.logo.filter(z=>{ const w=(z.name||"").split(" ").pop().toLowerCase(); return w.length>3 && before.includes(w); });
    if(!forLogo && textCol){ res.bg=y; res.logo=res.logo.filter(z=>!named.includes(z)); res.notes.push("Mat "+y.label+" (nearest to #"+m[1]+", from instructions)."); }
    else if(!res.logo.includes(y)){ res.logo=res.logo.filter(z=>!named.includes(z)); res.logo.push(y); res.notes.push("Logo "+y.label+" (nearest to #"+m[1]+", from instructions)."); } }
  return res;
}
function fillFromOrder(txt){
  if(!txt.trim()){ toast("Paste the order page text first."); return; }
  const line=label=>{ const m=txt.match(new RegExp("(?:^|\\n)[ \\t]*"+label+"[ \\t]*:?[ \\t]*([^\\n]*)(?:\\n[ \\t]*([^\\n]*))?","i")); if(!m) return null;
    const v=m[1].trim(); if(v) return v; const nx=(m[2]||"").trim(); return nx && !/^[A-Za-z ]{2,24}:/.test(nx) ? nx : ""; };
  const num=v=>parseFloat(String(v).replace(",","."));
  const done=[], missed=[];
  // every order starts from a clean slate
  S.edgeCm=null; S.alignX=null; S.alignY=null; S.fill=false; S.stackReq=false; S.addText=null; S.addTextHave=false; S.matFromArt=false; S.negYarns=[]; S.removeWord=null; S.replaceWith=null; S.logoCm=null; S.frameLine=false; S.roundBadge=null; S.tplMat=null; S.dropSmallOk=/\b(small|smaller|tiny|little|kleine?n?|petits?|petites?|peque[ñn][oa]s?|piccol[oi])\s+(text|texts|lettering|writing|schrift|texte?s?|letras|testo|line)\b[^.]{0,80}\b(remove|delete|leave out|omit|entfernen|weglassen|supprimer|enlever|quitar|eliminar|togliere)|\b(remove|delete|leave out|omit|entfernen|weglassen|supprimer|enlever|quitar|eliminar|togliere)\b[^.]{0,30}\b(small|smaller|tiny|kleine?n?|petits?|petites?|peque[ñn][oa]s?|piccol[oi])\s+(text|lettering|writing|schrift|texte?s?|letras|testo)/i.test(txt||""); S.bigger=1; S.textYarn=null; S.logoWord=null; S.colourMap=[]; S.innerPanel=null; S.bgLocked=false; S.bgSrc=null; S.bgOrder=null; S.photoReq=false; S.photoUser=false; S.logoSet=[]; S.logoYarn="auto"; S.photo=false; S.keepAll=false; S.orderNotes=[]; S.corner="square"; $("corner").value="square";
  S.minDetail=3; $("minDetail").value=3; const ph0=$("photoMode"); if(ph0) ph0.checked=false;
  const id=(txt.match(/Design Number\s*:?\s*(\d{4,})/i)||txt.match(/Design Number[\s\S]{0,60}?\b(\d{6,8})\b/i)||[])[1]; if(id){ S.id=id; $("designId").value=id; done.push("design "+id); } else missed.push("design ID");
  const prod=(txt.match(/^[ \t]*\d+\s*-\s*(.*(?:impression|colou?r\s*star|promo|scrape).*)$/im)||[])[1]||"";
  let st=null; if(/promo|scrape/i.test(prod)) st="promoscrape"; else if(/colou?r\s*star/i.test(prod)) st=/\bHD\b/i.test(prod)?"colorstar_hd":"colorstar"; else if(/impression/i.test(prod)) st="classic";
  if(st){ S.style=st; $("style").value=st; fillYarnSelects(); done.push(STYLES[st].label); } else missed.push("style");
  // sizes come as "115cm x 200cm", "120 x 65 cm", "1200x650mm", "1,20 m x 0,65 m", "120cm (W) x 65cm (H)"...
  const parseSize=t=>{ if(!t) return null; const m=String(t).match(/(\d+(?:[.,]\d+)?)\s*(mm|cm|m(?![a-wyz]))?[^\dx×X*]{0,12}?\s*(?:x|×|X|\*|by)\s*(\d+(?:[.,]\d+)?)\s*(mm|cm|m(?![a-z]))?/i); if(!m) return null;
    const u=(m[2]||m[4]||"cm").toLowerCase(), k=u==="mm"?0.1:u==="m"?100:1; let a=num(m[1])*k, b=num(m[3])*k;
    if(u==="cm" && !m[2] && !m[4] && a<=5 && b<=5){ a*=100; b*=100; } // "1.2 x 0.65" = metres
    return a>0&&b>0? [a,b] : null; };
  let w=0,h=0; const s1=parseSize(line("Size")); if(s1){ [w,h]=s1; }
  if(!(w>0&&h>0)){ const s2=parseSize(line("Size Note")); if(s2){ [w,h]=s2; } }
  if(w>0&&h>0){ const o=line("Style")||""; if(/landscape/i.test(o)){ [w,h]=[Math.max(w,h),Math.min(w,h)]; } else if(/portrait/i.test(o)){ [w,h]=[Math.min(w,h),Math.max(w,h)]; }
    S.sizeMissing=false; $("matW").classList.remove("need"); $("matH").classList.remove("need"); S.w=Math.round(w*10)/10; S.h=Math.round(h*10)/10; $("matW").value=S.w; $("matH").value=S.h; $("preset").value=PRESETS.some(([a,b])=>a===S.w&&b===S.h)?S.w+"x"+S.h:""; done.push(S.w+" × "+S.h+" cm"); }
  else { missed.push("SIZE — type the mat size by hand"); $("matW").value=""; $("matH").value=""; $("preset").value=""; S.sizeMissing=true; $("matW").classList.add("need"); $("matH").classList.add("need"); toast("Mat size not found on the order: type it in Width / Height."); }
  const cn=line("Mat Corner"); if(cn){ S.corner=/round/i.test(cn)?"rounded":"square"; $("corner").value=S.corner; }
  const p=pal();
  const bgT=line("Background Colou?r"), bgY=findYarn(p,bgT); if(bgY){ S.bg=bgY.label; S.bgLocked=true; S.bgSrc="order"; S.bgOrder=bgY.label; done.push("background "+bgY.label); } else if(bgT) missed.push("background \""+bgT+"\"");
  const bdT=line("Border"); if(bdT!==null){ const bdY=/without|^no\b|none/i.test(bdT)||!bdT? null : findYarn(p,bdT); S.border=bdY?bdY.label:"none"; if(bdT && !bdY && !/without|^no\b|none/i.test(bdT)) missed.push("border \""+bdT+"\""); }
  const lgT=line("Logo Colou?r"); const lgCodes=findCodes(p,lgT).map(c=>c.yarn); const lgY=lgCodes.length?null:findYarn(p,lgT);
  S.logoSet=[]; S.logoYarn="auto"; S.orderLogo=!!(lgCodes.length||lgY);
  if(lgCodes.length>1){ S.logoSet=lgCodes.map(y=>y.label); S.logoYarn="set"; done.push("logo "+S.logoSet.join(" + ")); }
  else if(lgCodes.length===1||lgY){ S.logoYarn=(lgCodes[0]||lgY).label; done.push("logo "+S.logoYarn); }
  else if(lgT) missed.push("logo colour \""+lgT+"\"");
  // Special Instructions: colour codes, shape, photo and "keep everything" requests, in any language
  const spRaw=(txt.match(/Special Instructions\s*:?\s*([\s\S]*?)(?:\n\s*(?:Download Links|Click to download|Similar Designs|Return to Queue)|$)/i)||[])[1]||"";
  const SP=readSpecial(p,spRaw); const notes=[];
  if(S.bgSrc==="order" && !SP.bg && (SP.neg.some(l=>{ const a=yarnBy(p,l), b=yarnBy(p,S.bgOrder); return a&&b&&de2000(a.lab,b.lab)<10; }) || SP.negWords.includes(((yarnBy(p,S.bgOrder)||{}).name||"").toLowerCase().split(/[\s-]+/)[0]))){ S.bgSrc=null; S.bgLocked=false; notes.push("not "+S.bgOrder+" as background (the instructions say no "+((yarnBy(p,S.bgOrder)||{}).name||"").toLowerCase().split(/[\s-]+/)[0]+")"); }
  if(SP.bg){ S.bg=SP.bg.label; S.bgLocked=true; S.bgSrc="instr"; notes.push("background "+SP.bg.label+" (from instructions)"); }
  if(SP.logo.length){ const set=[...new Set([...(S.logoYarn!=="auto"&&S.logoYarn!=="set"?[S.logoYarn]:[]),...S.logoSet,...SP.logo.map(y=>y.label)])].filter(l=>l!==S.bg);
    if(set.length===1){ S.logoYarn=set[0]; S.logoSet=[]; } else if(set.length>1){ S.logoSet=set; S.logoYarn="set"; }
    notes.push("logo "+set.join(" + ")+" (from instructions)"); }
  if(SP.edgeCm) S.edgeCm=SP.edgeCm;
  S.alignX=SP.alignX; S.alignY=SP.alignY; S.fill=SP.fill; S.stackReq=!!SP.stack; S.addText=SP.addText||null; S.matFromArt=!!SP.matFromArt; S.negYarns=SP.neg||[]; S.removeWord=SP.removeWord||null; S.replaceWith=SP.replaceWith||null; S.logoCm=SP.logoCm||null; S.frameLine=!!SP.frameLine; S.bigger=SP.bigger||1; S.textYarn=SP.textYarn? SP.textYarn.label : null; S.logoWord=SP.logoWord; S.colourMap=SP.colourMap; if(SP.logoWord){ S.orderLogo=true; notes.push("logo "+SP.logoWord); } if(SP.fill) notes.push("logo fills the mat"); if(SP.logo.length) S.orderLogo=true; if(SP.alignX||SP.alignY) notes.push("logo "+[SP.alignY,SP.alignX].filter(Boolean).join(" "));
  if(SP.shape){ S.corner=SP.shape; $("corner").value=SP.shape; notes.push(SP.shape+" mat"); }
  if(SP.photo){ S.photoReq=true; notes.push("photo-realistic artwork requested"); }
  if(SP.keepAll){ S.keepAll=true; S.minDetail=1; $("minDetail").value=1; notes.push("keep all small details"); }
  S.orderNotes=SP.notes;
  fillYarnSelects();
  if(S.clusters.length){ const p2=pal(); for(const c of S.clusters){ const m=nearestYarn(p2,c.lab); c.yarn=m.yarn.label; c.de=m.de; } separateYarns(); applyLogoYarn(); decideBg(); decidePanel(); contrastSwap(); fillYarnSelects();
    const ph=reqPhoto() || autoPhoto(); S.photo=ph; $("photoMode").checked=ph; computeBBox(); renderYarnMap(); retrace(); } else render();
  updateSpec();
  const spTxt=spRaw.trim().replace(/\s+/g," "); const sp=spTxt && !/^none\.?$/i.test(spTxt) ? " Special instructions: “"+spTxt+"”" : "";
  const r=$("fillResult"); r.hidden=false; r.textContent="Filled: "+done.join(", ")+"."+(notes.length?" From instructions: "+notes.join(", ")+".":"")+(missed.length?" Not found, set by hand: "+missed.join(", ")+".":"")+(S.orderNotes.length?" "+S.orderNotes.join(" "):"")+sp;
  toast("Work order filled from the order page");
}

/* ---------- misc UI ---------- */
let toastT; function toast(m){ const t=$("toast"); t.textContent=m; t.hidden=false; clearTimeout(toastT); toastT=setTimeout(()=>t.hidden=true,3200); }
function busy(m){ S.tracing=!!m; const b=$("busy"); b.hidden=!m; if(m) b.textContent=m; }
function bind(id,key,fn,parse){ const el=$(id); el.addEventListener(el.type==="range"||el.type==="number"||el.type==="text"?"input":"change",()=>{ S[key]=parse?parse(el.value):el.value; fn&&fn(); }); }
bind("designId","id",updateSpec,v=>v.trim()||"design");
$("style").addEventListener("change",e=>{ S.style=e.target.value; fillYarnSelects();
  const p=pal(); for(const c of S.clusters){ const m=nearestYarn(p,c.lab); c.yarn=m.yarn.label; c.de=m.de; } separateYarns(); applyLogoYarn(); decideBg(); contrastSwap(); fillYarnSelects();
  renderYarnMap(); retrace(); updateSpec(); });
$("preset").addEventListener("change",e=>{ if(!e.target.value) return; const [w,h]=e.target.value.split("x").map(Number); S.w=w;S.h=h; S.sizeMissing=false; $("matW").classList.remove("need"); $("matH").classList.remove("need"); $("matW").value=w;$("matH").value=h; render(); updateSpec(); });
const sizeChange=()=>{ $("preset").value = PRESETS.some(([w,h])=>w===S.w&&h===S.h)? S.w+"x"+S.h : ""; render(); updateSpec(); };
bind("matW","w",sizeChange,v=>Math.max(30,+v||30)); bind("matH","h",sizeChange,v=>Math.max(30,+v||30));
["matW","matH"].forEach(id=>$(id).addEventListener("input",()=>{ if(+$("matW").value>0 && +$("matH").value>0){ $("matW").classList.remove("need"); $("matH").classList.remove("need"); S.sizeMissing=false; } }));
bind("corner","corner",()=>{render();updateSpec();});
$("bgYarn").addEventListener("change",e=>{ S.bg=e.target.value; S.bgLocked=true; S.bgSrc="user"; syncChips(); renderYarnMap(); render(); updateSpec(); });
$("logoYarn").addEventListener("change",e=>{ S.logoYarn=e.target.value; syncChips();
  if(S.logoYarn==="auto"){ const p=pal(); for(const c of S.clusters){ const m=nearestYarn(p,c.lab); c.yarn=m.yarn.label; c.de=m.de; } separateYarns(); } else applyLogoYarn();
  renderYarnMap(); retrace(); updateSpec(); });
$("bFill").addEventListener("click",()=>fillFromOrder($("orderText").value));
$("borderYarn").addEventListener("change",e=>{ S.border=e.target.value; syncChips(); render(); updateSpec(); });
bind("borderW","borderW",()=>{render();updateSpec();},v=>Math.max(1,+v||1));
bind("scale","scale",()=>{ $("oScale").textContent=Math.round(S.scale*100)+"%"; render(); updateSpec(); },v=>v/100);
bind("dx","dx",()=>{ $("oDx").textContent=S.dx; render(); },Number);
bind("dy","dy",()=>{ $("oDy").textContent=S.dy; render(); },Number);
bind("kSel","k",analyze);
let smT; bind("smooth","smooth",()=>{ $("oSmooth").textContent=S.smooth; clearTimeout(smT); smT=setTimeout(analyze,250); },Number);
let mdT; bind("minDetail","minDetail",()=>{ clearTimeout(mdT); mdT=setTimeout(retrace,300); },v=>Math.max(0,+v||0));
let rdT; bind("roundMM","roundMM",()=>{ clearTimeout(rdT); rdT=setTimeout(retrace,300); },v=>Math.max(0,+v||0));
bind("build","build",retrace);
$("cleanupMode").addEventListener("change",e=>{ S.cleanupUser=e.target.checked; if(e.target.checked){ S.photo=false; S.photoUser=true; $("photoMode").checked=false; } analyze(); });
$("photoMode").addEventListener("change",e=>{ S.photo=e.target.checked; S.photoUser=true; if(!S.photo){ computeBBox(); retrace(); } else doTrace(); });
$("bPlain").onclick=()=>{ S.plain=true; S.traceJob++; busy(null); S.layers=[]; S.photo=false; $("photoMode").checked=false; $("srcName").textContent="Plain mat"; $("srcInfo").textContent="No logo: only the background colour"; $("thumb").removeAttribute("src"); $("srcTools").hidden=true; renderYarnMap(); render(); updateSpec(); };
const setView=v=>{ S.view=v; $("vMock").setAttribute("aria-pressed",v==="mockup"); $("vProof").setAttribute("aria-pressed",v==="proof"); render(); };
$("vMock").onclick=()=>setView("mockup"); $("vProof").onclick=()=>setView("proof");
new ResizeObserver(()=>render()).observe($("stage"));
matchMedia("(prefers-color-scheme: dark)").addEventListener("change",render);

/* ---------- sample logo (invented brand, deliberately low-res) ---------- */
async function loadSample(){
  try{ await document.fonts.load('700 60px "Barlow Condensed"'); }catch(_){}
  const c=document.createElement("canvas"); c.width=420; c.height=170; const x=c.getContext("2d");
  x.fillStyle="#ffffff"; x.fillRect(0,0,420,170);
  x.fillStyle="#1f2f5c"; x.beginPath(); x.arc(78,85,58,0,Math.PI*2); x.fill();
  x.fillStyle="#e2a33a"; x.beginPath(); x.arc(78,92,26,Math.PI,0); x.fill();
  x.strokeStyle="#ffffff"; x.lineWidth=6; for(let i=0;i<3;i++){ x.beginPath(); x.moveTo(36,104+i*12); for(let t=0;t<=84;t+=4) x.lineTo(36+t,104+i*12+Math.sin(t/7)*3.5); x.stroke(); }
  const fit=(t,font,size,maxW,y,col)=>{ x.font=`${font} ${size}px "Barlow Condensed","Arial Narrow",sans-serif`; const m=x.measureText(t).width; x.save(); x.translate(152,y); if(m>maxW) x.scale(maxW/m,1); x.fillStyle=col; x.fillText(t,0,0); x.restore(); };
  x.textBaseline="alphabetic"; fit("HARBOURLINE",700,70,252,98,"#1f2f5c"); fit("HOTEL  ·  EST. 1987",600,30,252,136,"#e2a33a");
  const small=document.createElement("canvas"); small.width=300; small.height=121; small.getContext("2d").drawImage(c,0,0,300,121);
  const url=small.toDataURL("image/jpeg",0.55); const img=new Image();
  img.onload=()=>{ S.isSample=true; $("thumb").src=url; ingest(img,"harbourline-logo.jpg","300 × 121 px JPEG"); };
  img.src=url;
}
fillYarnSelects(); updateSpec(); render(); if(!window.__noSample) loadSample();
