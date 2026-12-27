import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
let html=readFileSync('src/index.html','utf8').replace('/*__ENGINE__*/',()=>readFileSync('src/engine.js','utf8')).replace('/*__APP__*/',()=>readFileSync('src/app.js','utf8'));
let worker=readFileSync('src/worker-template.js','utf8').replace('/*__HTML__*/',()=>JSON.stringify(html));
mkdirSync('dist/server',{recursive:true});writeFileSync('dist/server/index.js',worker);writeFileSync('dist/server/package.json','{"type":"module"}\n');
