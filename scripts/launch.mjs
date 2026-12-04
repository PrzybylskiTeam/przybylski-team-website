import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..');
for(const name of fs.readdirSync(root).filter(n=>n.endsWith('.html'))){
 const file=path.join(root,name);
 let s=fs.readFileSync(file,'utf8');
 s=s.replace('<meta name="robots" content="noindex,nofollow">','');
 s=s.replace(/<p class="preview-note">[\s\S]*?<\/p>/g,'');
 s=s.replace(/<span[^>]*aria-hidden="true"[^>]*>[↗→]<\/span>/g,'').replace(/ [↗→]/g,'');
 s=s.replace('</head>',`<link rel="canonical" href="https://przybylskiteam.com/${name==='index.html'?'':name}"></head>`);
 s=s.replace('21</span> successful closings.','21</span> featured closings.').replace('Successful closings</p>','Featured closings</p>');
 s=s.replace('Explore our active listings and properties under contract. For more homes and listing photos, visit our Agresti search site.','Explore our listings and properties under contract, or browse more homes on our Agresti search site.');
 if(name==='properties.html')s=s.replace('<section class="wrap listing-section">','<section class="wrap listing-section"><p><a class="button" href="https://przybylskiteam.tryagresti.com/" target="_blank" rel="noopener noreferrer">Search homes on our Agresti site</a></p>');
 fs.writeFileSync(file,s);
}
const dataFile=path.join(root,'data/properties.json');
const data=JSON.parse(fs.readFileSync(dataFile,'utf8'));
for(const p of data.properties){
 if(p.id==='2423-cranberry-st'){p.published=false;p.sourceNote+=' Withheld at launch: current availability could not be verified.';}
 if(p.id==='210-andrews-park-blvd'){p.status='pending';p.verifiedAt='2026-12-04';p.sourceNote='Public listing page reviewed December 4, 2026: pending at $194,900. Public-source check, not a direct MLS connection.';}
 if(p.id==='6946-w-lake-rd'){p.verifiedAt='2026-12-04';p.sourceNote='Public listing page reviewed December 4, 2026: $88,999, 6.63-acre unimproved land. Public-source check, not a direct MLS connection.';}
}
fs.writeFileSync(dataFile,JSON.stringify(data,null,2)+'\n');
const appFile=path.join(root,'assets/js/app.js');
let app=fs.readFileSync(appFile,'utf8').replaceAll(' ↗','').replaceAll(' →','');
// Keep each property on its own detail page; the general search site is a separate action.
app=app.replace("p.status==='sold'?`property.html?id=${encodeURIComponent(p.id)}`:external || `property.html?id=${encodeURIComponent(p.id)}`","`property.html?id=${encodeURIComponent(p.id)}`");
fs.writeFileSync(appFile,app);
fs.writeFileSync(path.join(root,'robots.txt'),'User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /docs/\nDisallow: /scripts/\nSitemap: https://przybylskiteam.com/sitemap.xml\n');
const pages=['','properties.html','sold.html','reviews.html','contact.html'];
fs.writeFileSync(path.join(root,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+pages.map(p=>`<url><loc>https://przybylskiteam.com/${p}</loc></url>`).join('')+'</urlset>\n');
fs.writeFileSync(path.join(root,'docs/LAUNCH-2026-12-04.md'),'# December 4 launch\n\nNathan requested getting the existing website live with team listings and sold homes. This supersedes the earlier draft-only publishing restriction. The approved scope keeps the existing design, restores the homepage, publishes the sold collection, removes preview labels, and adds canonical metadata, robots and a sitemap. Own-listing posting permission remains in effect.\n\nMLS/IDX access will be requested from Douglas at GEBOR separately. No request was sent and no MLS feed is connected. The current collection is manually maintained. Public listing pages were checked December 4: West Lake remains $88,999 for 6.63 acres; Andrews Park is pending at $194,900. Cranberry is withheld because its current status could not be verified. Sold records retain their historical verification dates. No closing dates were inferred.\n\nThe contact page opens an email draft and does not claim server delivery. DNS and CNAME are preserved. Brokerage name, office phone and Equal Housing Opportunity remain visible. Listing photos are not yet imported.\n');
console.log('Prepared six pages, property status corrections, sitemap, robots and launch record.');
