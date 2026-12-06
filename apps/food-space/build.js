const fs=require('fs');const window={};eval(fs.readFileSync('__dirname+'/seeds.js'','utf8'));
const seeds=window.FS_SEEDS.map(r=>{const x={...r};delete x.emoji;return x});
const json=JSON.stringify(seeds).replace(/</g,'\\u003c');
fs.writeFileSync(process.argv[2]||'index.html',fs.readFileSync(__dirname+'/index.template.html','utf8').replace('__SEEDS__',()=>json));
console.log(seeds.length,'seeds', fs.statSync('index.html').size,'bytes');
