import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..');
const read=name=>JSON.parse(fs.readFileSync(path.join(root,name),'utf8'));
const write=(name,value)=>fs.writeFileSync(path.join(root,name),JSON.stringify(value,null,2)+'\n');
const data=read('data/properties.json');
const additions=[
 {id:'303-e-lakeview-blvd',address:'303 E Lakeview Blvd',city:'Erie, PA 16504',price:'$199,900',beds:'4',baths:'2',sqft:'1,400',status:'active',representedSide:'Seller',mls:'194458',description:'Hardwood floors throughout, four bedrooms and two full baths, plus an additional parcel. Two additional unfinished, unheated rooms offer potential for future bedrooms, with additional unfinished bathroom space. Extra spaces are not included in the finished bedroom and bathroom counts.',sourceUrl:'https://www.homes.com/property/303-e-lakeview-blvd-erie-pa/8emj1j989cll5/'},
 {id:'1109-nagle-rd',address:'1109 Nagle Rd',city:'Erie, PA 16511',soldPrice:'$294,900',beds:'3',baths:'2',sqft:'1,470',status:'sold',representedSide:'Buyer',saleOrder:-1,sourceUrl:'https://www.zillow.com/profile/AlexisNatePrzybylski'},
 {id:'3855-route-215-9',address:'3855 Route 215 Hwy #9',city:'East Springfield, PA 16411',soldPrice:'$55,000',beds:'3',baths:'1',sqft:'938',status:'sold',representedSide:'Buyer',saleOrder:-2,propertyType:'Manufactured home',sourceUrl:'https://www.zillow.com/profile/AlexisNatePrzybylski'}
];
for(const a of additions)if(!data.properties.some(p=>p.id===a.id))data.properties.push({propertyType:'Home',propertyCategory:'residential',published:true,marketingApproved:true,photoPermission:true,verifiedAt:'2026-12-05',sortDate:'2026-12-05',externalLink:'https://przybylskiteam.tryagresti.com/',attribution:a.status==='sold'?'Represented the buyer · Closed sale':'Agresti Real Estate · GEMLS',permissionBasis:'Standing authorization from Nathan for team listings and sold homes.',...a});
for(const photo of read('data/photo-sources.json').photos){
 const p=data.properties.find(p=>p.id===photo.id);
 if(!p||photo.error)continue;
 p.image=photo.path;p.photoPermission=true;p.photoSourceUrl=photo.url;p.photoVerifiedAt='2026-12-05';
}
write('data/properties.json',data);
const site=read('data/site.json');
site.production={closedTransactions:33,closedTransactions2026:30,closedTransactions2025:3,verifiedAt:'2026-12-05',source:'Brokermint',countingBasis:'Unique closed transaction IDs for Nate and Alexis; shared transactions counted once.',automaticSync:false};
write('data/site.json',site);
let app=fs.readFileSync(path.join(root,'assets/js/app.js'),'utf8');
app=app.replace("${p.status!=='sold'?'<div class=\"property-photo-placeholder\">Explore homes on our Agresti site.</div>':''}","${p.photoPermission===true&&safeURL(p.image,true)?`<a class=\"property-photo-link\" href=\"property.html?id=${encodeURIComponent(p.id)}\" tabindex=\"-1\" aria-hidden=\"true\"><img class=\"property-photo\" src=\"${e(safeURL(p.image,true))}\" alt=\"\" loading=\"lazy\" decoding=\"async\" width=\"960\" height=\"640\"></a>`:''}");
// Collection size and lifetime production are deliberately separate metrics.
app=app.replace("document.querySelector('[data-sold-total]')","document.querySelector('[data-featured-sold-total]')");
app=app.replace("document.querySelectorAll('[data-sold-total]')","document.querySelectorAll('[data-featured-sold-total]')");
app=app.replace("json('data/site.json').then(site=>{","json('data/site.json').then(site=>{if(Number.isInteger(site.production?.closedTransactions)&&site.production.closedTransactions>=0)document.querySelectorAll('[data-closed-total]').forEach(el=>el.textContent=String(site.production.closedTransactions));");
app=app.replace('<h2>Explore the details.</h2><p>Browse homes and listing photos on our Agresti site, or get in touch with us to talk through your questions.</p>','<h2>Explore the details.</h2><p>Get in touch with us to talk through your questions about this property.</p>');
fs.writeFileSync(path.join(root,'assets/js/app.js'),app);
const indexPath=path.join(root,'index.html');
let index=fs.readFileSync(indexPath,'utf8').replace('data-sold-total>21','data-closed-total>33').replace('Featured closings</p>','Successful closings</p>').replace('Completed transactions · checked Nov 15, 2026','Running total · Brokermint · Dec 5, 2026');
fs.writeFileSync(indexPath,index);
const soldPath=path.join(root,'sold.html');
fs.writeFileSync(soldPath,fs.readFileSync(soldPath,'utf8').replace('data-sold-total>21','data-featured-sold-total>23'));
fs.appendFileSync(path.join(root,'assets/css/styles.css'),'\n/* Matched listing and sold-home photography */\n.property-photo-link{display:block;overflow:hidden;background:var(--navy)}.property-photo{display:block;width:100%;height:auto;aspect-ratio:3/2;object-fit:cover;transition:transform .25s}.property-photo-link:hover .property-photo{transform:scale(1.03)}@media(prefers-reduced-motion:reduce){.property-photo{transition:none}}\n');
console.log('Added local property photography and independent Brokermint running total.');
