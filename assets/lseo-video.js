// lseo video facade
document.addEventListener('click',function(e){var b=e.target.closest('.lseo-vid-play');if(!b)return;var w=b.closest('.lseo-vid');var f=document.createElement('iframe');
f.src=w.getAttribute('data-embed')+'?autoplay=1&rel=0';f.title=w.getAttribute('data-title');f.allow='accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture';f.allowFullscreen=true;f.setAttribute('loading','lazy');
var box=w.querySelector('.lseo-vid-box');box.innerHTML='';box.appendChild(f);f.focus();});
