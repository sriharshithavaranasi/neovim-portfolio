import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {execFileSync} from "node:child_process";
const base=fileURLToPath(new URL("..",import.meta.url));
const root=path.join(base,"dist");
const file=p=>path.resolve(root,p);
const read=p=>fs.readFileSync(file(p),"utf8");
const json=p=>JSON.parse(read(p));
const cfg=json("../portfolio.config.json"),content=json("site/content.json");
const palette=json("themes.json").themes,wall=json("wall.json");
const account=json("github-snapshot.json");
const stack=json("site/stack.json");
const asset=p=>assert(fs.existsSync(file(p)) && fs.statSync(file(p)).size>0,p+" missing");
const urlOk=(sub,u)=>{
  if(/^(https:|mailto:|data:|#)/.test(u)) return;
  assert(!u.startsWith("/"),u+" must be relative");
  asset(path.join(sub,u.split("#")[0].split("?")[0]));
};
assert.deepEqual(content.identity,cfg.identity);
assert.deepEqual(content.profile,cfg.about);
assert.deepEqual(content.links,cfg.links);
assert.deepEqual(content.work,cfg.work);
assert.deepEqual(content.beyond,cfg.beyond);
assert.equal(account.account,cfg.identity.github);
assert(account.research?.points || account.contributions?.days?.length);
assert.equal(palette.length,8);
for(const group of ["languages","ai","tools","hardware"]) assert(Array.isArray(stack[group]));
const ids=content.projects.map(p=>p.repo);
assert.deepEqual(ids,cfg.projects.map(p=>p.id));
assert.equal(new Set(ids).size,ids.length);
for(const item of content.projects){
  assert(item.desc && item.long && item.question && item.outcome);
  assert(item.images.length>=1 && item.stats.length>0);
  for(const img of item.images) {
    assert(img.alt);
    asset("site/"+img.file);
  }
}
for(const theme of palette){
  assert(wall.themes.some(t=>t.name===theme.slug));
  assert(content.palettes.some(t=>t.name.toLowerCase()===theme.slug));
  asset("site/"+theme.image);
  asset("site/"+content.themeThumbs[theme.slug]);
}
for(const link of content.links)urlOk("site",link.url);
for(const f of wall.files){
  assert(f.lines.length);
  if(f.url?.includes("index.html#"))assert(["about",...ids].includes(f.url.split("#").at(-1)));
}
if(account.research)assert(wall.files[0].lines.join(" ").includes(cfg.identity.name));
for(const html of ["index.html","site/index.html"]){
  const page=read(html);
  assert(page.includes(cfg.identity.name));
  const ids=[...page.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(ids.length,new Set(ids).size);
  for(const [,u] of page.matchAll(/\s(?:src|href)="([^"]+)"/g))urlOk(path.dirname(html),u);
}
for(const [,u] of read("intros/shared/frame.css").matchAll(/url\("([^"]+)"\)/g))urlOk("intros/shared",u);
let n=0;
function walk(dir){
  for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
    const p=path.join(dir,entry.name);
    if(entry.isDirectory()){walk(p);continue}
    if(/\.(js|css|json|html|txt)$/.test(p)) assert(!/alexrivera|Alex Rivera|night-shift\.png|data-id="pixel"/i.test(read(p)),p);
    if(!p.endsWith(".js"))continue;
    execFileSync(process.execPath,["--input-type=module","--check"],{input:read(p)});
    for(const [,u] of read(p).matchAll(/^import .* from "([^"]+)"/gm))urlOk(path.dirname(p),u);
    n++;
  }
}
walk(root);
assert(read("site/editor.js").includes('name === "colo"'));
assert(read("site/editor.js").includes('name === "theme"'));
assert(read("site/editor.js").includes("createWheel("));
assert(read("glimpse.js").includes("zoomInto()"));
assert(read("LICENSE.txt").includes("Pavan Joshi"));
assert(readFileHeader(cfg.identity.resume)==="%PDF-");
function readFileHeader(p){return fs.readFileSync(file(p)).subarray(0,5).toString()}
console.log("Verified",n,"modules,",ids.length,"projects,",content.projects.reduce((a,p)=>a+p.images.length,0),"project visuals,",palette.length,"themes, links, fonts, résumé and attribution.");
