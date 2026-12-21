const clean = value => typeof value === 'string' && value.trim() && !/\[|\]|PASTE_|^Feature (one|two|three|four)$|^Client Name$/i.test(value);
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
function safeURL(value, local = false) {
 if (typeof value !== 'string' || !value.trim()) return '';
 if (local && /^(images|assets)\/[a-z0-9_./ -]+$/i.test(value) && !value.includes('..')) return value;
 try { const url = new URL(value); return url.protocol === 'https:' ? url.href : ''; } catch { return ''; }
}
const visibleProperties = items => items.filter(p => p.published === true && p.marketingApproved === true && clean(p.verifiedAt) && !p.id?.startsWith('sample-') && clean(p.address) && ['active','pending','sold'].includes(p.status));
const visibleReviews = items => items.filter(r => r.approved === true && ['short-attributed-excerpt','user-provided-screenshot','source-link'].includes(r.reuseBasis) && (clean(r.quote) || r.linkOnly===true) && clean(r.name) && clean(r.verifiedAt) && (safeURL(r.link) || r.permissionToPublish === true));
const newest = items => [...items].sort((a,b) => (Date.parse(b.soldDate || b.sortDate || b.date) || 0) - (Date.parse(a.soldDate || a.sortDate || a.date) || 0) || ((a.saleOrder||0)-(b.saleOrder||0)));
function mailDraft({name,email,interest,message}) {
 return 'mailto:PrzybylskiTeam@TryAgresti.com?subject='+encodeURIComponent('Website inquiry: '+interest)+'&body='+encodeURIComponent(`Name: ${name}\nEmail: ${email}\nInterest: ${interest}\n\n${message}`);
}

const e=escapeHTML;
function displayDate(value){if(!/^\d{4}-\d{2}-\d{2}$/.test(value||''))return '';return new Date(value+'T12:00:00Z').toLocaleDateString('en-US',{year:'numeric',month:'short',day:'numeric',timeZone:'UTC'});}

const params = new URLSearchParams(window.location.search);
const menu = document.querySelector('.menu-toggle');
menu?.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(open)); document.querySelector('#nav-links').classList.toggle('open',open); });
document.addEventListener('keydown', event => { if(event.key === 'Escape' && menu?.getAttribute('aria-expanded') === 'true'){menu.click();menu.focus();} });
async function json(path) { const response=await fetch(path,{cache:'no-cache'}); if(!response.ok)throw new Error('Content unavailable'); return response.json(); }
const empty = (title,text) => `<div class="empty"><span class="line-icon" aria-hidden="true">⌂</span><div><h3>${e(title)}</h3><p>${e(text)}</p><a class="text-link" href="contact.html">Talk with Alexis & Nate</a></div></div>`;
function facts(p){return [['beds','beds'],['baths','baths'],['sqft','sq ft'],['acres','acres'],['units','units']].filter(([key]) => clean(String(p[key]??'')) && Number(p[key])!==0 && !(p.propertyCategory==='vacant_land' && ['beds','baths','sqft'].includes(key))).map(([key,label])=>`${e(p[key])} ${Number(p[key])===1&&['beds','baths','units'].includes(key)?label.slice(0,-1):label}`);}
function status(p){if(!p.verifiedAt)return 'Property collection · Confirm availability';if(p.status !== 'sold' && Date.now()-Date.parse(p.verifiedAt+'T12:00:00Z')>7*86400000)return 'Confirm availability'; return {active:'For sale',pending:'Under contract',sold:'Sold'}[p.status];}
function recordNote(p){if(p.status==='sold')return `Closed transaction · Verified ${e(displayDate(p.verifiedAt))}.`;return p.verifiedAt ? `Checked ${e(displayDate(p.verifiedAt))}. Price and status may change; confirm current availability.` : 'Contact us to confirm the current price and availability.';}
function card(p){const external=safeURL(p.externalLink);return `<article class="property-card"><div class="property-card-top"><span>${e(p.propertyType)}</span><span class="listing-status">${e(status(p))}</span></div>${p.photoPermission===true&&safeURL(p.image,true)?`<a class="property-photo-link" href="property.html?id=${encodeURIComponent(p.id)}" tabindex="-1" aria-hidden="true"><img class="property-photo" src="${e(safeURL(p.image,true))}" alt="" loading="lazy" decoding="async" width="960" height="640"></a>`:''}<div class="property-content"><h3><a href="${e(`property.html?id=${encodeURIComponent(p.id)}`)}">${e(p.address)}</a></h3><p class="property-meta">${e(p.city)}</p>${p.status==='sold'&&p.representedSide?`<p class="representation">Represented the ${e(p.representedSide.toLowerCase())}</p>`:''}<p class="property-price">${e(p.soldPrice||p.price)}</p><p class="property-facts">${facts(p).join(' &nbsp; · &nbsp; ')}</p><p class="listing-source">${e(p.attribution)}${clean(p.mls)?`<br>MLS #${e(p.mls)}`:''}</p><p class="record-note">${recordNote(p)}</p><div class="listing-links">${external&&p.status!=='sold'?`<a class="text-link" href="${e(external)}" target="_blank" rel="noopener noreferrer">Browse homes on our Agresti site</a>`:''}<a class="text-link subdued" href="contact.html?property=${encodeURIComponent(p.address)}">Ask us about this property</a></div></div></article>`;}
const groups = [...document.querySelectorAll('[data-properties]')];
if(groups.length || document.querySelector('#property-detail') || document.querySelector('[data-featured-sold-total]')) {
 json('data/properties.json').then(data=>{
  const properties=newest(visibleProperties(data.properties||[]));
  document.querySelectorAll('[data-featured-sold-total]').forEach(el=>el.textContent=String(properties.filter(p=>p.status==='sold').length));
  const selected=['active','pending'].includes(params.get('status')) ? params.get('status') : 'current';
  document.querySelector(`[data-filter="${selected}"]`)?.setAttribute('aria-current','true');
  function render(){ const search=(document.querySelector('#property-search')?.value||'').trim().toLowerCase();for(const grid of groups){const desired=grid.dataset.properties==='dynamic'?selected:grid.dataset.properties;let rows=properties.filter(p=>(desired==='current'?['active','pending'].includes(p.status):p.status===desired) && `${p.address} ${p.city} ${p.propertyType}`.toLowerCase().includes(search)); if(grid.dataset.limit)rows=rows.slice(0,Number(grid.dataset.limit));grid.innerHTML=rows.length?rows.map(card).join(''):empty(search?'No matching properties':desired==='sold'?'Your next move starts with a conversation.':desired==='pending'?'Ask us about properties under contract.':'Let’s find what feels like home.',search?'Try another address or area, or tell us what you are looking for.':desired==='sold'?'Thinking about selling? Ask us about recent activity in your area and how we can help.':'Reach out for current availability and help with your property search.');}}
  render();document.querySelector('#property-search')?.addEventListener('input',render);
  const target=document.querySelector('#property-detail');if(!target)return;
  const p=properties.find(p=>p.id===params.get('id'));
  if(!p){target.innerHTML=empty('This property isn’t available here.','Browse our listings or contact us for current information.').replace('<h3>','<h1>').replace('</h3>','</h1>');return;}
  document.title=`${p.address} | Przybylski Team`;
  const image=p.photoPermission===true?safeURL(p.image,true):'',external=safeURL(p.externalLink);
  const gallery=p.photoPermission===true?[...new Set([p.image,...(p.gallery||[]).map(i=>typeof i==='string'?i:i.photo)].filter(i=>safeURL(i,true)))]:[];
  target.innerHTML=`<p class="eyebrow">${e(status(p))}</p><h1>${e(p.address)}</h1><p>${e(p.city)}${clean(p.propertyType)?' · '+e(p.propertyType):''}</p><div class="detail-layout"><div>${image?`<img class="detail-image" src="${e(image)}" alt="${e(p.address)}">`:''}${gallery.length>1?`<div class="gallery">${gallery.map(src=>`<a href="${e(src)}" target="_blank" rel="noopener"><img src="${e(src)}" alt="View photo of ${e(p.address)}" loading="lazy"></a>`).join('')}</div>`:''}<div class="facts">${facts(p).map(f=>`<span>${f}</span>`).join('')}</div><div class="detail-copy"><h2>Explore the details.</h2><p>Get in touch with us to talk through your questions about this property.</p><p class="listing-source">${e(p.attribution)}</p>${clean(p.description)?`<p>${e(p.description)}</p>`:''}${(p.features||[]).filter(clean).length?`<ul>${p.features.filter(clean).map(f=>`<li>${e(f)}</li>`).join('')}</ul>`:''}${clean(p.mls)?`<p>MLS #${e(p.mls)}</p>`:''}</div></div><aside class="detail-sidebar"><p class="eyebrow">${p.status==='sold'?'Recorded sale':'Let’s explore the possibilities'}</p>${clean(p.soldPrice||p.price)?`<h2>${e(p.soldPrice||p.price)}</h2>`:''}<p class="record-note">${recordNote(p)}</p><a class="button" href="contact.html?property=${encodeURIComponent(p.address)}">Ask about this property</a><p><a class="text-link" href="tel:8144823344">Call 814.482.3344</a></p>${external?`<p><a class="text-link" href="${e(external)}" target="_blank" rel="noopener noreferrer">Browse homes on our Agresti site</a></p>`:''}</aside></div>`;
 }).catch(()=>{for(const grid of groups)grid.innerHTML=empty('We couldn’t load the property collection.','Please try refreshing, or contact us directly for current information.');const detail=document.querySelector('#property-detail');if(detail)detail.innerHTML=empty('Property information is temporarily unavailable.','Please contact the team for help.');});
}
const reviewGroups=[...document.querySelectorAll('[data-reviews]')];
if(reviewGroups.length)json('data/reviews.json').then(data=>{const all=newest(visibleReviews(data.reviews||[]));for(const grid of reviewGroups){const rows=grid.dataset.limit?all.filter(r=>r.featured).slice(0,Number(grid.dataset.limit)):all;grid.innerHTML=rows.length?rows.map(r=>`<article class="review-card"><div class="review-source-bar"><span class="review-platform">${e(r.platform)}</span>${Number.isInteger(r.rating)?`<span class="stars" aria-label="${r.rating} out of 5 stars">${'★'.repeat(r.rating)}</span>`:''}</div>${r.linkOnly?'':`<blockquote>“${e(r.quote)}”</blockquote>`}<cite>${e(r.name)}</cite><p class="muted">${[r.excerpt?'Screenshot excerpt':'',displayDate(r.date)||r.dateLabel||''].filter(Boolean).join(' · ')}</p>${safeURL(r.link)?`<a class="text-link" href="${e(safeURL(r.link))}" target="_blank" rel="noopener noreferrer">Read ${r.linkOnly?'the full review':'on '+e(r.platform)}${r.linkOnly?' on '+e(r.platform):''}</a>`:''}</article>`).join(''):'<p>Read our client reviews on <a href="reviews.html">our reviews page</a>.</p>';}}).catch(()=>{reviewGroups.forEach(grid=>grid.innerHTML=empty('Client stories are temporarily unavailable.','Please try again later or get in touch with our team.'));});
json('data/site.json').then(site=>{if(Number.isInteger(site.production?.closedTransactions)&&site.production.closedTransactions>=0)document.querySelectorAll('[data-closed-total]').forEach(el=>el.textContent=String(site.production.closedTransactions));const links=(site.socialLinks||[]).filter(s=>s.verified===true&&safeURL(s.url));if(links.length)document.querySelectorAll('[data-social-links]').forEach(el=>{el.className='social-links';el.innerHTML=links.map(s=>`<a href="${e(safeURL(s.url))}" target="_blank" rel="noopener noreferrer">${e(s.label)}</a>`).join('');});}).catch(()=>{});
const form=document.querySelector('#contact-form');
if(form){
 const interest=params.get('interest');if(['buying','selling','value','question'].includes(interest))form.elements.interest.value=interest;
 const property=params.get('property');if(property)form.elements.message.value=`I'd like to learn more about ${property.slice(0,250)}.`;
 let sending=false;
 form.addEventListener('submit',async event=>{
  event.preventDefault();if(sending||!form.reportValidity())return;
  const button=form.querySelector('[type="submit"]'),result=document.querySelector('#contact-result');
  sending=true;button.disabled=true;button.textContent='Sending…';form.setAttribute('aria-busy','true');result.hidden=false;result.textContent='Sending your message…';
  const body=new FormData(form);body.set('interest',form.elements.interest.selectedOptions[0].text);body.set('source','Przybylski Team website');body.set('page',location.origin+location.pathname);body.set('subject','New website inquiry');
  try{
   const response=await fetch("https://formspree.io/f/mwlbplqj",{method:'POST',body,headers:{Accept:'application/json'},signal:AbortSignal.timeout(20000)});
   const data=await response.json().catch(()=>({}));
   if(!response.ok||data.ok!==true)throw Error('Submission not confirmed');
   result.textContent='Thank you! Your message has been submitted to Alexis and Nate.';form.reset();document.dispatchEvent(new Event('website-inquiry-sent'));
  }catch{
   result.textContent='We couldn’t confirm your message was sent. Your information is still here. Please call 814.482.3344 or email PrzybylskiTeam@TryAgresti.com. If you retry, your message may be submitted twice.';
  }finally{sending=false;button.disabled=false;button.textContent='Send message';form.removeAttribute('aria-busy');}
 });
}
