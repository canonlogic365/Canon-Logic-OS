// Builds Food Space: node build.js [out.html]. Embeds seeds.js into index.template.html.
const fs=require('fs');const path=require('path');const out=process.argv[2]||path.join(__dirname,'index.html');
const window={};eval(fs.readFileSync(path.join(__dirname,'seeds.js'),'utf8'));
const seeds=window.FS_SEEDS.map(r=>{const x={...r};delete x.emoji;return x});
const json=JSON.stringify(seeds).replace(/</g,'\\u003c');
const pf=path.join(__dirname,'seed-photos.json');const pics=fs.existsSync(pf)?fs.readFileSync(pf,'utf8').trim().replace(/</g,'\\u003c'):'{}';
fs.writeFileSync(out,fs.readFileSync(path.join(__dirname,'index.template.html'),'utf8').replace('__SEEDS__',()=>json).replace('__SEEDPICS__',()=>pics));
console.log(seeds.length,'seeds',fs.statSync(out).size,'bytes');
