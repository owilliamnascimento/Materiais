(function(){
 const K='apostilas-lidas-v1';let S={};try{S=JSON.parse(localStorage.getItem(K)||'{}')}catch(e){}
 const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
 document.querySelectorAll('[data-lid]').forEach(r=>{if(S[r.dataset.lid])r.classList.add('done')});
 document.querySelectorAll('[data-prog]').forEach(p=>{const ids=p.dataset.prog.split(',');const n=ids.filter(i=>S[i]).length;p.querySelector('i').style.width=(100*n/ids.length)+'%';const t=p.querySelector('.pt');if(t)t.textContent=n+' de '+ids.length+' lições concluídas'});
 const b=document.getElementById('mark');if(b){const id=b.dataset.lid;const up=()=>{b.textContent=S[id]?'✓ Lição concluída':'Marcar como concluída';b.classList.toggle('ok',!!S[id])};up();b.onclick=()=>{S[id]=!S[id];save();up()}}
})();
;(function(){try{if(document.getElementById('mark')){localStorage.setItem('apostilas-ultima',JSON.stringify({url:location.pathname,titulo:document.title}))}}catch(e){}})();

;(function(){document.querySelectorAll('.box.res').forEach(function(b){var t=b.querySelector(':scope>b.t');if(!t||t.textContent.trim()!=='Resolução')return;var w=document.createElement('div');w.className='resbody';while(t.nextSibling)w.appendChild(t.nextSibling);b.appendChild(w);b.classList.add('shut');t.setAttribute('role','button');t.setAttribute('tabindex','0');var set=function(){t.textContent=b.classList.contains('shut')?'▸ Ver resolução':'▾ Esconder resolução'};set();var go=function(){b.classList.toggle('shut');set()};t.onclick=go;t.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}}})})();
