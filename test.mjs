import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import worker from './dist/server/index.js';
const context=vm.createContext({});
vm.runInContext(readFileSync('src/engine.js','utf8')+';this.results=evaluate();this.imported=extract("When is the concrete inspection?", [{id:"test",name:"Test",pages:[{page:1,heading:"Inspection",text:"The concrete inspection occurs on Tuesday."}]}]);',context);
assert(context.results.every(x=>x.pass));assert(context.imported.answer.includes('Tuesday'));assert.equal((await worker.fetch(new Request('https://preview.local/'),{})).status,200);assert.equal((await worker.fetch(new Request('https://preview.local/api/status'),{})).status,200);assert.equal((await worker.fetch(new Request('https://preview.local/api/ask',{method:'POST'}),{})).status,503);
console.log('PASS: six synthetic retrieval cases, imported text, app route, status route, missing-key behavior.');
