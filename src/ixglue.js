/* IX Design System – połączenie z aplikacją: kroki w panelu, przycisk „Dalej”, suwaki, numery w menu */
(function(){
  const $=id=>document.getElementById(id);
  const tabs=$('tabs'),phd=$('phd'),nx=$('nextStep'),right=document.querySelector('.right');
  if(!tabs)return;
  const btns=()=>[...tabs.querySelectorAll('button')];
  btns().forEach((b,i)=>{if(!b.querySelector('i.n')){const n=document.createElement('i');n.className='n';n.textContent=i+1;b.prepend(n)}});
  const de=()=>{const b=document.querySelector('#lang [aria-pressed=true]');return b&&b.dataset.l==='de'};
  const lab=b=>{const s=b.querySelector('span');return (s?s.textContent:b.title||'').trim()};
  function step(){
    const L=btns(),k=Math.max(0,L.findIndex(b=>b.getAttribute('aria-selected')==='true'));
    phd.innerHTML='<h2><small>'+(de()?'Schritt ':'Krok ')+(k+1)+(de()?' von ':' z ')+L.length+'</small>'+lab(L[k])+'</h2>';
    if(k<L.length-1){nx.hidden=false;nx.innerHTML=(de()?'Weiter':'Dalej')+'<span>'+lab(L[k+1])+' →</span>';nx.dataset.k=k+1}
    else nx.hidden=true;
  }
  nx.addEventListener('click',()=>{const b=btns()[+nx.dataset.k];if(!b)return;b.click();
    if(right.scrollHeight>right.clientHeight+4)right.scrollTop=0;
    else{const r=tabs.getBoundingClientRect();if(r.top<0||r.top>innerHeight*.6)tabs.scrollIntoView({block:'start',behavior:'smooth'})}
    const a=tabs.querySelector('[aria-selected=true]');if(a&&a.scrollIntoView&&tabs.scrollWidth>tabs.clientWidth)a.scrollIntoView({inline:'center',block:'nearest'})});
  new MutationObserver(step).observe(tabs,{subtree:true,attributes:true,attributeFilter:['aria-selected'],characterData:true,childList:true});
  $('lang')&&$('lang').addEventListener('click',()=>setTimeout(step,0));
  step();
  /* suwaki: pomarańczowe wypełnienie także po zmianie z kodu (przyciski −/+, wczytanie projektu) */
  let q=0;const fillAll=()=>{q=0;document.querySelectorAll('input[type=range]').forEach(el=>window.IX&&IX.fill(el))};
  const later=()=>{if(!q)q=requestAnimationFrame(fillAll)};
  ['click','input','change','pointerup','keyup'].forEach(t=>document.addEventListener(t,later,true));
  fillAll();setTimeout(fillAll,300);
})();
