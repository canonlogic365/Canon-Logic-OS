// node build.js -> index.html (single file, no dependencies, works offline)
const fs = require('fs'), p = f => require('path').join(__dirname, f);
let html = fs.readFileSync(p('src/template.html'), 'utf8');
const rd = f => fs.readFileSync(p('src/' + f), 'utf8');
html = html.replace('/*__BLUEPRINT__*/', () => rd('blueprint.js') + '\n' + rd('lessons.js') + '\n' + rd('reg_lessons.js') + '\n' + rd('tcp_lessons.js') + '\n' + rd('aud_lessons.js')).replace('/*__SIMS__*/', () => ['sims.js', 'sims2.js', 'sims3.js', 'sims4.js', 'reg_sims.js', 'tcp_sims.js', 'aud_sims.js'].map(rd).join('\n')).replace('/*__MCQ__*/', () => ['mcq.js', 'mcq2.js', 'mcq3.js', 'mcq4.js', 'mcq5.js', 'reg_mcq.js', 'tcp_mcq.js', 'aud_mcq.js'].map(rd).join('\n')).replace('/*__TUTOR__*/', () => rd('tutor.js'));
fs.writeFileSync(p('index.html'), html);
console.log('index.html', (html.length / 1024).toFixed(1) + ' KB');
