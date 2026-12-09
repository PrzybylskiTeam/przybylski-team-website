// Optional Google Analytics. Never load Google tags before the visitor opts in.
(() => {
  const measurementId = 'G-RVMK3PX8KL';
  const preferenceKey = 'pt-analytics-consent-v1';
  let enabled = false;
  let started = false;
  function preference() { try { return localStorage.getItem(preferenceKey); } catch { return null; } }
  function remember(value) { try { localStorage.setItem(preferenceKey, value); } catch {} }
  function pageLocation() {
    const url = new URL(location.pathname, location.origin);
    const query = new URLSearchParams(location.search);
    // Keep public listing IDs and campaign labels; omit all form-prefill data.
    for (const key of ['id','utm_source','utm_medium','utm_campaign','utm_content','utm_term']) {
      const value = query.get(key);
      if (value && /^[a-z0-9_-]{1,100}$/i.test(value)) url.searchParams.set(key, value);
    }
    return url.href;
  }
  function referrer() {
    try { const url = new URL(document.referrer); return url.origin + '/'; } catch { return ''; }
  }
  function track(name, parameters = {}) {
    if (enabled) window.gtag('event', name, {send_to:measurementId, ...parameters});
  }
  let listingTracked = false;
  function trackListing() {
    const detail = document.querySelector('#property-detail');
    const id = new URLSearchParams(location.search).get('id');
    if (!enabled || listingTracked || !detail?.querySelector('.detail-layout') || !/^[a-z0-9-]{1,100}$/.test(id || '')) return;
    listingTracked = true;
    track('view_listing', {listing_id:id});
  }
  function start() {
    if (started) return;
    started = true;
    enabled = true;
    window['ga-disable-' + measurementId] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ window.dataLayer.push(arguments); };
    window.gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    window.gtag('js', new Date());
    window.gtag('config', measurementId, {
      send_page_view:false, page_location:pageLocation(), page_referrer:referrer(),
      allow_google_signals:false, allow_ad_personalization_signals:false
    });
    track('page_view', {page_title:document.title,page_location:pageLocation(),page_referrer:referrer()});
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
    document.head.append(script);
    trackListing();
  }
  const notice = document.createElement('section');
  notice.className = 'analytics-notice';
  notice.setAttribute('aria-label','Optional website analytics');
  notice.innerHTML = '<div><strong>Help us improve your visit.</strong><p>With your permission, Google Analytics helps us understand which pages are useful. Optional analytics cookies are off until you allow them. <a href="privacy.html">Privacy details</a></p></div><div class="analytics-choices"><button type="button" data-analytics-allow>Allow analytics</button><button type="button" data-analytics-decline>No thanks</button></div>';
  function choose(value) {
    remember(value);
    notice.hidden = true;
    if (value === 'granted') {
      if (started && !enabled) location.reload(); else start();
    } else {
      enabled = false;
      window['ga-disable-' + measurementId] = true;
      if (started) window.gtag('consent','update',{analytics_storage:'denied'});
      // Remove this site's Analytics cookies when permission is withdrawn.
      for (const cookie of document.cookie.split(';')) {
        const name = cookie.split('=')[0].trim();
        if (!/^_ga(?:_|$)/.test(name)) continue;
        for (const domain of ['',location.hostname,'.'+location.hostname]) {
          document.cookie = name+'=; Max-Age=0; Path=/; SameSite=Lax'+(domain?'; Domain='+domain:'');
        }
      }
    }
  }
  notice.querySelector('[data-analytics-allow]').addEventListener('click',()=>choose('granted'));
  notice.querySelector('[data-analytics-decline]').addEventListener('click',()=>choose('denied'));
  document.body.append(notice);
  const saved = preference();
  notice.hidden = saved === 'granted' || saved === 'denied';
  if (saved === 'granted') start();
  const settings = document.createElement('button');
  settings.type = 'button';
  settings.className = 'analytics-settings';
  settings.textContent = 'Analytics preferences';
  settings.addEventListener('click',()=>{notice.hidden=false;notice.querySelector('button').focus();});
  document.querySelector('.footer-bottom')?.append(settings);
  document.addEventListener('website-inquiry-sent',()=>track('generate_lead',{form_name:'website_contact'}));
  document.addEventListener('click',event=>{
    const link = event.target.closest('a[href]');
    if (!link) return;
    const href = link.getAttribute('href');
    const method = /^(tel|sms|mailto):/i.exec(href)?.[1]?.toLowerCase();
    if (method) track('contact_click',{contact_method:method==='mailto'?'email':method});
  });
  const detail = document.querySelector('#property-detail');
  if (detail) new MutationObserver(trackListing).observe(detail,{childList:true});
})();
