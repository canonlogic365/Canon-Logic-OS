// node build.js -> index.html (single file, no dependencies, works offline)
const fs = require('fs'), p = f => require('path').join(__dirname, f);
let html = fs.readFileSync(p('src/template.html'), 'utf8');
html = html.replace('/*__SIMS__*/', () => fs.readFileSync(p('src/sims.js'), 'utf8')).replace('/*__MCQ__*/', () => fs.readFileSync(p('src/mcq.js'), 'utf8'));
fs.writeFileSync(p('index.html'), html);
console.log('index.html', (html.length / 1024).toFixed(1) + ' KB');
