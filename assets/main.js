(function(){
  var btn=document.querySelector('.menu-btn'),nav=document.getElementById('main-nav');
  if(btn&&nav){btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o?'true':'false');});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.focus();}});}
  // שליחת טופס פנייה דרך FormSubmit. הודעת הצלחה מוצגת רק אם השרת אישר את הקבלה.
  var FS_URL='https://formsubmit.co/ajax/Liran@razore.co.il';
  function leadForm(f,showOk){
    var err=f.querySelector('.form-err');
    f.addEventListener('submit',function(e){e.preventDefault();
      if(!f.checkValidity()){f.reportValidity();return;}
      var hp=f.querySelector('[name="_honey"]');if(hp&&hp.value){return;}
      var data={};new FormData(f).forEach(function(v,k){if(k!=='_honey'&&v!==''){data[k]=v;}});
      data._subject='ליד חדש – ויטל הררי';data._cc='info@razore.co.il';data._template='table';data._captcha='false';data._honey='';data['עמוד']=location.href;
      var b=f.querySelector('button[type="submit"]');if(b){b.disabled=true;b.setAttribute('aria-busy','true');}
      if(err){err.hidden=true;}
      fetch(FS_URL,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(data)})
        .then(function(r){if(!r.ok){throw new Error('HTTP '+r.status);}return r.json().catch(function(){return {};});})
        .then(function(j){if(j&&(j.success===false||j.success==='false')){throw new Error(j.message||'rejected');}if(b){b.removeAttribute('aria-busy');}showOk(f);})
        .catch(function(){if(b){b.disabled=false;b.removeAttribute('aria-busy');}if(err){err.hidden=false;err.focus();}});
    });
  }
  document.querySelectorAll('form[data-lead]').forEach(function(f){leadForm(f,function(f){
    var ok=f.querySelector('.form-ok');if(ok){ok.classList.add('show');ok.focus();}
    f.querySelectorAll('input,select,textarea,button').forEach(function(x){x.disabled=true;});});});
  var c=document.querySelector('.cookie');var k='vh_cookie_ok';
  if(c&&document.cookie.indexOf(k+'=1')<0){c.classList.add('show');}
  var cb=document.querySelector('.cookie button');if(cb){cb.addEventListener('click',function(){document.cookie=k+'=1; max-age=31536000; path=/; SameSite=Lax';c.classList.remove('show');});}
})();
