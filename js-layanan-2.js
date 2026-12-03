(function(){var h=document.querySelector('.suasana-slider');if(!h)return;var sl=h.querySelectorAll('.suasana-slide'),dt=h.querySelectorAll('.suasana-dot'),i=0,tm;
function go(n){i=(n+sl.length)%sl.length;sl.forEach(function(e,k){e.classList.toggle('is-active',k===i)});dt.forEach(function(e,k){e.classList.toggle('is-active',k===i)});}
function start(){clearInterval(tm);if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;tm=setInterval(function(){go(i+1)},5000);}
dt.forEach(function(d){d.addEventListener('click',function(){go(+d.getAttribute('data-slide'));start();});});
var x0=null;h.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
h.addEventListener('touchend',function(e){if(x0==null)return;var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40){go(i+(dx<0?1:-1));start();}x0=null},{passive:true});
start();})();
