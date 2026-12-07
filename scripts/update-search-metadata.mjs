import fs from 'node:fs';import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..');
const title='Przybylski Team | Erie, PA Real Estate';
const description='Find your next place to call home with Alexis and Nate Przybylski at Agresti Real Estate. Explore our Erie-area listings, sold homes and client reviews.';
for(const name of fs.readdirSync(root).filter(n=>n.endsWith('.html'))){let s=fs.readFileSync(path.join(root,name),'utf8');
 if(!s.includes('rel="icon"'))s=s.replace('</head>','<link rel="icon" type="image/png" sizes="192x192" href="/assets/images/favicon.png"><link rel="shortcut icon" href="/favicon.ico"></head>');
 if(name==='index.html'){
  s=s.replace(/<title>[^<]*<\/title>/,`<title>${title}</title>`).replace(/<meta name="description" content="[^"]*">/,`<meta name="description" content="${description}">`);
  const website={"@context":"https://schema.org","@type":"WebSite",name:'Przybylski Team',alternateName:'Alexis & Nate Przybylski',url:'https://przybylskiteam.com/'};
  s=s.replace('</head>',`<meta property="og:site_name" content="Przybylski Team"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:url" content="https://przybylskiteam.com/"><meta property="og:type" content="website"><script type="application/ld+json">${JSON.stringify(website)}</script></head>`);
 }
 fs.writeFileSync(path.join(root,name),s);
}
console.log('Updated homepage search metadata, site name and icons on seven pages.');
