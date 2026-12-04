import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const root=path.resolve(import.meta.dirname,'..');
const files=fs.readdirSync(root).filter(f=>f.endsWith('.html'));
for(const name of files){
 const s=fs.readFileSync(path.join(root,name),'utf8');
 assert(s.includes('<title>'),`${name}: title`);
 assert(!s.includes('noindex,nofollow')&&!s.includes('preview-note'),`${name}: preview markers`);
 assert(s.includes('rel="canonical"'),`${name}: canonical`);
 for(const [,url] of s.matchAll(/(?:href|src)="([^"]+)"/g)){
  if(/^(?:https?:|mailto:|tel:|sms:|#)/.test(url))continue;
  assert(fs.existsSync(path.join(root,url.split(/[?#]/)[0])),`${name}: missing ${url}`);
 }
}
const props=JSON.parse(fs.readFileSync(path.join(root,'data/properties.json'),'utf8')).properties;
assert.equal(new Set(props.map(p=>p.id)).size,props.length);
const app=fs.readFileSync(path.join(root,'assets/js/app.js'),'utf8');
const context=vm.createContext({URL});
vm.runInContext(app.split('const params =')[0]+app.slice(app.indexOf('function facts('),app.indexOf('function status('))+';globalThis.test={visibleProperties,facts,safeURL,escapeHTML};',context);
const {test}=context;
const visible=test.visibleProperties(props);
assert.equal(visible.filter(p=>p.status==='sold').length,21);
assert(!visible.some(p=>p.id==='2423-cranberry-st'));
assert.equal(visible.find(p=>p.id==='210-andrews-park-blvd').status,'pending');
assert.equal(test.facts(visible.find(p=>p.id==='6946-w-lake-rd')).join(''),'6.63 acres');
assert.equal(test.safeURL('javascript:alert(1)'), '');
assert.equal(test.safeURL('assets/../secret',true),'');
assert.equal(test.escapeHTML('<script>'),'&lt;script&gt;');
assert(app.includes('href="${e(`property.html?id=${encodeURIComponent(p.id)}`)}"'));
assert.equal(fs.readFileSync(path.join(root,'CNAME'),'utf8').trim(),'przybylskiteam.com');
console.log(`PASS: ${files.length} pages, local assets/links, canonical URLs, 21 sold records, pending correction, hidden unverified listing, land facts, safe rendering and preserved domain.`);
