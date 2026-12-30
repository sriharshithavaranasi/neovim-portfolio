// Vector exhibits for the template's 16:9 shot viewer and its wheel.
// Built from project descriptions, rather than mock screenshots.
const txt = str=>String(str).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
const dim="#a7a9ab",fg="#eeeae1",paper="#101114";
const colors=["#90dbca","#f1c373","#c4b0ff","#fba589","#79cfff","#c1df82"];
const type=(x,y,str,size=24,color=fg,align="start")=>`<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="${align}">${txt(str)}</text>`;
const path=(d,color,w=2,fill="none")=>`<path d="${d}" fill="${fill}" stroke="${color}" stroke-width="${w}"/>`;
const dot=(x,y,r,col,fill=paper)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${col}" stroke-width="2"/>`;
const box=(x,y,w,h,c,f=paper,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${c}" stroke-width="2"/>`;
function frame(p,c,sub,main){
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" font-family="monospace">
 <defs><pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="12" cy="12" r="1.1" fill="#38393d"/></pattern></defs>
 <rect width="960" height="540" fill="${paper}"/><rect width="960" height="540" fill="url(#dots)"/>
 ${path("M28 70H932 M28 477H932","#424446",1)}
 ${type(32,46,p.name,30,c)}${type(928,45,sub,21,dim,"end")}
 ${main}
 ${type(32,518,p.tag,22,c)}${type(928,518,p.when,21,dim,"end")}
 </svg>`;
}
const views = {
 agentrust(c){
  let g=path("M325 277H390M574 277H663",c,3);
  for(const [i,s] of ["authority","alignment","manipulation","reversibility"].entries()){
   const y=155+i*80;
   g+=type(46,y+8,s,27)+path("M279 "+y+"H314L390 277",c)+dot(279,y,5,c,c);
  }
  g+=path("M480 132L590 178V277Q590 372 480 419Q370 372 370 277V178Z",c,4,"#132829")+path("M480 154L571 192V273Q571 352 480 396Q389 352 389 273V192Z",c,1)+path("M428 271l37 37 69-80",c,12);
  ["allow","escalate","block"].forEach((s,i)=>{
   const y=175+i*102,col=[c,"#f6c171","#fb8c82"][i];
   g+=path("M591 277H617L677 "+y+"H706",col)+dot(706,y,5,col,col)+type(745,y+10,s,30,col);
  });return g;
 },
 lumi(c){
  let g="";
  ["l","u","m","i"].forEach((s,i)=>{
   const x=68+i*222;
   g+=box(x,117,158,244,"#665a46",paper,18);
   for(let k=1;k<=6;k++){
    const on=["123","136","134","24"][i].includes(String(k));
    g+=dot(x+(k>3?112:46),172+((k-1)%3)*67,22,on?c:"#514c42",on?c:"#191816");
   }
   g+=type(x+79,428,s,53,c,"middle");
  });return g;
 },
 "authority-bias"(c){
  let g=type(50,135,"Required formulas retained",31);
  [["Layperson tone",0,"0 of 6"],["Authoritative tone",.88,"88%"]].forEach(([label,f,v],i)=>{
   const y=196+i*132;
   g+=type(52,y,label,25,dim)+box(52,y+20,687,38,"#48454e","#211e2a")+(f?box(52,y+20,687*f,38,c,c):"")+type(915,y+56,v,39,c,"end");
  });
  return g+type(52,445,"540 responses  /  GPT-5.1 + Gemini 3",24,dim);
 },
 bomma(c){
  let g=box(333,124,300,296,c,"#1f1817",9)+box(353,146,260,250,"#724838");
  for(let i=0;i<10;i++)g+=dot(345+i*30,136,4,c)+dot(345+i*30,409,4,c);
  for(let j=0;j<5;j++)g+=dot(483,272,[110,95,76,68,43][j],j%2?"#965943":c);
  for(let k=0;k<8;k++)g+=`<path d="M483 177L519 248" transform="rotate(${k*45} 483 272)" stroke="${c}" stroke-width="2"/>`;
  g+=dot(466,252,9,c,c);
  [["shutter",148],["battery",277],["microSD",405]].forEach(([s,y])=>g+=type(40,y+7,s,26)+path("M180 "+y+"H250L332 "+(270+(y-270)*.65),c));
  return g+path("M635 221L688 188H748M635 319L688 352H748",c)+type(772,198,"ESP32",28,c)+type(772,363,"OV2640",28,c);
 },
 "synthesis-auditor"(c){
  let g="";
  for(let i=0;i<100;i++){
   let a=i*Math.PI/50, x=Math.sin(a),y=-Math.cos(a);
   g+=path("M"+(245+x*133)+" "+(270+y*133)+"L"+(245+x*161)+" "+(270+y*161),i<94?c:"#44464c",6);
  }
  return g+type(245,284,"94.1%",61,c,"middle")+type(245,326,"verified",25,dim,"middle")+type(478,218,"29",94,c)+type(478,267,"cases of sycophantic",28)+type(478,304,"drift flagged",28)+type(478,390,"Llama / Groq API",24,dim);
 },
 voltra(c){
  let g="";
  for(let i=0;i<50;i++){
   const x=63+(i%10)*38,y=141+Math.floor(i/10)*56;
   g+=box(x,y,26,42,c,"#222b1c",3)+box(x+7,y-6,12,5,c,c)+path("M"+(x+16)+" "+(y+8)+"l-9 15h12l-9 13",c,2);
  }
  return g+type(483,200,"$8.2B–$28.3B",55,c)+type(483,263,"Estimated annual value",27)+type(483,301,"of wasted minerals",27)+type(483,389,"50 US states",27,dim);
 }
};
function wrap(str,n) {
 const rows=[""];
 for(const word of str.split(" ")){
   if((rows.at(-1)+" "+word).trim().length>n)rows.push("");
   rows[rows.length-1]=(rows.at(-1)+" "+word).trim();
 }
 return rows;
}
export function makeFigures(config,write){
 config.projects.forEach((p,i)=>{
   const color=colors[i%colors.length];
   if(!views[p.id])return;
   write("site/"+p.shots[0],frame(p,color,p.id==="lumi"?"lowercase Braille":"overview",views[p.id](color)));
   const q=wrap(p.question,42), a=wrap(p.outcome,61);
   const prose=q.map((s,k)=>type(48,145+43*k,s,32,color)).join("")+a.map((s,k)=>type(48,173+q.length*43+k*34,s,23)).join("");
   write("site/"+p.shots[1],frame(p,color,"field notes",prose));
 });
}
