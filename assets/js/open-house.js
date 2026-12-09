// Team-confirmed open house. All times are Eastern; hide automatically at 1 p.m.
const event = {
  propertyId: '303-e-lakeview-blvd',
  start: '2026-12-12T11:00:00-05:00',
  end: '2026-12-12T13:00:00-05:00'
};
const end = Date.parse(event.end);
const detailPage = location.pathname.endsWith('/property.html');
const matchingDetail = new URLSearchParams(location.search).get('id') === event.propertyId;
if (Date.now() < end && (!detailPage || matchingDetail)) {
  const section = document.createElement('section');
  section.className = 'open-house-feature wrap';
  section.setAttribute('aria-labelledby', 'open-house-title');
  section.innerHTML = `<a class="open-house-photo" href="property.html?id=303-e-lakeview-blvd" tabindex="-1" aria-hidden="true"><img src="assets/images/properties/303-e-lakeview-blvd.jpg" alt="" width="960" height="640" loading="lazy"></a><div class="open-house-copy"><p class="eyebrow">You're invited &middot; Open house</p><h2 id="open-house-title">Come see the possibilities.</h2><p class="open-house-address">303 East Lakeview Blvd <span>Erie, PA 16504</span></p><p class="open-house-date"><time datetime="${event.start}">Saturday, December 12</time><br><span>11 a.m.&ndash;1 p.m. Eastern</span></p><p>Step inside, explore the home, and meet Alexis &amp; Nate. We'd love to show you around.</p><a class="button" href="property.html?id=303-e-lakeview-blvd">Explore this home</a></div>`;
  const hero = document.querySelector('.hero-shell');
  if (hero) hero.after(section);
  else document.querySelector('main')?.prepend(section);

  function addBadges() {
    for (const card of document.querySelectorAll('.property-card')) {
      if (!card.querySelector('a[href="property.html?id=303-e-lakeview-blvd"]') || card.querySelector('.open-house-badge')) continue;
      const badge = document.createElement('p');
      badge.className = 'open-house-badge';
      badge.textContent = 'Open house · Dec 12 · 11 a.m.–1 p.m.';
      card.querySelector('.property-content')?.prepend(badge);
    }
  }
  addBadges();
  const observer = new MutationObserver(addBadges);
  for (const grid of document.querySelectorAll('[data-properties]')) observer.observe(grid, {childList:true});
  // Also remove notices if a visitor leaves the page open past the event.
  const expiry = setInterval(() => {
    if (Date.now() < end) return;
    section.remove();
    document.querySelectorAll('.open-house-badge').forEach(badge => badge.remove());
    observer.disconnect();
    clearInterval(expiry);
  }, 30000);
}
