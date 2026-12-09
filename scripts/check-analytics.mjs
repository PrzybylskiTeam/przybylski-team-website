import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const code=fs.readFileSync(new URL('../assets/js/analytics.js',import.meta.url),'utf8');
function fixture(saved=null){
 const nodes=[],scripts=[],events={},storage=new Map(saved?[['pt-analytics-consent-v1',saved]]:[]);
 function node(){return {hidden:false,handlers:{},setAttribute(){},addEventListener(type,fn){this.handlers[type]=fn;},focus(){},querySelector(selector){return this.children?.[selector]??null;}};}
 const document={title:'Contact | Przybylski Team',referrer:'https://www.facebook.com/?email=private@example.com',cookie:'',head:{append:n=>scripts.push(n)},body:{append:n=>nodes.push(n)},querySelector:s=>s==='.footer-bottom'?{append:n=>nodes.push(n)}:null,addEventListener:(type,fn)=>events[type]=fn,createElement(){const n=node();n.children={'[data-analytics-allow]':node(),'[data-analytics-decline]':node()};n.children.button=n.children['[data-analytics-allow]'];return n;}};
 const window={};vm.runInNewContext(code,{window,document,URL,URLSearchParams,Date,localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)},location:{origin:'https://przybylskiteam.com',hostname:'przybylskiteam.com',pathname:'/contact.html',search:'?property=Private%20Address&email=private@example.com&utm_source=facebook',reload(){}},MutationObserver:class{observe(){}}});
 return {window,nodes,scripts,events,storage,allow:()=>nodes[0].children['[data-analytics-allow]'].handlers.click(),decline:()=>nodes[0].children['[data-analytics-decline]'].handlers.click()};
}
const f=fixture();assert.equal(f.scripts.length,0);assert.equal(f.window.dataLayer,undefined);
f.events['website-inquiry-sent']();assert.equal(f.window.dataLayer,undefined);
f.allow();assert.equal(f.scripts.length,1);assert(f.scripts[0].src.includes('G-RVMK3PX8KL'));
let entries=f.window.dataLayer.map(args=>Array.from(args));
const config=entries.find(e=>e[0]==='config')[2];assert.equal(config.allow_google_signals,false);assert.equal(config.allow_ad_personalization_signals,false);assert.equal(config.page_location,'https://przybylskiteam.com/contact.html?utm_source=facebook');assert.equal(config.page_referrer,'https://www.facebook.com/');
f.events['website-inquiry-sent']();entries=f.window.dataLayer.map(args=>Array.from(args));assert.equal(entries.filter(e=>e[1]==='generate_lead').length,1);assert(!JSON.stringify(entries).includes('private@example.com'));
f.decline();const before=f.window.dataLayer.length;f.events['website-inquiry-sent']();assert.equal(f.window.dataLayer.length,before);assert.equal(f.window['ga-disable-G-RVMK3PX8KL'],true);
assert.equal(fixture('denied').scripts.length,0);assert.equal(fixture('granted').scripts.length,1);
console.log('PASS consent gating, private query removal, confirmed-lead event, opt-out and saved choices.');
