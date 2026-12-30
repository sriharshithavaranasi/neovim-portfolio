// Bundle this template's named imports and baked data so both pages work on file://.
// The deployed site continues to use ES modules. No network or npm dependencies.
import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {Script} from "node:vm";
const base=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const root=path.join(base,"dist");
const read=name=>fs.readFileSync(path.join(root,name),"utf8");
const test=process.argv.includes("--preview");
const font=fs.readFileSync(path.join(root,"assets/fonts/IBMPlexMono-Regular.ttf")).toString("base64");
const introPath=test?"../Open-Portfolio.html":"../../Open-Portfolio.html";
const localCss='<style>@font-face{font-family:"Plex Mono";src:url("data:font/ttf;base64,'+font+'") format("truetype");font-weight:400}</style>';

function classicModule(filename,main=false) {
  let js=read(filename);
  const exports=[...js.matchAll(/^export (?:async )?(?:function|const) (\w+)/gm)].map(m=>m[1]).join(",");
  js=js.replace(/^import \{[^}]+\} from "[^"]+";\n?/gm,"").replace(/^export /gm,"");
  js=js.replace('location.href = "../index.html"','location.href = "'+introPath+'"');
  if(main) return "(async()=>{\n"+js+"\n})();";
  if(!exports) throw Error(filename+" has no exports");
  return "const {"+exports+"}=(()=>{\n"+js+"\nreturn {"+exports+"};})();";
}
function bundle(modules,main,files) {
  const assets=Object.fromEntries(files.map(file=>[path.basename(file),read(file).replaceAll("site/index.html#","site/Editor.html#")]));
  const code='(()=>{\n"use strict";\nconst assets='+JSON.stringify(assets)+';\n'+
    'const fetch=async (url,...args)=>{const file=String(url).split("?")[0].split("/").pop();'+
    'return Object.hasOwn(assets,file)?new Response(assets[file]):window.fetch(url,...args)};\n'+
    modules.map(file=>classicModule(file)).join("\n")+"\n"+classicModule(main,true)+"\n})();";
  new Script(code);
  return '<script>'+code.replace(/<\/script/gi,"<\\/script")+'</script>';
}
const wall=bundle(["intros/shared/common.js"],"glimpse.js",["wall.json","wall.txt"]);
const app=bundle(["lightbox","xray","family","blueprint","worm","watch","archive","bar","tip","wheel","terminal"].map(s=>"site/"+s+".js"),"site/editor.js",["themes.json","github-snapshot.json","site/content.json","site/stack.json","site/months.json"]);
const intro=read("index.html")
  .replace("<head>",test?"<head>":'<head>\n<base href="dist/">')
  .replace("</head>",()=>localCss+"</head>")
  .replace('href="./"',test?'href="Open-Portfolio.html"':'href="../Open-Portfolio.html"')
  .replace('href="site/index.html"','href="site/Editor.html"')
  .replace('<script type="module" src="glimpse.js"></script>',()=>wall);
const editor=read("site/index.html")
  .replace("</head>",()=>localCss+"</head>")
  .replace('href="../index.html"','href="'+introPath+'"')
  .replace('<script type="module" src="editor.js"></script>',()=>app);
fs.writeFileSync(path.join(test?root:base,"Open-Portfolio.html"),intro);
fs.writeFileSync(path.join(root,"site/Editor.html"),editor);
console.log("Offline launcher and editor ready.");
