/* Live Fit website offer. Loaded on livefitgymuk.com through a Netlify snippet.
   To preview before it starts, add ?offer=preview to any page address.
   It shows to visitors only between START and END. */
(() => {
  const LINK  = 'https://go.mindbodyonline.com/book/app/pricing/bus_116KiCSwDRcQaRxk3C/cntr_116KiCSwDRcQaNMhxc?mbo_src=contracts-edit-page'; // the Mindbody link for the deal
  const START = '2026-12-26T00:00:00Z';        // Boxing Day, UK time
  const END   = '2027-01-01T00:00:00Z';        // runs to the end of New Year's Eve, UK time
  const BANNER = 'Get your first month free on our Core membership. Ends New Year’s Eve.';
  const CTA    = 'Claim offer';
  const CARD   = 'Get your first month free';

  const preview = new URLSearchParams(location.search).get('offer') === 'preview';
  const now = Date.now();
  const live = LINK && now >= Date.parse(START) && (!END || now < Date.parse(END));
  if (!live && !preview) return;
  const link = LINK || 'https://livefitgymuk.com/memberships';

  const css = `
#lf-offer{position:fixed;top:0;left:0;right:0;z-index:99999;display:flex;align-items:center;justify-content:center;gap:2px 16px;flex-wrap:wrap;box-sizing:border-box;padding:11px 12px;background:#c4412f;color:#fff;font-family:inherit;font-size:15px;font-weight:600;line-height:1.35;text-align:center;text-decoration:none}
#lf-offer b{font-weight:700;text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:2px}
#lf-offer:focus-visible{outline:3px solid #fff;outline-offset:-5px}
.lf-card-offer{display:block;box-sizing:border-box;width:100%;margin:0 0 14px;padding:11px 12px;border-radius:8px;background:#c4412f;color:#fff;font-weight:700;font-size:16px;line-height:1.3;text-align:center;text-decoration:none}`;

  let banner, height = 0;
  const moved = new Map();                     // header elements shifted down, with their own top

  function place() {                           // keep the site's own header clear of the banner
    if (!banner) return;
    height = banner.offsetHeight;
    document.body.style.paddingTop = moved.pad + height + 'px';
    for (const [el, top] of moved) el.style.setProperty('top', top + height + 'px', 'important');
  }
  function addBanner() {
    const home = /^\/(index\.html)?$/.test(location.pathname);
    if (!home) { if (banner) { banner.remove(); banner = null; document.body.style.paddingTop = ''; for (const el of moved.keys()) el.style.removeProperty('top'); moved.clear(); } return; }
    if (document.getElementById('lf-offer')) return;
    if (!banner) {
      moved.pad = parseFloat(getComputedStyle(document.body).paddingTop) || 0;
      for (const el of document.querySelectorAll('body *')) {
        const s = getComputedStyle(el);
        if ((s.position === 'fixed' || s.position === 'sticky') && Math.abs(parseFloat(s.top)) < 60 && s.bottom !== '0px' && el.offsetHeight < 160 && el.offsetWidth > innerWidth * .6) moved.set(el, parseFloat(s.top));
      }
    }
    banner = document.createElement('a');
    banner.id = 'lf-offer'; banner.href = link;
    banner.append(BANNER + ' ', Object.assign(document.createElement('b'), { textContent: CTA }));
    document.body.prepend(banner);
    place();
  }
  function updateCore() {                      // the Core plan's Join button on the memberships page
    for (const a of document.querySelectorAll('a[href*="mindbodyonline.com"][href*="prodid=135"], a[data-lf-core]')) {
      if (a.classList.contains('lf-card-offer') || a.id === 'lf-offer') continue;
      a.dataset.lfCore = '1';
      if (a.href !== link) a.href = link;
      if (!a.previousElementSibling?.classList.contains('lf-card-offer'))
        a.before(Object.assign(document.createElement('a'), { className: 'lf-card-offer', href: link, textContent: CARD }));
    }
  }
  function run() { addBanner(); updateCore(); }
  function start() {
    document.head.append(Object.assign(document.createElement('style'), { textContent: css }));
    run();
    addEventListener('resize', place);
    document.fonts?.ready.then(place);
    let t; new MutationObserver(() => { clearTimeout(t); t = setTimeout(run, 80); }).observe(document.body, { childList: true, subtree: true });
  }
  document.readyState === 'complete' ? start() : addEventListener('load', start);
})();
