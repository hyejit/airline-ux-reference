(function(){
  var D=window.SITE, AIR={}, ORDER=D.airlines.map(function(a){AIR[a.id]=a;return a.id;});
  var TOP={}; D.topics.forEach(function(t){TOP[t.key]=t;});
  var st={view:'compare',topic:'booking',step:'',airline:ORDER[0]};
  var openAll={};
  function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
  function rec(t,a){return D.records[t][a];}
  function steps(t,a){var r=rec(t,a);return r?r.steps:[];}
  function stitle(t,k){var s=TOP[t].steps.filter(function(x){return x.key===k;})[0];return s?s.title:k;}
  function count(t,k){var n=0;ORDER.forEach(function(id){steps(t,id).forEach(function(s){if(!k||s.key===k)n+=s.captures.length;});});return n;}
  function acount(t,a){var n=0;steps(t,a).forEach(function(s){n+=s.captures.length;});return n;}
  function readHash(){location.hash.replace(/^#/,'').split('&').forEach(function(p){var kv=p.split('=');if(kv[0]&&kv[1]!==undefined)st[kv[0]]=decodeURIComponent(kv[1]);});
    if(st.view!=='flow')st.view='compare'; if(!TOP[st.topic])st.topic='booking';
    var keys=TOP[st.topic].steps.map(function(s){return s.key;}); if(keys.indexOf(st.step)<0)st.step=keys[0];
    if(!AIR[st.airline])st.airline=ORDER[0];}
  function go(){history.replaceState(null,'','#view='+st.view+'&topic='+st.topic+'&step='+st.step+'&airline='+st.airline);render();window.scrollTo(0,document.getElementById('filters').offsetTop-70);}
  function shot(t,a,c,cap){return '<div class="shot"><a href="assets/img/'+t+'/'+a+'/'+c.id+'.png" class="lb" data-cap="'+esc(AIR[a].name+' · '+stitle(t,cap)+' · '+c.note)+'"><img loading="lazy" src="assets/thumb/'+t+'/'+a+'/'+c.id+'.jpg" alt="'+esc(c.note)+'" onload="if(this.naturalHeight&gt;this.naturalWidth*0.9)this.parentNode.classList.add(\'tall\')"></a><div class="cap">'+esc(c.note)+'</div></div>';}
  function chip(g,v,label,n,on,dis){return '<button class="chip'+(on?' on':'')+'" data-g="'+g+'" data-v="'+v+'" aria-pressed="'+(on?'true':'false')+'"'+(dis?' disabled':'')+'>'+esc(label)+(n!=null?'<small>'+n+'</small>':'')+'</button>';}
  function obsList(o,hideAll){if(!o.length)return '';var cut=hideAll?0:2;return '<ul class="obs clamp'+(hideAll?' c0':'')+'">'+o.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul>'+(o.length>cut?'<button class="obsmore" data-c="'+(hideAll?'0':'2')+'">관찰 '+o.length+'건 '+(hideAll?'보기':'모두 보기')+'</button>':'');}
  function siteLabel(s,t){var st0=stitle(t,s.key);return s.siteStep&&s.siteStep!==st0?s.siteStep:'';}
  function curLabel(){var T=TOP[st.topic];return (st.view==='compare'?'단계 비교':'항공사 흐름')+' · '+T.title+' › '+(st.view==='compare'?stitle(st.topic,st.step):AIR[st.airline].name);}
  function render(){
    var t=st.topic,T=TOP[t];
    var f='<div class="frow"><div class="lb">보기</div><div class="chips">'+chip('view','compare','단계 비교',null,st.view==='compare')+chip('view','flow','항공사 흐름',null,st.view==='flow')+'</div><div class="lb lb2">기기</div><div class="chips">'+chip('device','pc','PC',null,true)+chip('device','mo','모바일 (준비 중)',null,false,true)+'</div></div>';
    f+='<div class="frow"><div class="lb">주제</div><div class="chips">'+D.topics.map(function(x){return chip('topic',x.key,x.title,count(x.key),x.key===t);}).join('')+chip('topic','main','반응형 메인 (준비 중)',null,false,true)+'</div></div>';
    if(st.view==='compare') f+='<div class="frow"><div class="lb">단계</div><div class="chips">'+T.steps.map(function(s){return chip('step',s.key,s.title,count(t,s.key),s.key===st.step);}).join('')+'</div></div>';
    else f+='<div class="frow"><div class="lb">항공사</div><div class="chips">'+ORDER.map(function(id){return chip('airline',id,AIR[id].name,acount(t,id),st.airline===id);}).join('')+'</div></div>';
    document.getElementById('filters').innerHTML=f;
    var ft=document.getElementById('ftoggle'); if(ft) ft.innerHTML='<span>필터</span><b>'+esc(curLabel())+'</b>';
    var out='';
    if(st.view==='compare'){
      out='<div class="vhead"><h2>'+esc(T.title)+' › '+esc(stitle(t,st.step))+'</h2><div class="meta2">'+ORDER.length+'개사 나란히 보기 · '+count(t,st.step)+'장</div></div>'+
        '<div class="cmpnav" role="group" aria-label="항공사 이동"><button class="cstep" data-d="-1" aria-label="이전 항공사로 이동">←</button><div class="cjumps">'+ORDER.map(function(a,i){return '<button class="cjump" data-i="'+i+'">'+esc(AIR[a].name)+'</button>';}).join('')+'</div><button class="cstep" data-d="1" aria-label="다음 항공사로 이동">→</button></div><div class="cmp">'+ORDER.map(function(a){
        var r=rec(t,a); if(!r) return '';
        var s=steps(t,a).filter(function(x){return x.key===st.step;})[0];
        var sl=s?siteLabel(s,t):'';
        var hd='<h3><a href="#view=flow&topic='+t+'&step='+st.step+'&airline='+a+'" class="tolink" data-air="'+a+'">'+esc(AIR[a].name)+'</a><span>'+(s?(sl?'<em title="항공사 사이트의 단계 표기">'+esc(sl)+'</em> · ':'')+s.captures.length+'장':'-')+'</span></h3>';
        if(!s){var why=(r.noStep&&r.noStep[st.step])||(r.untested&&r.untested[st.step])||'해당 단계 없음';return '<div class="col">'+hd+'<div class="none">'+esc(why)+'</div></div>';}
        var cs=s.captures.slice().sort(function(x,y){return (y.featured?1:0)-(x.featured?1:0);}), first=cs.slice(0,3), rest=cs.slice(3);
        return '<div class="col">'+hd+'<div class="sum">'+esc(s.summary)+'</div>'+obsList(s.obs,true)+first.map(function(c){return shot(t,a,c,s.key);}).join('')+
          (rest.length?'<div class="rest" hidden>'+rest.map(function(c){return shot(t,a,c,s.key);}).join('')+'</div><button class="more">'+rest.length+'장 더 보기</button>':'')+'</div>';
      }).join('')+'</div>';
    } else {
      var a=st.airline, r=rec(t,a), ss=steps(t,a);
      var cmp=T.compareLabels?Object.keys(T.compareLabels).map(function(k){return '<tr><th>'+esc(T.compareLabels[k])+'</th><td>'+esc((r.compare||{})[k]||'-')+'</td></tr>';}).join(''):'';
      out='<div class="vhead"><h2>'+esc(AIR[a].name)+' · '+esc(T.title)+'</h2><div class="meta2">조사일 '+esc(r.captured)+' · '+ss.length+'단계 · 캡처 '+acount(t,a)+'장 · <a href="'+esc(AIR[a].url)+'" target="_blank" rel="noopener">사이트 열기</a></div></div>'+
        '<p class="scen">'+esc(r.scenario)+(r.stoppedAt?' · 진행 범위: '+esc(r.stoppedAt):'')+'</p>'+
        (cmp?'<details class="cmpbox"><summary>항목별 정리 펼치기 ('+Object.keys(T.compareLabels).length+'개 항목)</summary><div class="tbl-wrap"><table class="std"><tbody>'+cmp+'</tbody></table></div></details>':'')+
        '<div class="stepnav">'+ss.map(function(s,i){return '<a href="#f-'+s.key+'" class="jump">'+(i+1)+'. '+esc(stitle(t,s.key))+'</a>';}).join('')+'</div>'+
        ss.map(function(s,i){var key=t+'|'+a+'|'+s.key, open=!!openAll[key];
          return '<section class="fstep" id="f-'+s.key+'"><h3><span class="no">'+(i<9?'0':'')+(i+1)+'</span>'+esc(stitle(t,s.key))+(siteLabel(s,t)?'<span class="ss">사이트 표기: '+esc(siteLabel(s,t))+'</span>':'')+'<span class="cnt">'+s.captures.length+'장'+(s.captures.length>3?' · <button class="toggle" data-k="'+esc(key)+'">'+(open?'가로로 보기':'모두 펼치기')+'</button>':'')+'</span></h3>'+
          '<p class="sum">'+esc(s.summary)+'</p>'+obsList(s.obs)+'<div class="'+(open?'fgrid':'strip')+'">'+s.captures.map(function(c){return shot(t,a,c,s.key);}).join('')+'</div></section>';}).join('')+
        '<p class="other">다른 항공사: '+ORDER.filter(function(x){return x!==a;}).map(function(x){return '<a href="#view=flow&topic='+t+'&airline='+x+'" data-air="'+x+'" class="tolink">'+esc(AIR[x].name)+'</a>';}).join(' · ')+'</p>';
    }
    document.getElementById('result').innerHTML=out;
    markVisible();
    var cm=document.querySelector('.cmp'); if(cm) cm.addEventListener('scroll',function(){clearTimeout(cm._t);cm._t=setTimeout(markVisible,80);},{passive:true});
  }
  function cols(){return [].slice.call(document.querySelectorAll('.cmp > .col'));}
  function markVisible(){var cm=document.querySelector('.cmp');if(!cm)return;var L=cm.scrollLeft,R=L+cm.clientWidth,first=-1;
    cols().forEach(function(c,i){var vis=c.offsetLeft-cm.offsetLeft+c.offsetWidth*0.5>L&&c.offsetLeft-cm.offsetLeft+c.offsetWidth*0.5<R;var b=document.querySelector('.cjump[data-i="'+i+'"]');if(b){b.classList.toggle('vis',vis);b.setAttribute('aria-current',vis?'true':'false');}if(vis&&first<0)first=i;});
    var ps=document.querySelectorAll('.cstep');if(ps.length){ps[0].disabled=L<=2;ps[1].disabled=R>=cm.scrollWidth-2;}}
  function scrollToCol(i){var cm=document.querySelector('.cmp'),cs=cols();if(!cm||!cs[i])return;cm.scrollTo({left:cs[i].offsetLeft-cm.offsetLeft,behavior:'smooth'});}
  function firstVisible(){var cm=document.querySelector('.cmp'),cs=cols();for(var i=0;i<cs.length;i++){if(cs[i].offsetLeft-cm.offsetLeft+cs[i].offsetWidth*0.5>cm.scrollLeft)return i;}return 0;}
  document.addEventListener('click',function(e){
    var c=e.target.closest('.chip'); if(c&&!c.disabled){var g=c.dataset.g,v=c.dataset.v;
      if(g==='view')st.view=v; else if(g==='topic'){st.topic=v;st.step=TOP[v].steps[0].key;} else if(g==='step')st.step=v; else if(g==='airline')st.airline=v; else return; go();return;}
    var cj=e.target.closest('.cjump'); if(cj){scrollToCol(+cj.dataset.i);return;}
    var cs2=e.target.closest('.cstep'); if(cs2){var n=cols().length,step=Math.max(1,Math.floor(document.querySelector('.cmp').clientWidth/ (cols()[0].offsetWidth+18)));scrollToCol(Math.min(n-1,Math.max(0,firstVisible()+(+cs2.dataset.d)*step)));return;}
    var ftg=e.target.closest('#ftoggle'); if(ftg){var fl=document.getElementById('filters');var o=fl.classList.toggle('open');ftg.setAttribute('aria-expanded',o?'true':'false');return;}
    var tl=e.target.closest('a.tolink'); if(tl){e.preventDefault();st.view='flow';st.airline=tl.dataset.air;go();return;}
    var j=e.target.closest('a.jump'); if(j){e.preventDefault();var el=document.querySelector(j.getAttribute('href'));if(el)window.scrollTo(0,el.getBoundingClientRect().top+window.scrollY-120);return;}
    var tg=e.target.closest('.toggle'); if(tg){var k=tg.dataset.k;openAll[k]=!openAll[k];var sec=tg.closest('.fstep'),box=sec.querySelector('.strip,.fgrid');box.className=openAll[k]?'fgrid':'strip';tg.textContent=openAll[k]?'가로로 보기':'모두 펼치기';return;}
    var m=e.target.closest('.more'); if(m){var r=m.previousElementSibling;r.hidden=!r.hidden;m.textContent=r.hidden?r.children.length+'장 더 보기':'접기';return;}
    var om=e.target.closest('.obsmore'); if(om){var ul=om.previousElementSibling;ul.classList.toggle('clamp');om.textContent=ul.classList.contains('clamp')?'관찰 '+ul.children.length+'건 '+(om.dataset.c==='0'?'보기':'모두 보기'):'접기';}
  });
  window.addEventListener('hashchange',function(){readHash();render();});
  readHash(); render();
})();
