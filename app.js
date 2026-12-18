(function(){
var d=document,r=d.documentElement,K='devans-theme';
function set(t){r.setAttribute('data-theme',t);try{localStorage.setItem(K,t)}catch(e){}var m=d.querySelector('meta[name=theme-color]');if(m)m.content=t==='light'?'#F7F8FA':'#0A0E13'}
d.querySelectorAll('[data-theme-toggle]').forEach(function(b){b.addEventListener('click',function(){set(r.getAttribute('data-theme')==='light'?'dark':'light')})});
var b=d.body;function close(){b.classList.remove('open');var x=d.getElementById('burger');x&&x.setAttribute('aria-expanded','false')}
var bu=d.getElementById('burger');bu&&bu.addEventListener('click',function(){b.classList.add('open');bu.setAttribute('aria-expanded','true')});
d.querySelectorAll('[data-close]').forEach(function(e){e.addEventListener('click',close)});
d.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});d.querySelectorAll('.reveal').forEach(function(e){io.observe(e)})}else{d.querySelectorAll('.reveal').forEach(function(e){e.classList.add('in')})}
})();
