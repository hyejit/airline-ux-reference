(function(){
  var lb=document.getElementById('lb'); if(!lb) return;
  var im=lb.querySelector('img'), cap=lb.querySelector('.cap'), cnt=lb.querySelector('.cnt'), list=[], idx=0;
  function show(i){if(i<0||i>=list.length)return;idx=i;var a=list[i];im.src=a.getAttribute('href');cap.textContent=a.dataset.cap||'';cnt.textContent=(i+1)+' / '+list.length;lb.scrollTop=0;}
  function close(){lb.classList.remove('on');im.removeAttribute('src');document.body.style.overflow='';}
  document.addEventListener('click',function(e){
    var a=e.target.closest('a.lb');
    if(a){e.preventDefault();var scope=a.closest('.fstep,.col,.figs,.tbl-wrap')||document;list=[].slice.call(scope.querySelectorAll('a.lb'));show(list.indexOf(a));lb.classList.add('on');document.body.style.overflow='hidden';return;}
    if(e.target.closest('#lb .prev')){show(idx-1);return;}
    if(e.target.closest('#lb .next')){show(idx+1);return;}
    if(e.target===lb||e.target.classList.contains('x'))close();
  });
  document.addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;if(e.key==='Escape')close();else if(e.key==='ArrowLeft')show(idx-1);else if(e.key==='ArrowRight')show(idx+1);});
})();
