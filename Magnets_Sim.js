/* Magnets_Sim.js - behaviour for the Unit 69 warm-up and both lessons (Magnets and compasses).
   Widgets: quick-pick logging, cell tapper, count twice, magnet hook, poles sim, chain solver, break-a-magnet,
   ends sim, materials sorter, through-materials, needle sim, bar tester, hanging bar, steel nearby, touching washers, claims, drawings.
   Every record goes to localStorage; the warm-up key sciU069Warm is carried by the Unit 69 results file as warmUp. */
(function(){
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var PAGE=document.body.getAttribute('data-page')||'l1';
var KEY=PAGE==='warm'?'sciU069Warm':'sciU069Lesson_'+PAGE;
var LOG={page:PAGE,startedAt:new Date().toISOString(),picks:{},widgets:{},screensSeen:['s1']};
function save(){LOG.savedAt=new Date().toISOString();try{localStorage.setItem(KEY,JSON.stringify(LOG))}catch(e){}}
save();
var RED='#c62828',BLUE='#2f6db5',GREY='#b8c2d0',NAVY='#14305c',INK='#2d3748';
function col(p){return p==='N'?RED:p==='S'?BLUE:GREY}
function mag(x,y,w,h,l,r,label){
  var s='<rect x="'+x+'" y="'+y+'" width="'+w/2+'" height="'+h+'" fill="'+col(l)+'" stroke="'+NAVY+'" stroke-width="2"/>'+
        '<rect x="'+(x+w/2)+'" y="'+y+'" width="'+w/2+'" height="'+h+'" fill="'+col(r)+'" stroke="'+NAVY+'" stroke-width="2"/>';
  var fs=Math.min(22,h*0.5);
  if(l) s+='<text x="'+(x+w/4)+'" y="'+(y+h/2+fs*0.35)+'" text-anchor="middle" font-size="'+fs+'" font-weight="800" fill="#fff">'+l+'</text>';
  if(r) s+='<text x="'+(x+w*0.75)+'" y="'+(y+h/2+fs*0.35)+'" text-anchor="middle" font-size="'+fs+'" font-weight="800" fill="#fff">'+r+'</text>';
  if(label) s+='<text x="'+(x+w/2)+'" y="'+(y-8)+'" text-anchor="middle" font-size="17" font-weight="800" fill="'+NAVY+'">'+label+'</text>';
  return s;
}
function arrow(x1,x2,y,c){var d=x2>x1?1:-1;return '<path d="M'+x1+' '+y+' L'+x2+' '+y+'" stroke="'+(c||'#d9a300')+'" stroke-width="4"/><path d="M'+x2+' '+y+' l'+(-9*d)+' -7 l0 14 z" fill="'+(c||'#d9a300')+'"/>'}
function gwDone(el){
  el.setAttribute('data-wdone','1');
  $$('.after',el).forEach(function(a){a.classList.remove('hid')});
  var sc=el.closest('.screen');
  if(sc&&$$('.gw',sc).every(function(w){return w.getAttribute('data-wdone')==='1'})) sc.setAttribute('data-game-pass','1');
  if(window.sciRefresh) window.sciRefresh();
}
function wlog(id,o){LOG.widgets[id]=o;save()}
var opp=function(p){return p==='N'?'S':'N'};
function flip(a){return [a[1],a[0]]}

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

/* ---- drawings ---- */
var DRAW={
 cell:function(){return '<svg viewBox="0 0 300 200" role="img" aria-label="A plant cell: an outer wall, a thin skin inside it, jelly, a nucleus, a big water space and green dots." xmlns="http://www.w3.org/2000/svg">'+
  '<rect x="8" y="8" width="284" height="184" rx="18" fill="#9bd18b" stroke="#3a7d2a" stroke-width="3"/>'+
  '<g class="reg" data-r="skin"><rect x="18" y="18" width="264" height="164" rx="12" fill="#f6e7b0" stroke="#d9573a" stroke-width="4"/></g>'+
  '<g class="reg" data-r="jelly"><rect x="36" y="36" width="228" height="128" rx="8" fill="#f9efc4"/><circle cx="60" cy="140" r="3" fill="#caa84a"/><circle cx="110" cy="150" r="3" fill="#caa84a"/><circle cx="170" cy="50" r="3" fill="#caa84a"/><circle cx="250" cy="150" r="3" fill="#caa84a"/><circle cx="50" cy="60" r="3" fill="#caa84a"/><circle cx="140" cy="155" r="3" fill="#caa84a"/></g>'+
  '<rect x="120" y="60" width="100" height="70" rx="26" fill="#cfe8f6" stroke="#5a8fb5" stroke-width="2" pointer-events="none"/>'+
  '<g class="reg" data-r="nucleus"><circle cx="70" cy="90" r="22" fill="#9a6fc4" stroke="#5b3a85" stroke-width="3"/><circle cx="70" cy="90" r="7" fill="#5b3a85"/></g>'+
  '<ellipse cx="240" cy="62" rx="14" ry="8" fill="#3f9a3e" pointer-events="none"/><ellipse cx="235" cy="140" rx="14" ry="8" fill="#3f9a3e" pointer-events="none"/></svg>'},
 compass:function(){return '<svg viewBox="0 0 300 150" role="img" aria-label="A compass zoomed in. The needle is a tiny bar magnet with a red north end and a blue south end." xmlns="http://www.w3.org/2000/svg">'+
  '<circle cx="80" cy="75" r="62" fill="#f4f7fb" stroke="'+NAVY+'" stroke-width="4"/><circle cx="80" cy="75" r="4" fill="'+NAVY+'"/>'+
  '<g transform="rotate(-30 80 75)"><path d="M80 18 L90 75 L70 75 Z" fill="'+RED+'" stroke="'+NAVY+'" stroke-width="1.5"/><path d="M80 132 L90 75 L70 75 Z" fill="'+BLUE+'" stroke="'+NAVY+'" stroke-width="1.5"/></g>'+
  '<path d="M150 75 l24 0" stroke="'+NAVY+'" stroke-width="3"/><path d="M174 75 l-8 -6 l0 12 z" fill="'+NAVY+'"/>'+
  mag(190,55,100,40,'N','S','tiny magnet')+'</svg>'},
 earth:function(){return '<svg viewBox="0 0 300 226" role="img" aria-label="A globe with a ghost bar magnet drawn inside it as a dotted shape and question marks at its ends. A compass on the globe has its red end pointing to the top, the Earth\'s north." xmlns="http://www.w3.org/2000/svg">'+
  '<circle cx="150" cy="130" r="86" fill="#d6e8f8" stroke="'+NAVY+'" stroke-width="3"/>'+
  '<path d="M84 100 C104 80 134 90 144 108 C134 128 104 138 89 123 Z" fill="#8fc77e" opacity=".8"/><path d="M174 138 C199 123 229 138 224 168 C209 183 184 178 174 158 Z" fill="#8fc77e" opacity=".8"/>'+
  '<rect x="136" y="58" width="28" height="144" rx="5" fill="none" stroke="#4a5a78" stroke-width="3" stroke-dasharray="6 5"/>'+
  '<text x="150" y="86" text-anchor="middle" font-size="20" font-weight="800" fill="#4a5a78">?</text><text x="150" y="190" text-anchor="middle" font-size="20" font-weight="800" fill="#4a5a78">?</text>'+
  '<text x="150" y="26" text-anchor="middle" font-size="16" font-weight="800" fill="'+NAVY+'">Earth\'s north</text>'+
  '<circle cx="238" cy="130" r="22" fill="#f4f7fb" stroke="'+NAVY+'" stroke-width="3"/><path d="M238 110 L244 130 L232 130 Z" fill="'+RED+'"/><path d="M238 150 L244 130 L232 130 Z" fill="'+BLUE+'"/>'+
  '<path d="M238 100 l0 -26" stroke="#d9a300" stroke-width="3"/><path d="M238 70 l-6 10 l12 0 z" fill="#d9a300"/></svg>'},
 shootsPlant:function(){return ''}
};
$$('[data-draw]').forEach(function(d){var f=DRAW[d.getAttribute('data-draw')]; if(f) d.innerHTML=f()});

/* ---- warm-up: the cell tapper ---- */
$$('.cellmap').forEach(function(box){
  var tasks=['jelly','nucleus','skin'], names={jelly:'the jelly',nucleus:'the control centre',skin:'the thin outer skin'}, i=0, tries=0, firsts={};
  var q=$('.cq',box), fb=$('.cfb',box);
  function ask(){q.textContent='Tap '+names[tasks[i]]+'.'; tries=0}
  ask();
  $$('.reg',box).forEach(function(r){r.style.cursor='pointer'; r.addEventListener('click',function(){
    if(box.getAttribute('data-wdone')==='1') return;
    var want=tasks[i], got=r.getAttribute('data-r'); tries++;
    if(!(want in firsts)) firsts[want]={first:got,ok:got===want};
    wlog('cell',{first:firsts,done:i});
    if(got===want){
      i++; fb.className='cfb show ok';
      fb.textContent={jelly:'Yes. That is the cytoplasm.',nucleus:'Yes. That is the nucleus.',skin:'Yes. That is the membrane: it lets things in and out.'}[want];
      if(i>=tasks.length){q.textContent='All three done.'; wlog('cell',{first:firsts,done:3}); gwDone(box)} else ask();
    } else { fb.className='cfb show no'; fb.textContent='Not that one. Look again.'; }
  })});
});

/* ---- warm-up: count twice ---- */
$$('.shoots').forEach(function(box){
  var inp=$('.cin',box), lock=$('.clock',box), step2=$('.step2',box), svg=$('svg',box), tot=$('.ctot',box), ans=$$('.cans',box), fb=$('.cfb',box), n=0, first=null, tries=0;
  var H=[70,48,92], X=[110,160,210];
  var s='<rect x="85" y="130" width="150" height="46" rx="6" fill="#8d5a2b" stroke="#5a3a1a" stroke-width="2"/><path d="M160 130 C160 100 160 80 160 60" stroke="#3f9a3e" stroke-width="8" fill="none"/><ellipse cx="135" cy="85" rx="26" ry="11" fill="#5fb84a" transform="rotate(-25 135 85)"/><ellipse cx="185" cy="80" rx="26" ry="11" fill="#5fb84a" transform="rotate(25 185 80)"/>';
  X.forEach(function(x,k){s+='<g class="sh" data-k="'+k+'" style="cursor:pointer"><path d="M'+(k==0?112:k==1?160:208)+' 130 L'+x+' '+(130-H[k])+'" stroke="#7fb23a" stroke-width="7" stroke-linecap="round"/><circle cx="'+x+'" cy="'+(130-H[k])+'" r="9" fill="#9bd18b" stroke="#3a7d2a" stroke-width="2"/><text class="num" x="'+x+'" y="'+(134-H[k])+'" text-anchor="middle" font-size="12" font-weight="800" fill="#143d27"></text></g>'});
  svg.setAttribute('viewBox','0 0 320 190'); svg.innerHTML=s;
  lock.onclick=function(){var v=inp.value.trim(); if(!v) return; first=v; inp.readOnly=true; lock.style.display='none'; step2.classList.remove('hid'); wlog('count',{first:first})};
  $$('.sh',svg).forEach(function(g){g.addEventListener('click',function(){
    if(g.getAttribute('data-c')) return; n++; g.setAttribute('data-c','1'); $('.num',g).textContent=n; $('circle',g).setAttribute('fill','#ffd54f');
    tot.textContent='You counted '+n+'.'; if(n===3) $('.fin',box).classList.remove('hid');
  })});
  ans.forEach(function(a){a.onclick=function(){
    if(box.getAttribute('data-wdone')==='1') return; tries++;
    var agree=(parseInt(first,10)===n), said=a.getAttribute('data-v')==='agree';
    if(said===agree){ a.classList.add('good'); ans.forEach(function(x){x.disabled=true});
      fb.className='cfb show ok'; fb.textContent=agree?'Yes. Two counts that agree mean you can trust the number.':'Yes. Your counts differ, so trust the one where you touched every shoot once: '+n+'.';
      wlog('count',{first:first,tries:tries,counted:n}); gwDone(box) }
    else{a.classList.add('bad'); a.disabled=true; fb.className='cfb show no'; fb.textContent='Look at your first number and your tapped count again.'}
  }});
});

/* ---- warm-up: which will move ---- */
$$('.hook').forEach(function(box){
  var tiles=$$('.ht',box), btn=$('.hrev',box), fb=$('.hfb',box), guess={};
  tiles.forEach(function(t){t.onclick=function(){ if(box.getAttribute('data-wdone')==='1') return; t.classList.toggle('sel'); guess[t.getAttribute('data-n')]=t.classList.contains('sel'); btn.disabled=false}});
  btn.onclick=function(){
    tiles.forEach(function(t){var mv=t.hasAttribute('data-moves'); t.classList.add(mv?'moved':'stayed'); t.classList.remove('sel')});
    fb.textContent='The magnet moved the iron nail and the steel hook. The comb and the cup did not move.';
    btn.style.display='none'; wlog('hook',{guess:guess}); gwDone(box);
  };
});

/* ---- pair drawing (poles sim and flip sim) ---- */
function pairSvg(A,B,bx,state){
  var s=mag(20,44,130,46,A[0],A[1],'A')+mag(bx,44,130,46,B[0],B[1],'B');
  if(state==='pull') s+=arrow(70,140,112)+arrow(bx+60,bx+10,112);
  if(state==='push') s+=arrow(130,70,112,'#7a3a05')+arrow(bx+10,bx+60,112,'#7a3a05');
  return s;
}
$$('.polesim').forEach(function(box){
  var svg=$('svg',box), out=$('.pout',box), cnt=$('.pcount',box), auto=box.hasAttribute('data-auto'), need=+(box.getAttribute('data-need')||4);
  var A=['N','S'], B=['S','N'], tries=0, seen={}, busy=false, outcomes={};
  svg.setAttribute('viewBox','8 24 384 100');
  function facing(){return A[1]+B[0]}
  function result(){return A[1]===B[0]?'push':'pull'}
  function say(){
    var r=result(), f=A[1]+' and '+B[0];
    out.textContent='Facing ends: '+f+'. '+(r==='push'?'Like poles: they push apart.':'Unlike poles: they pull together.');
  }
  function draw0(){svg.innerHTML=pairSvg(A,B,250,null); out.textContent=auto?'':'Press the button to push the magnets together.'}
  draw0();
  if(auto){ svg.innerHTML=pairSvg(A,B,result()==='pull'?150:200,result()); say(); }
  function check(){
    cnt.textContent='Tries: '+tries+(need&&tries<=need?' of '+need:'');
    if(tries>=need && outcomes.push && outcomes.pull){ wlog(box.id||'polesim',{tries:tries}); gwDone(box) }
    else if(tries>=need) out.textContent+=' Try turning a magnet round to see the other result.';
  }
  $$('.flip',box).forEach(function(b){b.onclick=function(){
    if(busy) return;
    if(b.getAttribute('data-m')==='A') A=flip(A); else B=flip(B);
    if(auto){svg.innerHTML=pairSvg(A,B,result()==='pull'?150:200,result()); say(); tries++; outcomes[result()]=1; check()} else draw0();
  }});
  var go=$('.go',box);
  if(go) go.onclick=function(){
    if(busy) return; busy=true; var r=result(), x=250, tgt=r==='pull'?150:200, t0=null;
    function step(ts){
      if(!t0) t0=ts; var p=Math.min(1,(ts-t0)/700); var cx=250+(tgt-250)*p;
      svg.innerHTML=pairSvg(A,B,cx,p>=1?r:null);
      if(p<1) requestAnimationFrame(step);
      else{ if(r==='push') setTimeout(function(){svg.innerHTML=pairSvg(A,B,250,null)},1200); say(); tries++; outcomes[r]=1; busy=false; check() }
    }
    requestAnimationFrame(step);
  };
});

/* ---- chain solver ---- */
$$('.chain').forEach(function(box){
  var given=box.getAttribute('data-given'), l1=box.getAttribute('data-l1'), l2=box.getAttribute('data-l2'), worked=box.hasAttribute('data-worked');
  var Bl=l1==='push'?given:opp(given), Br=opp(Bl), Cl=l2==='push'?Br:opp(Br), sol=[Bl,Br,Cl], cur=worked?sol.slice():['','',''];
  var svg=$('svg',box), fb=$('.chfb',box), chk=$('.chchk',box);
  function end(x,y,w,h,p,i){return '<g class="en" data-i="'+i+'" style="cursor:pointer"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+(p?col(p):'#fff')+'" stroke="'+NAVY+'" stroke-width="2" '+(p?'':'stroke-dasharray="5 4"')+'/><text x="'+(x+w/2)+'" y="'+(y+h/2+8)+'" text-anchor="middle" font-size="22" font-weight="800" fill="'+(p?'#fff':'#4a5a78')+'">'+(p||'?')+'</text></g>'}
  function fixed(x,y,w,h,p){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+(p?col(p):GREY)+'" stroke="'+NAVY+'" stroke-width="2"/>'+(p?'<text x="'+(x+w/2)+'" y="'+(y+h/2+8)+'" text-anchor="middle" font-size="22" font-weight="800" fill="#fff">'+p+'</text>':'')}
  function draw(){
    var s='<text x="60" y="26" text-anchor="middle" font-size="16" font-weight="800" fill="'+NAVY+'">A</text><text x="205" y="26" text-anchor="middle" font-size="16" font-weight="800" fill="'+NAVY+'">B</text><text x="345" y="26" text-anchor="middle" font-size="16" font-weight="800" fill="'+NAVY+'">C</text>';
    s+=fixed(10,34,50,44,'')+fixed(60,34,50,44,given);
    s+=end(160,34,45,44,cur[0],0)+end(205,34,45,44,cur[1],1);
    s+=end(300,34,45,44,cur[2],2)+fixed(345,34,50,44,'');
    s+='<text x="135" y="100" text-anchor="middle" font-size="15" font-weight="700" fill="#7a3a05">A and B '+l1+'</text><text x="272" y="100" text-anchor="middle" font-size="15" font-weight="700" fill="#7a3a05">B and C '+l2+'</text>';
    svg.innerHTML=s;
    if(!worked) $$('.en',svg).forEach(function(g){g.onclick=function(){ if(box.getAttribute('data-wdone')==='1') return; var i=+g.getAttribute('data-i'); cur[i]=cur[i]===''?'N':cur[i]==='N'?'S':''; draw(); }});
  }
  svg.setAttribute('viewBox','0 0 405 112'); draw();
  if(worked) return;
  var hints=[
    'Look at A and B first. A\'s end is '+given+' and they '+l1+'. '+(l1==='push'?'Pushing means the facing ends are alike.':'Pulling means the facing ends are different.'),
    'Every magnet has two different poles. So the other end of B must be different from the end you labelled first.',
    'Now B and C '+l2+'. '+(l2==='push'?'Pushing means the facing ends are alike.':'Pulling means the facing ends are different.')+' Use B\'s right end.'];
  var tries=0;
  chk.onclick=function(){
    if(box.getAttribute('data-wdone')==='1') return; tries++;
    if(cur.some(function(c){return !c})){fb.className='chfb show no'; fb.textContent='Tap every ? to label it first.'; return}
    var bad=-1; for(var k=0;k<3;k++){ if(cur[k]!==sol[k]){bad=k;break} }
    if(bad<0){fb.className='chfb show ok'; fb.textContent='Yes. You named the facing ends first and followed the rule.'; wlog(box.id||'chain',{tries:tries,first:tries===1}); gwDone(box)}
    else {fb.className='chfb show no'; fb.textContent='Not yet. '+hints[bad]; }
  };
});

/* ---- break a magnet ---- */
$$('.breaksim').forEach(function(box){
  var svg=$('svg',box), btn=$('.brk',box), out=$('.bout',box), st=0;
  svg.setAttribute('viewBox','0 0 420 130');
  function draw(){
    var s='';
    if(st===0) s=mag(90,45,240,46,'N','S','1 magnet');
    if(st===1) s=mag(60,45,130,46,'N','S','piece 1')+mag(230,45,130,46,'N','S','piece 2');
    if(st===2) s=mag(20,45,85,46,'N','S')+mag(115,45,85,46,'N','S')+mag(220,45,85,46,'N','S')+mag(315,45,85,46,'N','S');
    svg.innerHTML=s;
    out.textContent=['One magnet: one N end and one S end.','Two pieces. Each piece has its own N end and its own S end.','Four pieces. Each is a magnet with an N end and an S end.'][st];
  }
  draw();
  btn.onclick=function(){ if(st<2){st++; draw()} if(st>=2){btn.disabled=true; wlog('break',{done:1}); gwDone(box)} else btn.textContent='Break a piece again'; };
});

/* ---- ends are strongest ---- */
$$('.endsim').forEach(function(box){
  var svg=$('svg',box), out=$('.eout',box), seen={};
  svg.setAttribute('viewBox','0 0 420 160');
  var cfg={left:{x:84,n:8},mid:{x:210,n:1},right:{x:336,n:8}};
  function draw(){
    var s=mag(40,30,340,44,'N','S');
    Object.keys(seen).forEach(function(k){
      var c=cfg[k], n=c.n, rows=Math.ceil(n/4);
      for(var i=0;i<n;i++){var cols=Math.min(4,n), col=i%4, cx=c.x+(col-(cols-1)/2)*26, cy=88+Math.floor(i/4)*15;
        s+='<ellipse cx="'+cx+'" cy="'+cy+'" rx="12" ry="6.5" fill="#9aa3ad" stroke="#4a5a78" stroke-width="1.5"/>'}
      s+='<text x="'+c.x+'" y="'+(88+rows*15+20)+'" text-anchor="middle" font-size="22" font-weight="800" fill="'+NAVY+'">'+n+'</text>';
    });
    svg.innerHTML=s;
  }
  draw();
  $$('.dip',box).forEach(function(b){b.onclick=function(){
    var k=b.getAttribute('data-z'); seen[k]=1; draw();
    out.textContent=k==='mid'?'In the middle the magnet picks up just 1 washer.':'At the '+(k==='left'?'left':'right')+' end the magnet picks up 8 washers.';
    if(seen.left&&seen.mid&&seen.right){wlog('ends',{done:1}); gwDone(box)}
  }});
});

/* ---- materials sorter ---- */
$$('.sorter').forEach(function(box){
  var cards=$$('.card',box), bins=$$('.bin',box), fb=$('.sfb',box), sel=null, placed=0;
  cards.forEach(function(c){c.onclick=function(){ if(c.classList.contains('placed')) return; cards.forEach(function(x){x.classList.remove('sel')}); c.classList.add('sel'); sel=c; fb.textContent='Now tap a box.'}});
  bins.forEach(function(b){b.onclick=function(){
    if(!sel) {fb.textContent='Tap a card first.'; return}
    var ok=(sel.getAttribute('data-m')===b.getAttribute('data-b'));
    var r=LOG.widgets.sorter||(LOG.widgets.sorter={firstTry:{},wrong:0});
    if(!(sel.textContent in r.firstTry)) r.firstTry[sel.textContent]=ok;
    if(ok){ var t=document.createElement('span'); t.className='chip'; t.textContent=sel.textContent; $('.got',b).appendChild(t); sel.classList.add('placed'); sel.classList.remove('sel'); sel.disabled=true; sel=null; placed++; fb.textContent='Yes.';
      if(placed===cards.length){save(); gwDone(box)} }
    else { r.wrong++; fb.textContent=sel.getAttribute('data-why')||'Not that box. Try the other one.'; }
    save();
  }});
});

/* ---- through materials ---- */
$$('.thru').forEach(function(box){
  var svg=$('svg',box), out=$('.tout',box), seen={};
  svg.setAttribute('viewBox','0 0 420 210');
  var L={paper:['#f4efe2',3,true],plastic:['#bfe3f2',8,true],water:['#8fc4ea',46,true],steel:['#7b8794',14,false]};
  function draw(k){
    var s=mag(170,6,80,30,'N','S').replace(/<text[^>]*>[^<]*<\/text>/g,'');
    var m=L[k], y0=70, th=m?m[1]:0, lift=m&&m[2];
    s+='<rect x="20" y="190" width="380" height="8" fill="#8d5a2b"/>';
    if(m) s+='<rect x="120" y="'+y0+'" width="180" height="'+th+'" fill="'+m[0]+'" stroke="'+NAVY+'" stroke-width="2"/>';
    var wy=lift?(y0+th+12):178;
    s+='<ellipse cx="210" cy="'+wy+'" rx="22" ry="9" fill="#9aa3ad" stroke="#4a5a78" stroke-width="2"/>';
    if(lift) s+='<path d="M210 168 L210 '+(wy+16)+'" stroke="#d9a300" stroke-width="4"/><path d="M210 '+(wy+10)+' l-7 11 l14 0 z" fill="#d9a300"/>';
    svg.innerHTML=s;
  }
  draw(null);
  $$('.tb',box).forEach(function(b){b.onclick=function(){
    var k=b.getAttribute('data-k'); draw(k); seen[k]=1;
    out.textContent={paper:'Paper: the washer is lifted. The pull goes through.',plastic:'Plastic tray: the washer is lifted. The pull goes through.',water:'Water: the washer is lifted. The pull goes through.',steel:'Thick steel plate: the washer stays down. The plate takes the pull.'}[k];
    if(Object.keys(seen).length===4){wlog('thru',{done:1}); gwDone(box)}
  }});
});

/* ---- needle sim ---- */
$$('.needlesim').forEach(function(box){
  var svg=$('svg',box), q=$('.nq',box), fb=$('.nfb',box), stops=$$('.stop',box), cur=0, done={}, firsts={};
  svg.setAttribute('viewBox','0 30 420 190');
  var P=[
   {cx:62,cy:80,ang:0,ask:'You put a compass next to the N end of the magnet. Which way does the red end of its needle point?',opts:['It points at the magnet','It points away from the magnet'],ok:1,msg:'Red is pulled to blue. Red is pushed from red.'},
   {cx:358,cy:80,ang:0,ask:'Now the compass is next to the S end. Which way does the red end point?',opts:['It points at the magnet','It points away from the magnet'],ok:0,msg:'Red is pulled to blue. Red is pushed from red.'},
   {cx:210,cy:162,ang:180,ask:'Now the compass is halfway along the side. Which way does the red end point?',opts:['Towards the S end','Towards the N end','Straight at the magnet'],ok:0,msg:'The S end pulls the red end and the N end pushes it, so both act the same way.'}];
  function needle(cx,cy,ang){return '<g transform="translate('+cx+' '+cy+') rotate('+ang+')"><circle r="37" fill="#f4f7fb" stroke="'+NAVY+'" stroke-width="3"/><path d="M0 -7 L-31 0 L0 7 Z" fill="'+RED+'" stroke="'+NAVY+'" stroke-width="1"/><path d="M0 -7 L31 0 L0 7 Z" fill="'+BLUE+'" stroke="'+NAVY+'" stroke-width="1"/><circle r="3.5" fill="'+NAVY+'"/></g>'}
  function draw(reveal){
    var p=P[cur], s=mag(120,58,180,44,'N','S','bar magnet');
    if(reveal) s+=needle(p.cx,p.cy,p.ang);
    else s+='<circle cx="'+p.cx+'" cy="'+p.cy+'" r="37" fill="#f4f7fb" stroke="'+NAVY+'" stroke-width="3"/><text x="'+p.cx+'" y="'+(p.cy+13)+'" text-anchor="middle" font-size="36" font-weight="800" fill="#4a5a78">?</text>';
    svg.innerHTML=s;
  }
  function show(i){
    cur=i; stops.forEach(function(s,k){s.classList.toggle('on',k===i)});
    var p=P[i]; q.textContent=p.ask; fb.className='nfb'; fb.textContent='';
    var no=$('.nopts',box); no.innerHTML=''; p.opts.forEach(function(t,k){var b=document.createElement('button'); b.className='pb'; b.textContent=t; b.onclick=function(){pickOpt(k,b)}; no.appendChild(b)});
    draw(done[i]);
    if(done[i]){fb.className='nfb show ok'; fb.textContent=p.msg}
  }
  function pickOpt(k,b){
    var p=P[cur]; if(done[cur]) return;
    if(!(cur in firsts)) firsts[cur]={chose:p.opts[k],ok:k===p.ok};
    wlog('needle',{firsts:firsts});
    done[cur]=1; draw(true);
    fb.className='nfb show '+(k===p.ok?'ok':'no'); fb.textContent=(k===p.ok?'Yes. ':'Not quite. ')+p.msg;
    $$('.nopts .pb',box).forEach(function(x,j){x.disabled=true; if(j===p.ok) x.classList.add('good'); else if(x===b) x.classList.add('bad')});
    if(done[0]&&done[1]&&done[2]) {gwDone(box)}
  }
  stops.forEach(function(s,k){s.onclick=function(){show(k)}});
  show(0);
});

/* ---- bar tester ---- */
$$('.bartest').forEach(function(box){
  var svg=$('svg',box), out=$('.bout',box), seen={};
  svg.setAttribute('viewBox','0 0 420 190');
  function draw(bar,end,res){
    var s=mag(90,18,240,42,'N','S','test magnet');
    if(bar){var cx=end==='N'?150:270, y=res==='pull'?78:136;
      s+='<rect x="'+(cx-45)+'" y="'+y+'" width="90" height="34" rx="5" fill="#cbd2da" stroke="'+NAVY+'" stroke-width="2"/><text x="'+cx+'" y="'+(y+23)+'" text-anchor="middle" font-size="16" font-weight="800" fill="'+NAVY+'">'+(bar==='b1'?'Bar 1':'Bar 2')+'</text>';
      s+=res==='pull'?'<path d="M'+cx+' 76 L'+cx+' 68" stroke="#d9a300" stroke-width="4"/><path d="M'+cx+' 62 l-7 10 l14 0 z" fill="#d9a300"/>':'<path d="M'+cx+' 68 L'+cx+' 116" stroke="#7a3a05" stroke-width="4"/><path d="M'+cx+' 128 l-7 -11 l14 0 z" fill="#7a3a05"/>';
    } else s+='<text x="210" y="120" text-anchor="middle" font-size="17" fill="#4a5a78">Pick a bar and an end.</text>';
    svg.innerHTML=s;
  }
  draw();
  var bar=null,end=null;
  $$('.bsel',box).forEach(function(b){b.onclick=function(){bar=b.getAttribute('data-b'); $$('.bsel',box).forEach(function(x){x.classList.toggle('sel',x===b)})}});
  $$('.esel',box).forEach(function(b){b.onclick=function(){
    if(!bar){out.textContent='Pick a bar first.'; return}
    end=b.getAttribute('data-e');
    var res=bar==='b1'?'pull':(end==='N'?'pull':'push');
    draw(bar,end,res); seen[bar+end]=1;
    out.textContent='The '+end+' end of the test magnet next to '+(bar==='b1'?'Bar 1':'Bar 2')+': '+(res==='pull'?'pulled.':'pushed away.');
    if(Object.keys(seen).length===4){wlog('bartest',{done:1}); gwDone(box)}
  }});
});

/* ---- hanging bar ---- */
$$('.hangsim').forEach(function(box){
  var svg=$('svg',box), out=$('.hout',box), seen={};
  svg.setAttribute('viewBox','0 0 300 226');
  function draw(a,which){
    var s='<circle cx="150" cy="122" r="86" fill="#f4f7fb" stroke="#cdd9ea" stroke-width="2"/><text x="150" y="20" text-anchor="middle" font-size="17" font-weight="800" fill="'+NAVY+'">north</text><text x="150" y="222" text-anchor="middle" font-size="17" font-weight="800" fill="'+NAVY+'">south</text>';
    s+='<path d="M150 28 L150 122" stroke="#4a5a78" stroke-width="2"/>';
    s+='<g transform="rotate('+a+' 150 122)">'+(which==='magnet'?'<rect x="139" y="62" width="22" height="60" fill="'+RED+'" stroke="'+NAVY+'" stroke-width="2"/><rect x="139" y="122" width="22" height="60" fill="'+BLUE+'" stroke="'+NAVY+'" stroke-width="2"/>':'<rect x="139" y="62" width="22" height="120" fill="#9aa3ad" stroke="'+NAVY+'" stroke-width="2"/>')+'</g>';
    svg.innerHTML=s;
  }
  draw(70,'magnet');
  $$('.hb',box).forEach(function(b){b.onclick=function(){
    var w=b.getAttribute('data-w'), t0=null, from=70, to=w==='magnet'?0:66;
    seen[w]=1;
    function step(ts){ if(!t0) t0=ts; var p=Math.min(1,(ts-t0)/900); draw(from+(to-from)*p,w); if(p<1) requestAnimationFrame(step); else{
      out.textContent=w==='magnet'?'Bar 2 turned and settled pointing north and south.':'Bar 1 stayed pointing the way you left it. It did not turn to north and south.';
      if(seen.magnet&&seen.iron){wlog('hang',{done:1}); gwDone(box)} } }
    requestAnimationFrame(step);
  }});
});

/* ---- steel nearby ---- */
$$('.steelsim').forEach(function(box){
  var svg=$('svg',box), out=$('.sout',box), btn=$('.sgo',box);
  svg.setAttribute('viewBox','0 0 360 200');
  function draw(near){
    var cx=near?165:290, a=near?-80:0;
    var s='<rect x="10" y="26" width="100" height="150" rx="8" fill="#8a96a3" stroke="'+NAVY+'" stroke-width="3"/><text x="60" y="98" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">steel</text><text x="60" y="118" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">car door</text>';
    s+='<text x="290" y="20" text-anchor="middle" font-size="16" font-weight="800" fill="'+NAVY+'">north \u2191</text>';
    s+='<g transform="translate('+cx+' 120)"><circle r="40" fill="#f4f7fb" stroke="'+NAVY+'" stroke-width="3"/><g transform="rotate('+a+')"><path d="M0 -34 L7 0 L-7 0 Z" fill="'+RED+'" stroke="'+NAVY+'"/><path d="M0 34 L7 0 L-7 0 Z" fill="'+BLUE+'" stroke="'+NAVY+'"/></g><circle r="3.5" fill="'+NAVY+'"/></g>';
    svg.innerHTML=s;
  }
  draw(false);
  btn.onclick=function(){draw(true); out.textContent='Close to the door, the needle swings away from north. Steel pulls on it.'; btn.disabled=true; wlog('steel',{done:1}); gwDone(box)};
});

/* ---- steel touching a magnet ---- */
$$('.touchsim').forEach(function(box){
  var svg=$('svg',box), out=$('.uout',box), btn=$('.ugo',box), st=0;
  svg.setAttribute('viewBox','0 0 300 230');
  function w(x,y){return '<ellipse cx="'+x+'" cy="'+y+'" rx="26" ry="10" fill="#9aa3ad" stroke="#4a5a78" stroke-width="2"/>'}
  function draw(){
    var s='<rect x="20" y="214" width="260" height="8" fill="#8d5a2b"/>';
    if(st===0) s+=mag(100,14,100,38,'N','S')+w(150,62)+w(150,84)+'<text x="190" y="66" font-size="15" font-weight="800" fill="'+NAVY+'">touches</text><text x="190" y="88" font-size="15" font-weight="800" fill="'+NAVY+'">hangs on</text>';
    if(st===1) s+=mag(190,14,100,38,'N','S')+'<path d="M170 33 L186 33" stroke="#d9a300" stroke-width="4"/>'+w(110,204)+w(110,184);
    svg.innerHTML=s;
  }
  draw();
  btn.onclick=function(){ if(st===0){st=1; draw(); out.textContent='The magnet is pulled away and both washers drop. Steel is a magnet only while it touches one.'; btn.disabled=true; wlog('touch',{done:1}); gwDone(box)} };
  out.textContent='A steel washer touches the magnet and a second washer hangs from it.';
});

/* ---- claims check ---- */
$$('.claims').forEach(function(box){
  var rows=$$('.crow',box), done=0;
  rows.forEach(function(r){
    $$('.cb',r).forEach(function(b){b.onclick=function(){
      if(r.getAttribute('data-done')==='1') return;
      var ok=b.getAttribute('data-v')===r.getAttribute('data-ok'), fb=$('.crf',r);
      if(ok){r.setAttribute('data-done','1'); b.classList.add('good'); $$('.cb',r).forEach(function(x){x.disabled=true}); fb.className='crf ok'; fb.textContent='✔ '+r.getAttribute('data-why'); done++; if(done===rows.length){wlog('claims',{done:1}); gwDone(box)}}
      else {b.classList.add('bad'); b.disabled=true; fb.className='crf no'; fb.textContent='✘ Check the numbers again.'}
    }});
  });
});

document.addEventListener('screenshown',function(e){
  var sc=document.getElementById(e.detail.id); if(!sc) return;
  if(LOG.screensSeen.indexOf(sc.id)<0) LOG.screensSeen.push(sc.id); save();
});
})();
