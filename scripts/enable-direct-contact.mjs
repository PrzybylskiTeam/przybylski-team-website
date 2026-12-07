// Run after creating and verifying the recipient in Formspree:
// node scripts/enable-direct-contact.mjs https://formspree.io/f/FORM_ID
import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..');
const endpoint=process.argv[2];
if(!/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(endpoint||''))throw Error('A verified Formspree form endpoint is required. No files changed.');
const appPath=path.join(root,'assets/js/app.js');
let app=fs.readFileSync(appPath,'utf8');
const start=app.indexOf("const form=document.querySelector('#contact-form');");
if(start<0)throw Error('Contact handler not found. No files changed.');
const handler=`const form=document.querySelector('#contact-form');
if(form){
 const interest=params.get('interest');if(['buying','selling','value','question'].includes(interest))form.elements.interest.value=interest;
 const property=params.get('property');if(property)form.elements.message.value=\`I'd like to learn more about \${property.slice(0,250)}.\`;
 let sending=false;
 form.addEventListener('submit',async event=>{
  event.preventDefault();if(sending||!form.reportValidity())return;
  const button=form.querySelector('[type="submit"]'),result=document.querySelector('#contact-result');
  sending=true;button.disabled=true;button.textContent='Sending…';form.setAttribute('aria-busy','true');result.hidden=false;result.textContent='Sending your message…';
  const body=new FormData(form);body.set('interest',form.elements.interest.selectedOptions[0].text);body.set('source','Przybylski Team website');body.set('page',location.origin+location.pathname);body.set('subject','New website inquiry');
  try{
   const response=await fetch(${JSON.stringify(endpoint)},{method:'POST',body,headers:{Accept:'application/json'},signal:AbortSignal.timeout(20000)});
   const data=await response.json().catch(()=>({}));
   if(!response.ok||data.ok!==true)throw Error('Submission not confirmed');
   result.textContent='Thank you! Your message has been submitted to Alexis and Nate.';form.reset();
  }catch{
   result.textContent='We couldn’t confirm your message was sent. Your information is still here. Please call 814.482.3344 or email PrzybylskiTeam@TryAgresti.com. If you retry, your message may be submitted twice.';
  }finally{sending=false;button.disabled=false;button.textContent='Send message';form.removeAttribute('aria-busy');}
 });
}
`;
app=app.slice(0,start)+handler;
let html=fs.readFileSync(path.join(root,'contact.html'),'utf8');
html=html.replace('Prepare a message, then open it in your email app to send. This website does not submit messages.','Send your message directly to Alexis and Nate.');
html=html.replace('Prepare my email ','Send message');
html=html.replace('Your message stays on this page until you choose to open your email app.','By sending, you agree that Alexis and Nate may reply about your inquiry. Please avoid including sensitive financial information.');
html=html.replace('id="draft-result"','id="contact-result"');
html=html.replace('src="assets/js/app.js"','src="assets/js/app.js?v=direct-contact-1"');
html=html.replace('<form id="contact-form"','<form action="'+endpoint+'" method="POST" id="contact-form"');
html=html.replace('<button class="button" type="submit">','<input type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true" style="display:none"><button class="button" type="submit">');
fs.writeFileSync(appPath,app);fs.writeFileSync(path.join(root,'contact.html'),html);
console.log('Prepared direct Formspree submission. Run syntax/content checks and verify a labeled test in the destination inbox before reporting delivery as working.');

