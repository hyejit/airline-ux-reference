(function(){
  var lb=document.getElementById('lb'); if(!lb) return;
  var im=lb.querySelector('img'), cap=lb.querySelector('.cap'), cnt=lb.querySelector('.cnt'), xb=lb.querySelector('.x'), list=[], idx=0, last=null;
  function show(i){if(i<0||i>=list.length)return;idx=i;var a=list[i];im.src=a.getAttribute('href');im.alt=a.dataset.cap||'';cap.textContent=a.dataset.cap||'';cnt.textContent=(i+1)+' / '+list.length;lb.scrollTop=0;
    lb.querySelector('.prev').disabled=i===0;lb.querySelector('.next').disabled=i===list.length-1;}
  function open(a){var scope=a.closest('.fstep,.col,.figs,.tbl-wrap')||document;list=[].slice.call(scope.querySelectorAll('a.lb'));last=a;show(list.indexOf(a));lb.classList.add('on');lb.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';xb.focus();}
  function close(){lb.classList.remove('on');lb.setAttribute('aria-hidden','true');im.removeAttribute('src');document.body.style.overflow='';if(last)last.focus();}
  document.addEventListener('click',function(e){
    var a=e.target.closest('a.lb');
    if(a){e.preventDefault();open(a);return;}
    if(e.target.closest('#lb .prev')){show(idx-1);return;}
    if(e.target.closest('#lb .next')){show(idx+1);return;}
    if(e.target===lb||e.target.closest('#lb .x'))close();
  });
  document.addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;
    if(e.key==='Escape')close();else if(e.key==='ArrowLeft')show(idx-1);else if(e.key==='ArrowRight')show(idx+1);
    else if(e.key==='Tab'){var f=[].slice.call(lb.querySelectorAll('button:not([disabled])'));if(!f.length)return;var i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus();}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus();}else if(i<0){e.preventDefault();f[0].focus();}}});
})();
