/* ASMOPSS_D1_Sim.js - behaviour for the ASMOPSS Practice Paper warm-up (about 3 minutes, no marks).
   Widget: instant quick-picks (logged, first try kept).
   Every record goes to localStorage key sciAD1Warm; the Practice Paper results file carries it as warmUp. */
(function(){
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var KEY='sciAD1Warm';
var LOG={page:'warm-up',startedAt:new Date().toISOString(),picks:{},screensSeen:['s1']};
function save(){LOG.savedAt=new Date().toISOString();try{localStorage.setItem(KEY,JSON.stringify(LOG))}catch(e){}}
save();
function gwDone(el){
  el.setAttribute('data-wdone','1');
  var sc=el.closest('.screen');
  if(sc&&$$('.gw',sc).every(function(w){return w.getAttribute('data-wdone')==='1'})) sc.setAttribute('data-game-pass','1');
  if(window.sciRefresh) window.sciRefresh();
}
function wrong(el){el.classList.add('wrongc');setTimeout(function(){el.classList.remove('wrongc')},700)}
/* ---- log every quick-pick tap; the first try is the one that counts ---- */
$$('.pick').forEach(function(p){
  var id=p.getAttribute('data-id')||('p'+Math.random());
  $$('.pb',p).forEach(function(b){b.addEventListener('click',function(){
    if(b.disabled||p.getAttribute('data-done')==='1') return;
    var r=LOG.picks[id]||(LOG.picks[id]={tries:[],firstCorrect:null,solved:false});
    var ok=b.hasAttribute('data-ok'); r.tries.push({chosen:b.textContent,ok:ok,at:new Date().toISOString()});
    if(r.firstCorrect===null) r.firstCorrect=ok; if(ok) r.solved=true; save();
  },true)});
});
document.addEventListener('screenshown',function(e){
  var sc=document.getElementById(e.detail.id); if(!sc) return;
  if(LOG.screensSeen.indexOf(sc.id)<0) LOG.screensSeen.push(sc.id); save();
});
})();
