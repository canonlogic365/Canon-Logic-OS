// node build.js -> index.html (single file, no dependencies, works offline)
const fs = require('fs'), p = f => require('path').join(__dirname, f);
let html = fs.readFileSync(p('src/template.html'), 'utf8');
const rd = f => fs.readFileSync(p('src/' + f), 'utf8');
html = html.replace('/*__SIMS__*/', () => rd('sims.js') + '\n' + rd('sims2.js')).replace('/*__MCQ__*/', () => rd('mcq.js') + '\n' + rd('mcq2.js')).replace('/*__TUTOR__*/', () => rd('tutor.js'));
fs.writeFileSync(p('index.html'), html);
console.log('index.html', (html.length / 1024).toFixed(1) + ' KB');
