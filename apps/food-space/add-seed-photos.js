// node add-seed-photos.js <recipeId> <heroId> <ingId> <step1Id> <step2Id> ...  -> updates seed-photos.json (V1 steps)
const fs=require('fs'),path=require('path');const window={};eval(fs.readFileSync(path.join(__dirname,'seeds.js'),'utf8'));
function hashSeed(s){let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))%2147483646;return h+1}
const stepKey=s=>String(hashSeed(String(s).trim().toLowerCase().replace(/\s+/g,' ')));
const [id,hero,ing,...ids]=process.argv.slice(2);const r=window.FS_SEEDS.find(x=>x.id===id);if(!r)throw 'no recipe '+id;
const st=r.versions.find(v=>v.v===1).steps.split('\n').map(s=>s.trim()).filter(Boolean);if(st.length!==ids.length)console.warn('step count',st.length,'ids',ids.length);
const f=path.join(__dirname,'seed-photos.json');const all=fs.existsSync(f)?JSON.parse(fs.readFileSync(f)):{};
all[id]={hero,ing,steps:Object.fromEntries(st.slice(0,ids.length).map((s,i)=>[stepKey(s),ids[i]]))};
fs.writeFileSync(f,JSON.stringify(all,null,1));console.log(id,Object.keys(all[id].steps).length,'steps');
