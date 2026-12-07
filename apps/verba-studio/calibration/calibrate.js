// Scores every sample with the old v4 scanner and the current one in ../index.html.
// Run: node calibrate.js   (A*/B*/C* files are AI-written, the rest human)
const fs=require('fs'),path=require('path');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const core=html.slice(html.indexOf('/* ---------- Scanner ('),html.indexOf('/* ---------- UI'));
const now=new Function(core+';return scan')();
const old=require('./scanner_v4_old.js').scan;
for(const d of fs.readdirSync(__dirname).filter(d=>d.startsWith('set')).sort()){console.log('\n'+d.padEnd(22)+'   old   new');
  for(const f of fs.readdirSync(path.join(__dirname,d)).sort()){const t=fs.readFileSync(path.join(__dirname,d,f),'utf8');
    console.log(f.replace('.txt','').padEnd(22)+String(old(t).ai).padStart(6)+String(now(t).ai).padStart(6))}}
