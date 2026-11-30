(function(){
  var q=document.getElementById('q'), status=document.getElementById('status');
  var chips=[].slice.call(document.querySelectorAll('.chips button'));
  var sections=[].slice.call(document.querySelectorAll('.year'));
  var bars={}; [].slice.call(document.querySelectorAll('.bar')).forEach(function(b){bars[b.dataset.year]=b;});
  var filter='all';
  function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
  sections.forEach(function(s){[].slice.call(s.querySelectorAll('li')).forEach(function(li){li._t=norm(li.textContent);});});
  function apply(){
    var terms=norm(q.value.trim()).split(/\s+/).filter(Boolean), total=0;
    sections.forEach(function(s){
      var n=0;
      [].slice.call(s.querySelectorAll('li')).forEach(function(li){
        var ok=(filter==='all'||li.dataset.type===filter)&&terms.every(function(t){return li._t.indexOf(t)>-1;});
        li.hidden=!ok; if(ok)n++;
      });
      s.hidden=n===0; total+=n;
      var c=s.querySelector('.count'); if(c)c.textContent=n;
    });
    status.textContent=(terms.length||filter!=='all')?(total===0?'No publications match. Try a different search or filter.':total+' publications shown.'):'';
  }
  q.addEventListener('input',apply);
  chips.forEach(function(c){c.addEventListener('click',function(){
    filter=c.dataset.filter; chips.forEach(function(x){x.setAttribute('aria-pressed',String(x===c));}); apply();
  });});
  if(location.hash){var t=document.querySelector(location.hash); if(t)t.scrollIntoView();}
})();
