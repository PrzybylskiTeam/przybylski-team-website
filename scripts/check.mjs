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
assert.equal(visible.filter(p=>p.status==='sold').length,24);
assert.equal(visible.find(p=>p.id==='2423-cranberry-st').soldPrice,'$112,500');
assert.equal(visible.find(p=>p.id==='210-andrews-park-blvd').status,'pending');
assert.equal(test.facts(visible.find(p=>p.id==='6946-w-lake-rd')).join(''),'6.63 acres');
assert.equal(test.safeURL('javascript:alert(1)'), '');
assert.equal(test.safeURL('assets/../secret',true),'');
assert.equal(test.escapeHTML('<script>'),'&lt;script&gt;');
assert(app.includes('href="${e(`property.html?id=${encodeURIComponent(p.id)}`)}"'));
assert.equal(fs.readFileSync(path.join(root,'CNAME'),'utf8').trim(),'przybylskiteam.com');
for(const p of visible){assert(p.photoPermission&&p.image,`${p.id}: missing authorized photo`);const bytes=fs.readFileSync(path.join(root,p.image));assert(bytes.length>2000,`${p.id}: empty photo`);assert((bytes[0]===255&&bytes[1]===216)||bytes.toString('ascii',0,4)==='RIFF',`${p.id}: invalid image`);}
const site=JSON.parse(fs.readFileSync(path.join(root,'data/site.json'),'utf8'));
assert.equal(site.production.closedTransactions,34);
assert.equal(site.production.source,'Brokermint');
const index=fs.readFileSync(path.join(root,'index.html'),'utf8');
assert(index.includes('data-closed-total>34'));
assert(!index.includes('data-sold-total'));
assert(app.includes("document.querySelectorAll('[data-closed-total]')"));
assert(app.includes('class="property-photo"'));
assert(!app.includes('property-photo-placeholder'));
console.log(`PASS: ${files.length} pages, local links/assets, ${visible.length} matched image files, 24 featured sold records, independent 34-transaction Brokermint total, status checks and safe rendering.`);
