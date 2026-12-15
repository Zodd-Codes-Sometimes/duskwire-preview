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
