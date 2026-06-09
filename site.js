// Mahapragya Gurukul — shared behaviour
(function(){
  // year
  var yr = document.getElementById('yr'); if(yr) yr.textContent = new Date().getFullYear();

  // sticky header shadow
  var header = document.querySelector('header');
  if(header){
    var onScroll = function(){ header.classList.toggle('scrolled', window.scrollY > 12); };
    onScroll(); addEventListener('scroll', onScroll, {passive:true});
  }

  // mobile menu
  var burger = document.getElementById('burger');
  var menu = document.getElementById('menu');
  if(burger && menu){
    burger.addEventListener('click', function(){
      var open = menu.classList.toggle('open');
      burger.setAttribute('aria-expanded', open);
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    menu.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', function(){
        // If this link is a dropdown trigger, don't close the whole menu —
        // the mob-open toggle will handle showing/hiding the submenu instead
        if(a.parentElement && a.parentElement.classList.contains('has-dropdown')) return;
        menu.classList.remove('open'); burger.setAttribute('aria-expanded','false');
        // Also close any open submenus
        menu.querySelectorAll('.mob-open').forEach(function(li){ li.classList.remove('mob-open'); });
      });
    });
  }

  // reveal on scroll
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, {threshold:.12, rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.reveal').forEach(function(el,i){
    el.style.transitionDelay = (Math.min(i%4,3)*70) + 'ms';
    io.observe(el);
  });

  // demo form
  var form = document.getElementById('enquiry');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      if(!form.checkValidity()){ form.reportValidity(); return; }
      var ok = document.getElementById('formok'); if(ok) ok.style.display = 'block';
      var btn = form.querySelector('button[type=submit]'); if(btn) btn.textContent = 'Sent ✓';
    });
  }
})();

// mobile dropdown toggles
document.querySelectorAll('.has-dropdown').forEach(function(li){
  var trigger = li.querySelector(':scope > a');
  if(!trigger) return;
  trigger.addEventListener('click', function(e){
    if(window.innerWidth > 920) return; // desktop: CSS handles it
    e.preventDefault();
    li.classList.toggle('mob-open');
  });
});
