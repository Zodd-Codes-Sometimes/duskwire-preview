/* Inline the v12 art: <div class="cv-inline" data-src> becomes inline SVG so
   media queries + reduced-motion CSS inside each file apply; fetch once, cached by browser. */
(function(){
  /* hero art gate: without a playing intro the page never sets html.intro-done,
     so mark it immediately on repeat visits / reduced motion / non-home pages */
  var b = document.body;
  if (!b.classList.contains('intro') || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('intro-done');
  }
  var spots = document.querySelectorAll('.cv-inline[data-src]');
  if (!spots.length) return;
  var narrow = matchMedia('(max-width: 600px)').matches;
  spots.forEach(function(d){
    var src = d.getAttribute('data-src');
    if (narrow && !d.hasAttribute('data-fixed')) { var m = src.replace(/\.svg$/, '-390.svg'); if (m !== src) src = m; }
    
    fetch(src, {credentials:'omit'})
      .then(function(r){ return r.ok ? r.text() : Promise.reject(r.status); })
      .then(function(txt){
        var doc = new DOMParser().parseFromString(txt, 'image/svg+xml');
        var svg = doc.documentElement;
        if (!svg || svg.nodeName !== 'svg') return;
        svg.removeAttribute('id');
        svg.removeAttribute('width'); svg.removeAttribute('height');
        svg.setAttribute('class', 'cv-inline-svg');
        svg.setAttribute('role', 'img');
        var lab = d.getAttribute('aria-label');
        if (lab) svg.setAttribute('aria-label', lab);
        svg.setAttribute('focusable', 'false');
        d.replaceWith(svg);
      })
      .catch(function(){ var img = document.createElement('img'); img.className = 'cv-wire';
        img.src = src; img.alt = ''; d.replaceWith(img); });
  });
})();
/* CV behaviors: v10 diagram sequences + section rise (reduced-motion aware).
   No animation loops; IntersectionObserver only. Adds .seqgo once per art panel;
   reduced-motion skips (CSS renders final states instantly). */
(function(){
  var rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var arts = document.querySelectorAll('.cvdiagram, .cv-heroart');
  if (arts.length && !rm) {
    var so = new IntersectionObserver(function(es){
      es.forEach(function(en){
        if (!en.isIntersecting) return;
        en.target.classList.add('seqgo');
        so.unobserve(en.target);
      });
    }, {threshold: .3});
    arts.forEach(function(a){ so.observe(a); });
  }
  var rises = document.querySelectorAll('.rise');
  if (!rises.length) return;
  if (rm) { rises.forEach(function(s){ s.classList.add('vis'); }); return; }
  var ro = new IntersectionObserver(function(es){
    es.forEach(function(en){
      if (!en.isIntersecting) return;
      en.target.classList.add('vis');
      ro.unobserve(en.target);
    });
  }, {threshold: .15});
  rises.forEach(function(s){ ro.observe(s); });
})();
