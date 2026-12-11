(function(){
var els=[].slice.call(document.querySelectorAll('[data-en]'));
els.forEach(function(e){e.dataset.bn=e.hasAttribute('data-html')?e.innerHTML:e.textContent});
var lb=document.querySelectorAll('.lang button'),toc=document.getElementById('toc'),tl=document.getElementById('tl');
function build(){tl.textContent='';document.querySelectorAll('.doc h2').forEach(function(h){var a=document.createElement('a');a.href='#'+h.parentNode.id;a.textContent=h.textContent;tl.appendChild(a)})}
function setLang(l){var en=l==='en';
els.forEach(function(e){var v=en?e.dataset.en:e.dataset.bn;if(e.hasAttribute('data-html'))e.innerHTML=v;else e.textContent=v});
document.documentElement.lang=en?'en':'bn';
lb.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.l===l)});
build();try{localStorage.setItem('zz-lang',l)}catch(x){}}
lb.forEach(function(b){b.onclick=function(){setLang(b.dataset.l)}});
var s=null;try{s=localStorage.getItem('zz-lang')}catch(x){}
setLang(s==='en'?'en':'bn');
var mq=matchMedia('(min-width:901px)');function sync(){toc.open=mq.matches}sync();mq.addEventListener('change',sync);
tl.onclick=function(e){if(e.target.closest('a')&&!mq.matches)toc.open=false};
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting)tl.querySelectorAll('a').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+x.target.id)})})},{rootMargin:'-90px 0px -65% 0px'});
document.querySelectorAll('.doc section').forEach(function(x){io.observe(x)});
var b=document.getElementById('mb'),d=document.getElementById('md');
function m(o){d.classList.toggle('open',o);b.setAttribute('aria-expanded',o)}
b.onclick=function(e){e.stopPropagation();m(!d.classList.contains('open'))};
d.onclick=function(e){if(e.target.closest('a'))m(false)};
document.onclick=function(e){if(!d.contains(e.target))m(false)};
document.onkeydown=function(e){if(e.key==='Escape')m(false)};
document.getElementById('yr').textContent=new Date().getFullYear();
})();
