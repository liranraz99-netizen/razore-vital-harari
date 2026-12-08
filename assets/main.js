(function(){
  var btn=document.querySelector('.menu-btn'),nav=document.getElementById('main-nav');
  if(btn&&nav){btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o?'true':'false');});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.focus();}});}
  // TODO backend: forms currently do not send anywhere; show success state only.
  document.querySelectorAll('form[data-lead]').forEach(function(f){
    f.addEventListener('submit',function(e){e.preventDefault();if(!f.checkValidity()){f.reportValidity();return;}
      var ok=f.querySelector('.form-ok');if(ok){ok.classList.add('show');ok.focus();}f.querySelectorAll('input,select,textarea,button').forEach(function(x){x.disabled=true;});});
  });
  var c=document.querySelector('.cookie');var k='vh_cookie_ok';
  try{if(c&&!localStorage.getItem(k)){c.classList.add('show');}}catch(e){if(c)c.classList.add('show');}
  var cb=document.querySelector('.cookie button');if(cb){cb.addEventListener('click',function(){try{localStorage.setItem(k,'1');}catch(e){}c.classList.remove('show');});}
})();
